import { Router } from 'express';
import { register, login, getMe } from '../controllers/auth.controller.js';
import { validate } from '../middlewares/validate.js';
import { registerValidation, loginValidation } from '../validations/auth.validation.js';
import { authenticate } from '../middlewares/authenticate.js';

const router = Router();

router.post('/register', validate(registerValidation), register);
router.post('/login', validate(loginValidation), login);
router.get('/me', authenticate, getMe);

export default router;