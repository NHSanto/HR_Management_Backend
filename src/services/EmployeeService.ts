import fs from 'fs';
import path from 'path';
import { employeeModel } from '../models';
import {
  Employee,
  EmployeeCreateInput,
  EmployeeUpdateInput,
  EmployeeQueryParams,
  PaginatedResponse,
} from '../types';

export class EmployeeService {
  async getAllEmployees(params: EmployeeQueryParams): Promise<PaginatedResponse<Employee>> {
    return employeeModel.findAllPaginated(params);
  }

  async getEmployeeById(id: number): Promise<Employee> {
    const employee = await employeeModel.findById(id);

    if (!employee) {
      throw new Error('Employee not found');
    }

    return employee;
  }

  async createEmployee(data: EmployeeCreateInput): Promise<Employee> {
    return employeeModel.create(data);
  }

  async updateEmployee(id: number, data: EmployeeUpdateInput): Promise<Employee> {
    const exists = await employeeModel.exists(id);

    if (!exists) {
      throw new Error('Employee not found');
    }

    const updated = await employeeModel.update(id, data);

    if (!updated) {
      throw new Error('Failed to update employee');
    }

    return updated;
  }

  async deleteEmployee(id: number): Promise<void> {
    const employee = await employeeModel.findById(id);

    if (!employee) {
      throw new Error('Employee not found');
    }

    // Soft delete: set deleted_at timestamp instead of removing from DB
    const deleted = await employeeModel.softDelete(id);

    if (!deleted) {
      throw new Error('Failed to delete employee');
    }
  }

  async updateEmployeePhoto(id: number, photoPath: string): Promise<Employee> {
    const employee = await employeeModel.findById(id);

    if (!employee) {
      throw new Error('Employee not found');
    }

    // Delete old photo if exists
    if (employee.photo_path) {
      const oldPhotoPath = path.resolve(employee.photo_path);
      if (fs.existsSync(oldPhotoPath)) {
        fs.unlinkSync(oldPhotoPath);
      }
    }

    const updated = await employeeModel.update(id, { photo_path: photoPath } as Partial<Employee>);

    if (!updated) {
      throw new Error('Failed to update employee photo');
    }

    return updated;
  }

  async searchEmployees(name: string): Promise<Employee[]> {
    return employeeModel.searchByName(name);
  }
}

export const employeeService = new EmployeeService();
