import { Injectable, computed, inject, signal } from '@angular/core';
import {
  LeaveRequest,
  LeaveRequestStatus,
  LeaveType,
} from '../models/leave-request.model';
import { EmployeeService } from './employee.service';

const LEAVE_REASONS: Record<LeaveType, string[]> = {
  'Annual Leave': [
    'Family trip outside the city, handover notes shared with team.',
    'Scheduled personal rest days; coverage arranged with lead.',
    'Attending family wedding ceremony in Bandung.',
  ],
  'Sick Leave': [
    'Recovering from seasonal flu per clinic recommendation.',
    'Dental procedure and one day of post-treatment rest.',
    'High fever since last night; medical note attached on follow-up.',
  ],
  'Personal Leave': [
    'Renewing civil registry and personal identification documents.',
    'Home relocation logistics and utility installation.',
    'Attending child school parent-teacher conference.',
  ],
};

const LEAVE_TYPES: readonly LeaveType[] = [
  'Annual Leave',
  'Sick Leave',
  'Personal Leave',
];

@Injectable({ providedIn: 'root' })
export class LeaveRequestService {
  private readonly employeeService = inject(EmployeeService);
  private readonly requestsSignal = signal<LeaveRequest[]>(this.createInitialRequests());

  readonly requests = this.requestsSignal.asReadonly();
  readonly pendingCount = computed(
    () => this.requestsSignal().filter((req) => req.status === 'Pending').length
  );

  updateStatus(id: string, status: LeaveRequestStatus): LeaveRequest | undefined {
    let updated: LeaveRequest | undefined;
    this.requestsSignal.update((current) =>
      current.map((item) => {
        if (item.id !== id) {
          return item;
        }
        updated = { ...item, status };
        return updated;
      })
    );
    return updated;
  }

  private createInitialRequests(): LeaveRequest[] {
    const employees = this.employeeService.filteredByNone().slice(0, 18);
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    return employees.map((emp, index) => {
      const type = LEAVE_TYPES[index % LEAVE_TYPES.length];
      const reasons = LEAVE_REASONS[type];
      const reason = reasons[index % reasons.length];
      const days = type === 'Annual Leave' ? 2 + (index % 3) : 1 + (index % 2);

      const startDay = 3 + ((index * 2) % 21);
      const start = new Date(year, month, startDay);
      const end = new Date(year, month, startDay + days - 1);
      const submitted = new Date(year, month, Math.max(1, startDay - 2));

      let status: LeaveRequestStatus = 'Pending';
      if (index % 4 === 2) status = 'Approved';
      if (index % 4 === 3) status = 'Rejected';

      return {
        id: `LR-${String(101 + index)}`,
        username: emp.username,
        employeeName: `${emp.firstName} ${emp.lastName}`,
        group: emp.group,
        type,
        startDate: this.toIsoDate(start),
        endDate: this.toIsoDate(end),
        days,
        reason,
        status,
        submittedAt: this.toIsoDate(submitted),
      };
    });
  }

  private toIsoDate(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}
