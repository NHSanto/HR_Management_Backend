import Joi from 'joi';
import { AttendanceCreateInput, AttendanceUpdateInput } from '../types';

export const createAttendanceSchema = Joi.object<AttendanceCreateInput>({
  employee_id: Joi.number().integer().positive().required().messages({
    'number.positive': 'Employee ID must be a positive number',
    'any.required': 'Employee ID is required',
  }),
  date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .required()
    .messages({
      'string.pattern.base': 'Date must be in YYYY-MM-DD format',
      'any.required': 'Date is required',
    }),
  check_in_time: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/)
    .required()
    .messages({
      'string.pattern.base': 'Check-in time must be in HH:MM:SS format',
      'any.required': 'Check-in time is required',
    }),
});

export const updateAttendanceSchema = Joi.object<AttendanceUpdateInput>({
  employee_id: Joi.number().integer().positive().messages({
    'number.positive': 'Employee ID must be a positive number',
  }),
  date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .messages({
      'string.pattern.base': 'Date must be in YYYY-MM-DD format',
    }),
  check_in_time: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/)
    .messages({
      'string.pattern.base': 'Check-in time must be in HH:MM:SS format',
    }),
})
  .min(1)
  .messages({
    'object.min': 'At least one field must be provided for update',
  });

export const attendanceQuerySchema = Joi.object({
  employee_id: Joi.number().integer().positive(),
  from: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/),
  to: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/),
  date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
});

export const attendanceReportSchema = Joi.object({
  month: Joi.string()
    .pattern(/^\d{4}-(0[1-9]|1[0-2])$/)
    .required()
    .messages({
      'string.pattern.base': 'Month must be in YYYY-MM format',
      'any.required': 'Month is required',
    }),
  employee_id: Joi.number().integer().positive(),
});
