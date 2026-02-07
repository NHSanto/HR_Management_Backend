import { Request, Response } from 'express';
import { employeeService } from '../services';
import {
  EmployeeCreateInput,
  EmployeeUpdateInput,
  EmployeeQueryParams,
  ApiResponse,
  Employee,
  PaginatedResponse,
} from '../types';

export class EmployeeController {
  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const params: EmployeeQueryParams = {
        page: req.query.page ? parseInt(req.query.page as string, 10) : 1,
        limit: req.query.limit ? parseInt(req.query.limit as string, 10) : 10,
        search: req.query.search as string | undefined,
      };

      const result: PaginatedResponse<Employee> = await employeeService.getAllEmployees(params);

      const response: ApiResponse<PaginatedResponse<Employee>> = {
        success: true,
        message: 'Employees retrieved successfully',
        data: result,
      };

      res.status(200).json(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to retrieve employees';

      const response: ApiResponse = {
        success: false,
        message,
      };

      res.status(500).json(response);
    }
  }

  async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string, 10);
      const employee: Employee = await employeeService.getEmployeeById(id);

      const response: ApiResponse<Employee> = {
        success: true,
        message: 'Employee retrieved successfully',
        data: employee,
      };

      res.status(200).json(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to retrieve employee';
      const status = message === 'Employee not found' ? 404 : 500;

      const response: ApiResponse = {
        success: false,
        message,
      };

      res.status(status).json(response);
    }
  }

  async create(req: Request, res: Response): Promise<void> {
    try {
      const data: EmployeeCreateInput = req.body;

      // Add photo path if file was uploaded
      if (req.file) {
        data.photo_path = req.file.path;
      }

      const employee: Employee = await employeeService.createEmployee(data);

      const response: ApiResponse<Employee> = {
        success: true,
        message: 'Employee created successfully',
        data: employee,
      };

      res.status(201).json(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create employee';

      const response: ApiResponse = {
        success: false,
        message,
      };

      res.status(400).json(response);
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string, 10);
      const data: EmployeeUpdateInput = req.body;

      // Add photo path if file was uploaded
      if (req.file) {
        data.photo_path = req.file.path;
      }

      const employee: Employee = await employeeService.updateEmployee(id, data);

      const response: ApiResponse<Employee> = {
        success: true,
        message: 'Employee updated successfully',
        data: employee,
      };

      res.status(200).json(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update employee';
      const status = message === 'Employee not found' ? 404 : 400;

      const response: ApiResponse = {
        success: false,
        message,
      };

      res.status(status).json(response);
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string, 10);
      await employeeService.deleteEmployee(id);

      const response: ApiResponse = {
        success: true,
        message: 'Employee deleted successfully',
      };

      res.status(200).json(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete employee';
      const status = message === 'Employee not found' ? 404 : 500;

      const response: ApiResponse = {
        success: false,
        message,
      };

      res.status(status).json(response);
    }
  }
}

export const employeeController = new EmployeeController();
