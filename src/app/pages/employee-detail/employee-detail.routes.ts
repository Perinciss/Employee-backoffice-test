import { Routes } from '@angular/router';
import { EmployeeDetailPage } from './employee-detail.page';

export const EMPLOYEE_DETAIL_ROUTES: Routes = [
  {
    path: '',
    component: EmployeeDetailPage,
    title: 'Employee Detail — PeopleDesk',
  },
];
