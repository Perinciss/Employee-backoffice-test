import { Component, computed, inject, signal } from '@angular/core';
import { AttendanceDayStatus, MonthlyAttendanceRecord } from '../../models/attendance.model';
import { AttendanceService } from '../../services/attendance.service';
import { EmployeeService } from '../../services/employee.service';
import { getFullName, getInitials } from '../../utils/transformers/employee.transformer';

@Component({
  selector: 'app-attendance-page',
  standalone: true,
  templateUrl: './attendance.page.html',
  styleUrl: './attendance.page.scss',
})
export class AttendancePage {
  private readonly attendanceService = inject(AttendanceService);
  private readonly employeeService = inject(EmployeeService);

  readonly monthOptions = this.attendanceService.monthOptions;
  readonly groups = this.employeeService.groups;
  readonly pageSizeOptions = [10, 25, 50] as const;

  readonly selectedMonth = signal(this.monthOptions[0].key);
  readonly keyword = signal('');
  readonly selectedGroup = signal('');
  readonly page = signal(1);
  readonly pageSize = signal(10);
  readonly expandedUsername = signal<string | null>(null);

  readonly getFullName = getFullName;
  readonly getInitials = getInitials;

  readonly allRecords = computed(() =>
    this.attendanceService.getMonthlyAttendance(this.selectedMonth())
  );

  readonly filteredRecords = computed(() => {
    const query = this.keyword().trim().toLowerCase();
    const group = this.selectedGroup();

    return this.allRecords().filter((record) => {
      const fullName = getFullName(record.employee).toLowerCase();
      const matchesKeyword =
        !query ||
        fullName.includes(query) ||
        record.employee.username.toLowerCase().includes(query);
      const matchesGroup = !group || record.employee.group === group;

      return matchesKeyword && matchesGroup;
    });
  });

  readonly summary = computed(() => {
    const list = this.filteredRecords();
    const workingDays = list[0]?.workingDays ?? 0;
    const avgRate =
      list.length > 0
        ? Math.round(list.reduce((sum, item) => sum + item.attendanceRate, 0) / list.length)
        : 0;
    const totalLate = list.reduce((sum, item) => sum + item.late, 0);
    const totalAbsent = list.reduce((sum, item) => sum + item.absent, 0);

    return { workingDays, avgRate, totalLate, totalAbsent };
  });

  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredRecords().length / this.pageSize()))
  );

  readonly pagedRecords = computed(() => {
    const safePage = Math.min(this.page(), this.totalPages());
    const start = (safePage - 1) * this.pageSize();
    return this.filteredRecords().slice(start, start + this.pageSize());
  });

  readonly selectedMonthLabel = computed(
    () => this.monthOptions.find((m) => m.key === this.selectedMonth())?.label ?? ''
  );

  readonly rangeSummary = computed(() => {
    const total = this.filteredRecords().length;
    if (total === 0) {
      return { start: 0, end: 0, total: 0 };
    }
    const start = (this.page() - 1) * this.pageSize() + 1;
    const end = Math.min(this.page() * this.pageSize(), total);
    return { start, end, total };
  });

  onMonthChange(event: Event): void {
    this.selectedMonth.set((event.target as HTMLSelectElement).value);
    this.page.set(1);
    this.expandedUsername.set(null);
  }

  onKeywordChange(event: Event): void {
    this.keyword.set((event.target as HTMLInputElement).value);
    this.page.set(1);
  }

  onGroupChange(event: Event): void {
    this.selectedGroup.set((event.target as HTMLSelectElement).value);
    this.page.set(1);
  }

  onPageSizeChange(event: Event): void {
    this.pageSize.set(Number((event.target as HTMLSelectElement).value));
    this.page.set(1);
  }

  goToPage(nextPage: number): void {
    this.page.set(Math.min(Math.max(1, nextPage), this.totalPages()));
  }

  toggleDailyLog(record: MonthlyAttendanceRecord): void {
    const username = record.employee.username;
    this.expandedUsername.update((current) => (current === username ? null : username));
  }

  getDayCode(status: AttendanceDayStatus): string {
    switch (status) {
      case 'Present':
        return 'P';
      case 'Late':
        return 'L';
      case 'Leave':
        return 'LV';
      case 'Absent':
        return 'A';
      case 'Weekend':
        return '—';
    }
  }

  getDayClass(status: AttendanceDayStatus): string {
    return `day-cell--${status.toLowerCase()}`;
  }
}
