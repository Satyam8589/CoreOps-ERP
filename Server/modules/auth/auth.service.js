import adminAuth from '../../config/firebaseAdmin.js';
import prisma from '../../config/prisma.js';
import ApiError from '../../utils/apiError.js';

export const signUpSuperAdmin = async (data) => {
    const { email, password, firstName, lastName, phone } = data;

    // 1. Create user in Firebase Auth
    let firebaseUser;
    try {
        firebaseUser = await adminAuth.createUser({
            email,
            password,
            displayName: `${firstName} ${lastName}`.trim(),
        });
    } catch (error) {
        throw new ApiError(`Firebase Error: ${error.message}`, 400);
    }

    try {
        // 2. Set custom claims in Firebase
        await adminAuth.setCustomUserClaims(firebaseUser.uid, { role: 'SUPER_ADMIN' });

        // 3. Perform database operations within a transaction
        const result = await prisma.$transaction(async (tx) => {
            // Ensure SUPER_ADMIN Role exists
            let superAdminRole = await tx.role.findUnique({ where: { name: 'SUPER_ADMIN' } });
            if (!superAdminRole) {
                superAdminRole = await tx.role.create({
                    data: {
                        name: 'SUPER_ADMIN',
                        description: 'System Super Administrator',
                    }
                });
            }

            // Ensure a default Management Department exists
            let managementDept = await tx.department.findUnique({ where: { name: 'Management' } });
            if (!managementDept) {
                managementDept = await tx.department.create({
                    data: {
                        name: 'Management',
                        description: 'Executive Management Team',
                    }
                });
            }

            // Create User in PostgreSQL
            const newUser = await tx.user.create({
                data: {
                    firebaseUid: firebaseUser.uid,
                    email: email,
                    status: 'ACTIVE',
                }
            });

            // Create Employee record linked to User, Role, and Department
            const newEmployee = await tx.employee.create({
                data: {
                    userId: newUser.id,
                    employeeCode: `SA-${Date.now().toString().slice(-6)}`,
                    firstName,
                    lastName,
                    phone,
                    departmentId: managementDept.id,
                    roleId: superAdminRole.id,
                    joiningDate: new Date(),
                    designation: 'Super Admin',
                },
                include: {
                    user: true,
                    role: true,
                    department: true
                }
            });

            return newEmployee;
        });

        return result;
    } catch (error) {
        // If DB fails, we should ideally rollback the Firebase user creation to keep them in sync
        await adminAuth.deleteUser(firebaseUser.uid).catch(console.error);
        throw new ApiError(`Database Error: ${error.message}`, 500);
    }
};

export const signInUser = async (firebaseUid) => {
    // Find the user and their employee profile using the firebaseUid provided by the token
    const user = await prisma.user.findUnique({
        where: { firebaseUid },
        include: {
            employee: {
                include: {
                    role: true,
                    department: true
                }
            }
        }
    });

    if (!user) {
        throw new ApiError("User not found in our database. Please contact HR.", 404);
    }

    if (user.status !== 'ACTIVE') {
        throw new ApiError("Your account is currently inactive. Please contact HR.", 403);
    }

    // Update lastLoginAt timestamp
    await prisma.user.update({
        where: { id: user.id },
        data: { lastLoginAt: new Date() }
    });

    return user.employee;
};

export const signOutUser = async (firebaseUid) => {
    // Revoke all refresh tokens for the user in Firebase, forcing them to re-authenticate
    await adminAuth.revokeRefreshTokens(firebaseUid);
};
