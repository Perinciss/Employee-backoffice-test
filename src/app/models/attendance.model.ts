import { Employee } from './employee.model';

export type AttendanceDayStatus = 'Present' | 'Late' | 'Leave' | 'Absent' | 'Weekend';

export interface AttendanceDayRecord {
  day: number;
  date: string;
  weekday: string;
  status: AttendanceDayStatus;
  checkIn?: string;
  checkOut?: string;
}

export interface MonthlyAttendanceRecord {
  employee: Employee;
  monthKey: string;
  workingDays: number;
  present: number;
  late: number;
  leave: number;
  absent: number;
  attendanceRate: number;
  days: AttendanceDayRecord[];
}

export interface MonthOption {
  key: string; // YYYY-MM
  label: string;
}
