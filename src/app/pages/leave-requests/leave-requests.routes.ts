import { Routes } from '@angular/router';
import { LeaveRequestsPage } from './leave-requests.page';

export const LEAVE_REQUESTS_ROUTES: Routes = [
  {
    path: '',
    component: LeaveRequestsPage,
    title: 'Leave Requests — PeopleDesk',
  },
];
