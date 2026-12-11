import { Routes } from '@angular/router';
import { EmployeeEditPage } from './employee-edit.page';

export const EMPLOYEE_EDIT_ROUTES: Routes = [
  {
    path: '',
    component: EmployeeEditPage,
    title: 'Edit Employee — PeopleDesk',
  },
];
