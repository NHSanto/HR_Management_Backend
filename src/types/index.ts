import { Request } from 'express';

// JWT Payload type
export interface JwtPayload {
  id: number;
  email: string;
  name: string;
  iat?: number;
  exp?: number;
}

// Extend Express Request to include user
export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
}

// HR User types
export interface HrUser {
  id: number;
  email: string;
  password_hash: string;
  name: string;
  created_at: Date;
  updated_at: Date;
}

export interface HrUserCreateInput {
  email: string;
  password: string;
  name: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: {
    id: number;
    email: string;
    name: string;
  };
}

// Employee types - use string for dates (MySQL returns strings)
export interface Employee {
  id: number;
  name: string;
  age: number;
  designation: string;
  hiring_date: string | Date;
  date_of_birth: string | Date;
  salary: number;
  photo_path: string | null;
  created_at: Date;
  updated_at: Date;
  deleted_at: Date | null;
}

export interface EmployeeCreateInput {
  name: string;
  age: number;
  designation: string;
  hiring_date: string;
  date_of_birth: string;
  salary: number;
  photo_path?: string;
}

export interface EmployeeUpdateInput {
  name?: string;
  age?: number;
  designation?: string;
  hiring_date?: string;
  date_of_birth?: string;
  salary?: number;
  photo_path?: string;
}

export interface EmployeeQueryParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Attendance types
export interface Attendance {
  id: number;
  employee_id: number;
  date: string | Date;
  check_in_time: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface AttendanceCreateInput {
  employee_id: number;
  date: string;
  check_in_time: string;
}

export interface AttendanceUpdateInput {
  employee_id?: number;
  date?: string;
  check_in_time?: string;
}

export interface AttendanceQueryParams {
  employee_id?: number;
  from?: string;
  to?: string;
  date?: string;
  page?: number;
  limit?: number;
}

// Report types
export interface AttendanceReportQuery {
  month: string; // YYYY-MM format
  employee_id?: number;
}

export interface AttendanceReportItem {
  employee_id: number;
  name: string;
  days_present: number;
  times_late: number;
}

export interface AttendanceReportResponse {
  month: string;
  report: AttendanceReportItem[];
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}
