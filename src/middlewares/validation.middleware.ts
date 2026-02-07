import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

export class ValidationMiddleware {
  public static validate(schema: Joi.ObjectSchema, source: 'body' | 'query' | 'params' = 'body') {
    return (req: Request, res: Response, next: NextFunction): void => {
      const dataToValidate = req[source];

      const { error, value } = schema.validate(dataToValidate, {
        abortEarly: false,
        stripUnknown: true,
      });

      if (error) {
        const errorMessages = error.details.map((detail) => detail.message);
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errorMessages,
        });
        return;
      }

      // For body, we can replace. For query/params, just validate without replacing
      if (source === 'body') {
        req.body = value;
      }
      // Don't try to replace req.query or req.params in Express 5 as they're readonly
      // The validated values are already checked, controller will use req.query directly

      next();
    };
  }

  public static validateBody(
    schema: Joi.ObjectSchema
  ): (req: Request, res: Response, next: NextFunction) => void {
    return ValidationMiddleware.validate(schema, 'body');
  }

  public static validateQuery(
    schema: Joi.ObjectSchema
  ): (req: Request, res: Response, next: NextFunction) => void {
    return ValidationMiddleware.validate(schema, 'query');
  }

  public static validateParams(
    schema: Joi.ObjectSchema
  ): (req: Request, res: Response, next: NextFunction) => void {
    return ValidationMiddleware.validate(schema, 'params');
  }
}

export const validateBody = ValidationMiddleware.validateBody;
export const validateQuery = ValidationMiddleware.validateQuery;
export const validateParams = ValidationMiddleware.validateParams;
