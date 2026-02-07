import { Request, Response } from 'express';
import { authService } from '../services';
import { LoginInput, ApiResponse, LoginResponse } from '../types';

export class AuthController {
  async login(req: Request, res: Response): Promise<void> {
    try {
      const credentials: LoginInput = req.body;
      const result: LoginResponse = await authService.login(credentials);

      const response: ApiResponse<LoginResponse> = {
        success: true,
        message: result.message,
        data: result,
      };

      res.status(200).json(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Login failed';

      const response: ApiResponse = {
        success: false,
        message,
      };

      res.status(401).json(response);
    }
  }
}

export const authController = new AuthController();
