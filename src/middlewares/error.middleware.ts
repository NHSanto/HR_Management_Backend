import { Request, Response, NextFunction } from 'express';
import multer from 'multer';

export interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

export class ErrorMiddleware {
  public static handle(error: AppError, _req: Request, res: Response, _next: NextFunction): void {
    console.error('Error:', error);

    // Handle Multer errors
    if (error instanceof multer.MulterError) {
      if (error.code === 'LIMIT_FILE_SIZE') {
        res.status(400).json({
          success: false,
          message: 'File size exceeds the limit of 5MB',
        });
        return;
      }
      res.status(400).json({
        success: false,
        message: `Upload error: ${error.message}`,
      });
      return;
    }

    // Handle custom file filter errors
    if (error.message.includes('Only image files')) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
      return;
    }

    const statusCode = error.statusCode || 500;
    const message = error.isOperational ? error.message : 'Internal server error';

    res.status(statusCode).json({
      success: false,
      message,
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
    });
  }

  public static notFound(req: Request, res: Response): void {
    res.status(404).json({
      success: false,
      message: `Route ${req.originalUrl} not found`,
    });
  }
}

export const errorHandler = ErrorMiddleware.handle;
export const notFoundHandler = ErrorMiddleware.notFound;
