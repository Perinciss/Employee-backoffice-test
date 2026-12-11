import { Routes } from '@angular/router';
import { EmployeeAddPage } from './employee-add.page';

export const EMPLOYEE_ADD_ROUTES: Routes = [
  {
    path: '',
    component: EmployeeAddPage,
    title: 'Add Employee — PeopleDesk',
  },
];
