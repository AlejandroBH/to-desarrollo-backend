import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { validateRegister, validateLogin } from '../validators/authValidators';

const router = Router();

// Register
router.post('/register', validateRegister, AuthController.register);

// Login
router.post('/login', validateLogin, AuthController.login);

export default router;
