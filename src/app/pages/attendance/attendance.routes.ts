import { Routes } from '@angular/router';
import { AttendancePage } from './attendance.page';

export const ATTENDANCE_ROUTES: Routes = [
  {
    path: '',
    component: AttendancePage,
    title: 'Monthly Attendance — PeopleDesk',
  },
];
