import { Router } from 'express';
import { authController } from '../controllers';
import { validateBody } from '../middlewares';
import { loginSchema } from '../validations';

const router = Router();

/**
 * @route POST /auth/login
 * @desc HR user login
 * @access Public
 */
router.post('/login', validateBody(loginSchema), (req, res) => authController.login(req, res));

export default router;
