export type EmployeeStatus = 'Active' | 'Probation' | 'On Leave' | 'Inactive';

export interface Employee {
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: string; // ISO datetime string
  basicSalary: number;
  status: EmployeeStatus;
  group: string;
  description: string;
}

export interface EmployeeFilter {
  keyword: string;
  email: string;
  group: string;
  status: string;
}

export type EmployeeSortField =
  | 'firstName'
  | 'username'
  | 'email'
  | 'group'
  | 'basicSalary'
  | 'status';

export type SortDirection = 'asc' | 'desc';

export interface EmployeeSort {
  field: EmployeeSortField;
  direction: SortDirection;
}

export interface EmployeeListState {
  filter: EmployeeFilter;
  sort: EmployeeSort;
  page: number;
  pageSize: number;
}
