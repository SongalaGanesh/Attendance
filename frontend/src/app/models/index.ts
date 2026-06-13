export interface Role {
  id?: number;
  name: string;
  description?: string;
}

export interface User {
  id?: number;
  username: string;
  email: string;
  isActive: boolean;
  roles: Role[];
}

export interface Department {
  id?: number;
  name: string;
  code: string;
  isActive: boolean;
}

export interface Designation {
  id?: number;
  title: string;
  department: Department;
}

export interface Employee {
  id?: number;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  whatsappNumber: string;
  department?: Department;
  designation?: Designation;
  user?: User;
  joiningDate: string;
  monthlySalary: number;
  officeLatitude: number;
  officeLongitude: number;
  allowedRadiusMeters: number;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface Attendance {
  id?: number;
  employee: Employee;
  attendanceDate: string;
  checkInTime?: string;
  checkOutTime?: string;
  checkInLat?: number;
  checkInLng?: number;
  checkOutLat?: number;
  checkOutLng?: number;
  distanceMeters?: number;
  totalWorkingHours?: number;
  attendanceStatus: 'PRESENT' | 'INVALID_LOCATION' | 'ABSENT';
}

export interface LeaveRequest {
  id?: number;
  employee: Employee;
  leaveType: 'CASUAL' | 'SICK' | 'EARNED';
  fromDate: string;
  toDate: string;
  totalDays: number;
  reason?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  approvedBy?: User;
  approvedAt?: string;
  createdAt?: string;
}

export interface LeaveHistory {
  id?: number;
  leaveRequest: LeaveRequest;
  action: string;
  actionedBy?: User;
  remarks?: string;
  actionedAt?: string;
}

export interface Payroll {
  id?: number;
  employee: Employee;
  month: number;
  year: number;
  workingDays: number;
  presentDays: number;
  approvedLeaveDays: number;
  absentDays: number;
  grossSalary: number;
  netSalary: number;
  status: 'GENERATED' | 'PROCESSED';
  processedAt?: string;
}
