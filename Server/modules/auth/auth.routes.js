import { Router } from 'express';
import * as authController from './auth.controller.js';
import { verifyFirebaseToken } from '../../middleware/firebaseAuth.js';
import validate from '../../middleware/validate.js';
import { signUpSchema } from '../../validators/auth.validator.js';

const router = Router();

// Endpoint for creating the initial super admin (Public)
router.post('/signup', validate(signUpSchema), authController.signUp);

// Endpoint for fetching user profile after Firebase login (Protected)
router.post('/signin', verifyFirebaseToken, authController.signIn);

// Endpoint for logging out and revoking Firebase tokens (Protected)
router.post('/signout', verifyFirebaseToken, authController.signOut);

export default router;
