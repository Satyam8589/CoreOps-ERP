import * as authService from './auth.service.js';
import apiResponse from '../../utils/apiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';

const signUp = asyncHandler(async (req, res, next) => {
    const { email, password, firstName, lastName, phone } = req.body;

    const employee = await authService.signUpSuperAdmin({ email, password, firstName, lastName, phone });

    return apiResponse(res, 201, employee, "Super Admin created successfully");
});

const signIn = asyncHandler(async (req, res, next) => {

    const firebaseUid = req.user.uid;

    const employee = await authService.signInUser(firebaseUid);

    return apiResponse(res, 200, employee, "Signed in successfully");
});

const signOut = asyncHandler(async (req, res, next) => {
    const firebaseUid = req.user.uid;
    
    await authService.signOutUser(firebaseUid);
    
    return apiResponse(res, 200, null, "Signed out successfully");
});

export {
    signUp, // for create new company / super admin
    signIn, // for login
    signOut, // for logout if it's needed
};
