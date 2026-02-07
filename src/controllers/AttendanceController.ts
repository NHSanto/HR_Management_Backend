import { Request, Response } from 'express';
import { attendanceService } from '../services';
import {
  AttendanceCreateInput,
  AttendanceUpdateInput,
  AttendanceQueryParams,
  ApiResponse,
  Attendance,
  PaginatedResponse,
  AttendanceReportResponse,
} from '../types';

export class AttendanceController {
  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const params: AttendanceQueryParams = {
        employee_id: req.query.employee_id
          ? parseInt(req.query.employee_id as string, 10)
          : undefined,
        from: req.query.from as string | undefined,
        to: req.query.to as string | undefined,
        date: req.query.date as string | undefined,
        page: req.query.page ? parseInt(req.query.page as string, 10) : 1,
        limit: req.query.limit ? parseInt(req.query.limit as string, 10) : 10,
      };

      const result: PaginatedResponse<Attendance> =
        await attendanceService.getAllAttendance(params);

      const response: ApiResponse<PaginatedResponse<Attendance>> = {
        success: true,
        message: 'Attendance records retrieved successfully',
        data: result,
      };

      res.status(200).json(response);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to retrieve attendance records';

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
      const attendance: Attendance = await attendanceService.getAttendanceById(id);

      const response: ApiResponse<Attendance> = {
        success: true,
        message: 'Attendance record retrieved successfully',
        data: attendance,
      };

      res.status(200).json(response);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to retrieve attendance record';
      const status = message === 'Attendance record not found' ? 404 : 500;

      const response: ApiResponse = {
        success: false,
        message,
      };

      res.status(status).json(response);
    }
  }

  async create(req: Request, res: Response): Promise<void> {
    try {
      const data: AttendanceCreateInput = req.body;
      const attendance: Attendance = await attendanceService.createOrUpdateAttendance(data);

      const response: ApiResponse<Attendance> = {
        success: true,
        message: 'Attendance record created/updated successfully',
        data: attendance,
      };

      res.status(201).json(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create attendance record';
      const status = message === 'Employee not found' ? 404 : 400;

      const response: ApiResponse = {
        success: false,
        message,
      };

      res.status(status).json(response);
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string, 10);
      const data: AttendanceUpdateInput = req.body;
      const attendance: Attendance = await attendanceService.updateAttendance(id, data);

      const response: ApiResponse<Attendance> = {
        success: true,
        message: 'Attendance record updated successfully',
        data: attendance,
      };

      res.status(200).json(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update attendance record';
      const status = message.includes('not found') ? 404 : 400;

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
      await attendanceService.deleteAttendance(id);

      const response: ApiResponse = {
        success: true,
        message: 'Attendance record deleted successfully',
      };

      res.status(200).json(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete attendance record';
      const status = message === 'Attendance record not found' ? 404 : 500;

      const response: ApiResponse = {
        success: false,
        message,
      };

      res.status(status).json(response);
    }
  }

  async getReport(req: Request, res: Response): Promise<void> {
    try {
      const month = req.query.month as string;
      const employeeId = req.query.employee_id
        ? parseInt(req.query.employee_id as string, 10)
        : undefined;

      const report: AttendanceReportResponse = await attendanceService.getMonthlyReport(
        month,
        employeeId
      );

      const response: ApiResponse<AttendanceReportResponse> = {
        success: true,
        message: 'Attendance report generated successfully',
        data: report,
      };

      res.status(200).json(response);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to generate attendance report';
      const status = message === 'Employee not found' ? 404 : 500;

      const response: ApiResponse = {
        success: false,
        message,
      };

      res.status(status).json(response);
    }
  }
}

export const attendanceController = new AttendanceController();
