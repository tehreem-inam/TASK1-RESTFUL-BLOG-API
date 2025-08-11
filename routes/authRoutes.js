import express from 'express';
const router = express.Router();
import { loginUser,registerUser,getProfile } from '../controllers/authController.js'
import {verifyToken} from '../middlewares/authMiddleware.js'
import { validateRegister,validateLogin } from '../validators/validators.js';
import { validateRequest } from '../middlewares/validateRequest.js';
router.post('/register',validateRequest(validateRegister), registerUser);
router.post('/login',validateRequest(validateLogin), loginUser);
router.get('/profile',verifyToken,  getProfile);
export default router;