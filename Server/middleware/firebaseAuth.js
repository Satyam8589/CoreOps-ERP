import admin from '../config/firebaseAdmin.js';
import ApiError from '../utils/apiError.js';
import asyncHandler from '../utils/asyncHandler.js';

export const verifyFirebaseToken = asyncHandler(async (req, res, next) => {
    let idToken;
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer ')
    ) {
        idToken = req.headers.authorization.split('Bearer ')[1];
    } else {
        return next(new ApiError('You are not logged in! Please log in to get access.', 401));
    }

    try {
        const decodedToken = await admin.auth().verifyIdToken(idToken);
        // decodedToken contains standard claims and custom claims like 'role'
        req.user = {
            uid: decodedToken.uid,
            email: decodedToken.email,
            role: decodedToken.role
        };
        next();
    } catch (error) {
        return next(new ApiError('Invalid or expired token. Please log in again.', 401));
    }
});
