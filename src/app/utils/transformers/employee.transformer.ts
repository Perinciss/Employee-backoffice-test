import { Employee, EmployeeStatus } from '../../models/employee.model';

export interface EmployeeFormPayload {
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: string;
  basicSalary: string | number;
  status: EmployeeStatus;
  group: string;
  description: string;
}

export function toEmployeeModel(payload: EmployeeFormPayload): Employee {
  return {
    username: payload.username.trim().toLowerCase(),
    firstName: payload.firstName.trim(),
    lastName: payload.lastName.trim(),
    email: payload.email.trim().toLowerCase(),
    birthDate: payload.birthDate,
    basicSalary: Number(payload.basicSalary),
    status: payload.status,
    group: payload.group.trim(),
    description: payload.description.trim(),
  };
}

export function getFullName(employee: Pick<Employee, 'firstName' | 'lastName'>): string {
  return `${employee.firstName} ${employee.lastName}`.trim();
}

export function getInitials(employee: Pick<Employee, 'firstName' | 'lastName'>): string {
  const first = employee.firstName?.charAt(0) ?? '';
  const last = employee.lastName?.charAt(0) ?? '';
  return `${first}${last}`.toUpperCase();
}

export function getStatusModifier(status: EmployeeStatus): string {
  switch (status) {
    case 'Active':
      return 'status-badge--active';
    case 'Probation':
      return 'status-badge--probation';
    case 'On Leave':
      return 'status-badge--on-leave';
    case 'Inactive':
      return 'status-badge--inactive';
  }
}

export function formatDateTimeDisplay(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(parsed);
}

export function toLocalDateTimeInputMax(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}
