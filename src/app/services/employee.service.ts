import { Injectable, computed, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { createSeedEmployees } from '../data/employees.seed';
import { EMPLOYEE_GROUPS } from '../data/groups.seed';
import {
  Employee,
  EmployeeFilter,
  EmployeeListState,
  EmployeeSortField,
} from '../models/employee.model';

const DEFAULT_FILTER: EmployeeFilter = {
  keyword: '',
  email: '',
  group: '',
  status: '',
};

const DEFAULT_LIST_STATE: EmployeeListState = {
  filter: { ...DEFAULT_FILTER },
  sort: { field: 'firstName', direction: 'asc' },
  page: 1,
  pageSize: environment.defaultPageSize,
};

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly employeesSignal = signal<Employee[]>(createSeedEmployees());
  private readonly listStateSignal = signal<EmployeeListState>(this.loadListState());

  readonly groups = EMPLOYEE_GROUPS;
  readonly listState = this.listStateSignal.asReadonly();
  readonly totalCount = computed(() => this.employeesSignal().length);
  readonly filteredByNone = this.employeesSignal.asReadonly();

  readonly filteredEmployees = computed(() => {
    const { filter, sort } = this.listStateSignal();
    const keyword = filter.keyword.trim().toLowerCase();
    const emailQuery = filter.email.trim().toLowerCase();
    const groupQuery = filter.group.trim();
    const statusQuery = filter.status.trim();

    // Every active filter parameter is combined with AND semantics.
    const filtered = this.employeesSignal().filter((employee) => {
      const fullName = `${employee.firstName} ${employee.lastName}`.toLowerCase();

      const matchesKeyword =
        !keyword ||
        fullName.includes(keyword) ||
        employee.username.toLowerCase().includes(keyword);

      const matchesEmail =
        !emailQuery || employee.email.toLowerCase().includes(emailQuery);

      const matchesGroup = !groupQuery || employee.group === groupQuery;
      const matchesStatus = !statusQuery || employee.status === statusQuery;

      return matchesKeyword && matchesEmail && matchesGroup && matchesStatus;
    });

    return [...filtered].sort((a, b) => {
      const dir = sort.direction === 'asc' ? 1 : -1;
      if (sort.field === 'basicSalary') {
        return (a.basicSalary - b.basicSalary) * dir;
      }

      const left = String(a[sort.field]).toLowerCase();
      const right = String(b[sort.field]).toLowerCase();
      return left.localeCompare(right) * dir;
    });
  });

  readonly totalPages = computed(() => {
    const total = this.filteredEmployees().length;
    const size = this.listStateSignal().pageSize;
    return Math.max(1, Math.ceil(total / size));
  });

  readonly pagedEmployees = computed(() => {
    const { page, pageSize } = this.listStateSignal();
    const safePage = Math.min(Math.max(1, page), this.totalPages());
    const start = (safePage - 1) * pageSize;
    return this.filteredEmployees().slice(start, start + pageSize);
  });

  getByUsername(username: string): Employee | undefined {
    const target = username.trim().toLowerCase();
    return this.employeesSignal().find((emp) => emp.username.toLowerCase() === target);
  }

  isUsernameTaken(username: string, excludeUsername?: string): boolean {
    const target = username.trim().toLowerCase();
    const excluded = excludeUsername?.trim().toLowerCase();
    if (excluded && target === excluded) {
      return false;
    }
    return this.getByUsername(target) !== undefined;
  }

  addEmployee(employee: Employee): void {
    this.employeesSignal.update((current) => [employee, ...current]);
  }

  updateEmployee(originalUsername: string, updated: Employee): void {
    const target = originalUsername.trim().toLowerCase();
    this.employeesSignal.update((current) =>
      current.map((emp) => (emp.username.toLowerCase() === target ? updated : emp))
    );
  }

  deleteEmployee(username: string): void {
    const target = username.trim().toLowerCase();
    this.employeesSignal.update((current) =>
      current.filter((emp) => emp.username.toLowerCase() !== target)
    );

    const maxPage = this.totalPages();
    if (this.listStateSignal().page > maxPage) {
      this.setPage(maxPage);
    }
  }

  updateFilter(partial: Partial<EmployeeFilter>): void {
    this.setState({
      ...this.listStateSignal(),
      filter: { ...this.listStateSignal().filter, ...partial },
      page: 1,
    });
  }

  resetFilters(): void {
    this.setState({
      ...this.listStateSignal(),
      filter: { ...DEFAULT_FILTER },
      page: 1,
    });
  }

  toggleSort(field: EmployeeSortField): void {
    const current = this.listStateSignal().sort;
    const nextDirection =
      current.field === field && current.direction === 'asc' ? 'desc' : 'asc';

    this.setState({
      ...this.listStateSignal(),
      sort: { field, direction: nextDirection },
      page: 1,
    });
  }

  setPage(page: number): void {
    const clamped = Math.min(Math.max(1, page), this.totalPages());
    this.setState({
      ...this.listStateSignal(),
      page: clamped,
    });
  }

  setPageSize(pageSize: number): void {
    this.setState({
      ...this.listStateSignal(),
      pageSize,
      page: 1,
    });
  }

  private setState(next: EmployeeListState): void {
    this.listStateSignal.set(next);
    try {
      sessionStorage.setItem(environment.storageKeys.listState, JSON.stringify(next));
    } catch {
      // Ignore storage access failures in restricted environments.
    }
  }

  private loadListState(): EmployeeListState {
    try {
      const raw = sessionStorage.getItem(environment.storageKeys.listState);
      if (!raw) {
        return structuredClone(DEFAULT_LIST_STATE);
      }

      const parsed = JSON.parse(raw) as Partial<EmployeeListState>;
      return {
        filter: { ...DEFAULT_FILTER, ...(parsed.filter ?? {}) },
        sort: parsed.sort ?? { ...DEFAULT_LIST_STATE.sort },
        page: typeof parsed.page === 'number' && parsed.page >= 1 ? parsed.page : 1,
        pageSize:
          typeof parsed.pageSize === 'number' && parsed.pageSize > 0
            ? parsed.pageSize
            : environment.defaultPageSize,
      };
    } catch {
      return structuredClone(DEFAULT_LIST_STATE);
    }
  }
}
