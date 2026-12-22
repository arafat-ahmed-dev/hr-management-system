import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { EmployeeList } from './features/employee-list/employee-list';
import { LeavesList } from './features/leaves-list/leaves-list';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'employees', component: EmployeeList },
  { path: 'leaves', component: LeavesList }
];
