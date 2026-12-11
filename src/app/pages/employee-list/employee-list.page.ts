import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';
import { EMPLOYEE_STATUSES } from '../../data/groups.seed';
import { Employee, EmployeeSortField } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { ToastService } from '../../services/toast.service';
import { RupiahPipe } from '../../shared/pipes/rupiah.pipe';
import {
  getFullName,
  getInitials,
  getStatusModifier,
} from '../../utils/transformers/employee.transformer';

@Component({
  selector: 'app-employee-list-page',
  standalone: true,
  imports: [RouterLink, RupiahPipe],
  templateUrl: './employee-list.page.html',
  styleUrl: './employee-list.page.scss',
})
export class EmployeeListPage {
  private readonly employeeService = inject(EmployeeService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly groups = this.employeeService.groups;
  readonly statuses = EMPLOYEE_STATUSES;
  readonly pageSizeOptions = environment.pageSizeOptions;

  readonly state = this.employeeService.listState;
  readonly totalCount = this.employeeService.totalCount;
  readonly filteredEmployees = this.employeeService.filteredEmployees;
  readonly pagedEmployees = this.employeeService.pagedEmployees;
  readonly totalPages = this.employeeService.totalPages;

  readonly getFullName = getFullName;
  readonly getInitials = getInitials;
  readonly getStatusModifier = getStatusModifier;

  readonly hasActiveFilters = computed(() => {
    const { keyword, email, group, status } = this.state().filter;
    return Boolean(keyword.trim() || email.trim() || group || status);
  });

  readonly activeFilterCount = computed(() => {
    const { keyword, email, group, status } = this.state().filter;
    return [keyword.trim(), email.trim(), group, status].filter(Boolean).length;
  });

  readonly rangeSummary = computed(() => {
    const total = this.filteredEmployees().length;
    if (total === 0) {
      return { start: 0, end: 0, total: 0 };
    }
    const { page, pageSize } = this.state();
    const start = (page - 1) * pageSize + 1;
    const end = Math.min(page * pageSize, total);
    return { start, end, total };
  });

  readonly visiblePages = computed<(number | 'ellipsis')[]>(() => {
    const total = this.totalPages();
    const current = this.state().page;

    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    const pages: (number | 'ellipsis')[] = [1];
    if (current > 3) {
      pages.push('ellipsis');
    }

    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    for (let p = start; p <= end; p++) {
      pages.push(p);
    }

    if (current < total - 2) {
      pages.push('ellipsis');
    }
    pages.push(total);

    return pages;
  });

  onKeywordChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.employeeService.updateFilter({ keyword: value });
  }

  onEmailChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.employeeService.updateFilter({ email: value });
  }

  onGroupChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.employeeService.updateFilter({ group: value });
  }

  onStatusChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.employeeService.updateFilter({ status: value });
  }

  resetFilters(): void {
    this.employeeService.resetFilters();
  }

  toggleSort(field: EmployeeSortField): void {
    this.employeeService.toggleSort(field);
  }

  getSortIndicator(field: EmployeeSortField): string {
    const { field: activeField, direction } = this.state().sort;
    if (activeField !== field) {
      return '↕';
    }
    return direction === 'asc' ? '↑' : '↓';
  }

  onPageSizeChange(event: Event): void {
    const size = Number((event.target as HTMLSelectElement).value);
    this.employeeService.setPageSize(size);
  }

  goToPage(page: number): void {
    this.employeeService.setPage(page);
  }

  openDetail(employee: Employee): void {
    this.router.navigate(['/employees', employee.username]);
  }

  onEditClick(event: MouseEvent, employee: Employee): void {
    event.stopPropagation();
    this.router.navigate(['/employees', employee.username, 'edit']);
  }

  onDeleteClick(event: MouseEvent, employee: Employee): void {
    event.stopPropagation();
    this.employeeService.deleteEmployee(employee.username);
    this.toast.show(
      'delete',
      'Employee Deleted',
      `Removed ${getFullName(employee)} (@${employee.username}) from the current session.`
    );
  }
}
