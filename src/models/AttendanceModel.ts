import { BaseModel } from './BaseModel';
import {
  Attendance,
  AttendanceQueryParams,
  PaginatedResponse,
  AttendanceReportItem,
} from '../types';

export class AttendanceModel extends BaseModel<Attendance> {
  protected tableName = 'attendance';

  async findByEmployeeAndDate(employeeId: number, date: string): Promise<Attendance | undefined> {
    // Ensure we only use the date part (YYYY-MM-DD)
    const dateOnly = date.split('T')[0]!;

    return this.db(this.tableName)
      .where('employee_id', employeeId)
      .andWhereRaw('DATE(date) = ?', [dateOnly])
      .first();
  }

  async upsert(data: {
    employee_id: number;
    date: string;
    check_in_time: string;
  }): Promise<Attendance> {
    // Ensure we only use the date part (YYYY-MM-DD)
    const dateOnly = data.date.split('T')[0]!;

    const existing = await this.findByEmployeeAndDate(data.employee_id, dateOnly);

    if (existing) {
      // Update existing record
      await this.db(this.tableName)
        .where('id', existing.id)
        .update({ check_in_time: data.check_in_time, updated_at: new Date() });

      const updated = await this.findById(existing.id);
      return updated as Attendance;
    }

    // Create new record
    const [insertId] = await this.db(this.tableName).insert({
      employee_id: data.employee_id,
      date: dateOnly,
      check_in_time: data.check_in_time,
    });
    const created = await this.findById(insertId);
    return created as Attendance;
  }

  async findAllPaginated(params: AttendanceQueryParams): Promise<PaginatedResponse<Attendance>> {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const offset = (page - 1) * limit;

    let query = this.db(this.tableName);
    let countQuery = this.db(this.tableName);

    // Apply filters
    if (params.employee_id) {
      query = query.where('employee_id', params.employee_id);
      countQuery = countQuery.where('employee_id', params.employee_id);
    }

    if (params.date) {
      const dateOnly = params.date.split('T')[0];
      query = query.whereRaw('DATE(date) = ?', [dateOnly]);
      countQuery = countQuery.whereRaw('DATE(date) = ?', [dateOnly]);
    }

    if (params.from) {
      const fromDate = params.from.split('T')[0];
      query = query.whereRaw('DATE(date) >= ?', [fromDate]);
      countQuery = countQuery.whereRaw('DATE(date) >= ?', [fromDate]);
    }

    if (params.to) {
      const toDate = params.to.split('T')[0];
      query = query.whereRaw('DATE(date) <= ?', [toDate]);
      countQuery = countQuery.whereRaw('DATE(date) <= ?', [toDate]);
    }

    // Get total count
    const [countResult] = await countQuery.count('id as count');
    const total = parseInt((countResult as { count: string | number }).count as string, 10);

    // Get paginated data
    const data = await query
      .select('*')
      .orderBy('date', 'desc')
      .orderBy('check_in_time', 'asc')
      .limit(limit)
      .offset(offset);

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

  async getMonthlyReport(month: string, employeeId?: number): Promise<AttendanceReportItem[]> {
    // month format: YYYY-MM
    const [year, monthNum] = month.split('-');
    const startDate = `${month}-01`;
    const endDate = new Date(parseInt(year!, 10), parseInt(monthNum!, 10), 0)
      .toISOString()
      .split('T')[0];

    let query = this.db(this.tableName)
      .join('employees', 'attendance.employee_id', 'employees.id')
      .whereNull('employees.deleted_at')
      .whereRaw('DATE(attendance.date) BETWEEN ? AND ?', [startDate, endDate])
      .select(
        'employees.id as employee_id',
        'employees.name',
        this.db.raw('COUNT(attendance.id) as days_present'),
        this.db.raw(
          "SUM(CASE WHEN attendance.check_in_time > '09:45:00' THEN 1 ELSE 0 END) as times_late"
        )
      )
      .groupBy('employees.id', 'employees.name');

    if (employeeId) {
      query = query.where('employees.id', employeeId);
    }

    const results = await query;

    return results.map(
      (row: {
        employee_id: number;
        name: string;
        days_present: string | number;
        times_late: string | number;
      }) => ({
        employee_id: row.employee_id,
        name: row.name,
        days_present: parseInt(row.days_present as string, 10),
        times_late: parseInt(row.times_late as string, 10),
      })
    );
  }
}

export const attendanceModel = new AttendanceModel();
