import { BaseModel } from './BaseModel';
import { Employee, EmployeeQueryParams, PaginatedResponse } from '../types';

export class EmployeeModel extends BaseModel<Employee> {
  protected tableName = 'employees';

  // Override findAll to exclude soft-deleted records
  async findAll(): Promise<Employee[]> {
    return this.db(this.tableName).whereNull('deleted_at').select('*');
  }

  // Override findById to exclude soft-deleted records
  async findById(id: number): Promise<Employee | undefined> {
    return this.db(this.tableName).where('id', id).whereNull('deleted_at').first();
  }

  // Override exists to exclude soft-deleted records
  async exists(id: number): Promise<boolean> {
    const result = await this.db(this.tableName).where('id', id).whereNull('deleted_at').first();
    return !!result;
  }

  // Soft delete: set deleted_at instead of removing
  async softDelete(id: number): Promise<boolean> {
    const updated = await this.db(this.tableName)
      .where('id', id)
      .whereNull('deleted_at')
      .update({ deleted_at: new Date() });
    return updated > 0;
  }

  async findAllPaginated(params: EmployeeQueryParams): Promise<PaginatedResponse<Employee>> {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const offset = (page - 1) * limit;

    // Exclude soft-deleted records
    let query = this.db(this.tableName).whereNull('deleted_at');
    let countQuery = this.db(this.tableName).whereNull('deleted_at');

    // Apply search filter
    if (params.search) {
      const searchTerm = `%${params.search}%`;
      query = query.whereRaw('LOWER(name) LIKE LOWER(?)', [searchTerm]);
      countQuery = countQuery.whereRaw('LOWER(name) LIKE LOWER(?)', [searchTerm]);
    }

    // Get total count
    const [countResult] = await countQuery.count('id as count');
    const total = parseInt((countResult as { count: string | number }).count as string, 10);

    // Get paginated data
    const data = await query.select('*').orderBy('created_at', 'desc').limit(limit).offset(offset);

    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async searchByName(name: string): Promise<Employee[]> {
    return this.db(this.tableName)
      .whereNull('deleted_at')
      .whereRaw('LOWER(name) LIKE LOWER(?)', [`%${name}%`])
      .select('*');
  }
}

export const employeeModel = new EmployeeModel();
