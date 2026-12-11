import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './utils/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'employees',
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadChildren: () =>
      import('./pages/login/login.routes').then((m) => m.LOGIN_ROUTES),
  },
  {
    path: 'employees',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./pages/employee-list/employee-list.routes').then(
        (m) => m.EMPLOYEE_LIST_ROUTES
      ),
  },
  {
    path: 'employees/add',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./pages/employee-add/employee-add.routes').then(
        (m) => m.EMPLOYEE_ADD_ROUTES
      ),
  },
  {
    path: 'employees/:username/edit',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./pages/employee-edit/employee-edit.routes').then(
        (m) => m.EMPLOYEE_EDIT_ROUTES
      ),
  },
  {
    path: 'employees/:username',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./pages/employee-detail/employee-detail.routes').then(
        (m) => m.EMPLOYEE_DETAIL_ROUTES
      ),
  },
  {
    path: 'attendance',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./pages/attendance/attendance.routes').then(
        (m) => m.ATTENDANCE_ROUTES
      ),
  },
  {
    path: 'leave-requests',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./pages/leave-requests/leave-requests.routes').then(
        (m) => m.LEAVE_REQUESTS_ROUTES
      ),
  },
  {
    path: '**',
    redirectTo: 'employees',
  },
];
