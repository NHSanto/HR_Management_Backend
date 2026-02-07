import { attendanceModel, employeeModel } from '../models';
import {
  Attendance,
  AttendanceCreateInput,
  AttendanceUpdateInput,
  AttendanceQueryParams,
  PaginatedResponse,
  AttendanceReportItem,
  AttendanceReportResponse,
} from '../types';

export class AttendanceService {
  async getAllAttendance(params: AttendanceQueryParams): Promise<PaginatedResponse<Attendance>> {
    return attendanceModel.findAllPaginated(params);
  }

  async getAttendanceById(id: number): Promise<Attendance> {
    const attendance = await attendanceModel.findById(id);

    if (!attendance) {
      throw new Error('Attendance record not found');
    }

    return attendance;
  }

  async createOrUpdateAttendance(data: AttendanceCreateInput): Promise<Attendance> {
    // Verify employee exists
    const employeeExists = await employeeModel.exists(data.employee_id);

    if (!employeeExists) {
      throw new Error('Employee not found');
    }

    // Upsert attendance (create or update if exists)
    return attendanceModel.upsert(data);
  }

  async updateAttendance(id: number, data: AttendanceUpdateInput): Promise<Attendance> {
    const exists = await attendanceModel.exists(id);

    if (!exists) {
      throw new Error('Attendance record not found');
    }

    // If employee_id is being updated, verify the new employee exists
    if (data.employee_id) {
      const employeeExists = await employeeModel.exists(data.employee_id);
      if (!employeeExists) {
        throw new Error('Employee not found');
      }
    }

    const updated = await attendanceModel.update(id, data);

    if (!updated) {
      throw new Error('Failed to update attendance');
    }

    return updated;
  }

  async deleteAttendance(id: number): Promise<void> {
    const exists = await attendanceModel.exists(id);

    if (!exists) {
      throw new Error('Attendance record not found');
    }

    const deleted = await attendanceModel.delete(id);

    if (!deleted) {
      throw new Error('Failed to delete attendance');
    }
  }

  async getMonthlyReport(month: string, employeeId?: number): Promise<AttendanceReportResponse> {
    // If employee_id provided, verify employee exists
    if (employeeId) {
      const employeeExists = await employeeModel.exists(employeeId);
      if (!employeeExists) {
        throw new Error('Employee not found');
      }
    }

    const report: AttendanceReportItem[] = await attendanceModel.getMonthlyReport(
      month,
      employeeId
    );

    return {
      month,
      report,
    };
  }
}

export const attendanceService = new AttendanceService();
