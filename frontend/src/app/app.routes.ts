import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardLayoutComponent } from './components/dashboard-layout/dashboard-layout.component';
import { DashboardSummaryComponent } from './components/dashboard-summary/dashboard-summary.component';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
import { AttendanceListComponent } from './components/attendance-list/attendance-list.component';
import { LeaveApprovalComponent } from './components/leave-approval/leave-approval.component';
import { PayrollComponent } from './components/payroll/payroll.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'summary', pathMatch: 'full' },
      { path: 'summary', component: DashboardSummaryComponent },
      { path: 'employees', component: EmployeeListComponent },
      { path: 'attendance', component: AttendanceListComponent },
      { path: 'leaves', component: LeaveApprovalComponent },
      { path: 'payroll', component: PayrollComponent }
    ]
  },
  { path: '', redirectTo: '/dashboard/summary', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard/summary' }
];
