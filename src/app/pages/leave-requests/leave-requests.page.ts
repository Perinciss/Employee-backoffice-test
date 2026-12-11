import { Component, computed, inject, signal } from '@angular/core';
import {
  LeaveRequest,
  LeaveRequestStatus,
  LeaveType,
} from '../../models/leave-request.model';
import { LeaveRequestService } from '../../services/leave-request.service';
import { ToastService } from '../../services/toast.service';

type StatusFilter = 'All' | LeaveRequestStatus;

@Component({
  selector: 'app-leave-requests-page',
  standalone: true,
  templateUrl: './leave-requests.page.html',
  styleUrl: './leave-requests.page.scss',
})
export class LeaveRequestsPage {
  private readonly leaveService = inject(LeaveRequestService);
  private readonly toast = inject(ToastService);

  readonly leaveTypes: readonly LeaveType[] = [
    'Annual Leave',
    'Sick Leave',
    'Personal Leave',
  ];

  readonly statusTabs: readonly StatusFilter[] = [
    'All',
    'Pending',
    'Approved',
    'Rejected',
  ];

  readonly activeStatus = signal<StatusFilter>('All');
  readonly keyword = signal('');
  readonly selectedType = signal('');

  readonly allRequests = this.leaveService.requests;
  readonly pendingCount = this.leaveService.pendingCount;

  readonly counts = computed(() => {
    const list = this.allRequests();
    return {
      All: list.length,
      Pending: list.filter((r) => r.status === 'Pending').length,
      Approved: list.filter((r) => r.status === 'Approved').length,
      Rejected: list.filter((r) => r.status === 'Rejected').length,
    };
  });

  readonly filteredRequests = computed(() => {
    const status = this.activeStatus();
    const query = this.keyword().trim().toLowerCase();
    const type = this.selectedType();

    return this.allRequests().filter((req) => {
      const matchesStatus = status === 'All' || req.status === status;
      const matchesType = !type || req.type === type;
      const matchesKeyword =
        !query ||
        req.employeeName.toLowerCase().includes(query) ||
        req.group.toLowerCase().includes(query) ||
        req.id.toLowerCase().includes(query);

      return matchesStatus && matchesType && matchesKeyword;
    });
  });

  setStatusTab(status: StatusFilter): void {
    this.activeStatus.set(status);
  }

  onKeywordChange(event: Event): void {
    this.keyword.set((event.target as HTMLInputElement).value);
  }

  onTypeChange(event: Event): void {
    this.selectedType.set((event.target as HTMLSelectElement).value);
  }

  approve(request: LeaveRequest): void {
    this.leaveService.updateStatus(request.id, 'Approved');
    this.toast.show(
      'success',
      'Leave Approved',
      `Approved ${request.type.toLowerCase()} for ${request.employeeName} (${request.id}).`
    );
  }

  reject(request: LeaveRequest): void {
    this.leaveService.updateStatus(request.id, 'Rejected');
    this.toast.show(
      'delete',
      'Leave Rejected',
      `Rejected ${request.type.toLowerCase()} for ${request.employeeName} (${request.id}).`
    );
  }

  resetToPending(request: LeaveRequest): void {
    this.leaveService.updateStatus(request.id, 'Pending');
    this.toast.show(
      'edit',
      'Status Reset',
      `Moved request ${request.id} back to Pending review.`
    );
  }

  formatDateRange(request: LeaveRequest): string {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
    });
    const start = fmt.format(new Date(request.startDate));
    if (request.startDate === request.endDate) {
      return `${start} (${request.days}d)`;
    }
    const end = fmt.format(new Date(request.endDate));
    return `${start} – ${end} (${request.days}d)`;
  }

  getStatusClass(status: LeaveRequestStatus): string {
    switch (status) {
      case 'Approved':
        return 'status-badge--active';
      case 'Pending':
        return 'status-badge--on-leave';
      case 'Rejected':
        return 'leave-badge--rejected';
    }
  }
}
