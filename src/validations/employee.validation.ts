import Joi from 'joi';
import { EmployeeCreateInput, EmployeeUpdateInput } from '../types';

export const createEmployeeSchema = Joi.object<EmployeeCreateInput>({
  name: Joi.string().min(2).max(100).required().messages({
    'string.min': 'Name must be at least 2 characters long',
    'string.max': 'Name must not exceed 100 characters',
    'any.required': 'Name is required',
  }),
  age: Joi.number().integer().min(18).max(100).required().messages({
    'number.min': 'Age must be at least 18',
    'number.max': 'Age must not exceed 100',
    'any.required': 'Age is required',
  }),
  designation: Joi.string().min(2).max(100).required().messages({
    'string.min': 'Designation must be at least 2 characters long',
    'string.max': 'Designation must not exceed 100 characters',
    'any.required': 'Designation is required',
  }),
  hiring_date: Joi.date().iso().required().messages({
    'date.format': 'Hiring date must be in ISO format (YYYY-MM-DD)',
    'any.required': 'Hiring date is required',
  }),
  date_of_birth: Joi.date().iso().required().messages({
    'date.format': 'Date of birth must be in ISO format (YYYY-MM-DD)',
    'any.required': 'Date of birth is required',
  }),
  salary: Joi.number().positive().precision(2).required().messages({
    'number.positive': 'Salary must be a positive number',
    'any.required': 'Salary is required',
  }),
});

export const updateEmployeeSchema = Joi.object<EmployeeUpdateInput>({
  name: Joi.string().min(2).max(100).messages({
    'string.min': 'Name must be at least 2 characters long',
    'string.max': 'Name must not exceed 100 characters',
  }),
  age: Joi.number().integer().min(18).max(100).messages({
    'number.min': 'Age must be at least 18',
    'number.max': 'Age must not exceed 100',
  }),
  designation: Joi.string().min(2).max(100).messages({
    'string.min': 'Designation must be at least 2 characters long',
    'string.max': 'Designation must not exceed 100 characters',
  }),
  hiring_date: Joi.date().iso().messages({
    'date.format': 'Hiring date must be in ISO format (YYYY-MM-DD)',
  }),
  date_of_birth: Joi.date().iso().messages({
    'date.format': 'Date of birth must be in ISO format (YYYY-MM-DD)',
  }),
  salary: Joi.number().positive().precision(2).messages({
    'number.positive': 'Salary must be a positive number',
  }),
})
  .min(1)
  .messages({
    'object.min': 'At least one field must be provided for update',
  });

export const employeeQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  search: Joi.string().max(100).allow(''),
});
