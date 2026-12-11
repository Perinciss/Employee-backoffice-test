import { Routes } from '@angular/router';
import { EmployeeListPage } from './employee-list.page';

export const EMPLOYEE_LIST_ROUTES: Routes = [
  {
    path: '',
    component: EmployeeListPage,
    title: 'Employees — PeopleDesk',
  },
];
