export type LeaveType = 'Annual Leave' | 'Sick Leave' | 'Personal Leave';
export type LeaveRequestStatus = 'Pending' | 'Approved' | 'Rejected';

export interface LeaveRequest {
  id: string;
  username: string;
  employeeName: string;
  group: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveRequestStatus;
  submittedAt: string;
}
