import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PayrollService } from '../../services/payroll.service';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-payroll',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payroll.component.html',
  styleUrls: ['./payroll.component.css']
})
export class PayrollComponent implements OnInit {
  payrollList = signal<any[]>([]);
  employees = signal<any[]>([]);
  loading = signal(false);

  payrollInput = {
    employeeId: '',
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    workingDays: 22
  };

  months = [
    { val: 1, name: 'January' },
    { val: 2, name: 'February' },
    { val: 3, name: 'March' },
    { val: 4, name: 'April' },
    { val: 5, name: 'May' },
    { val: 6, name: 'June' },
    { val: 7, name: 'July' },
    { val: 8, name: 'August' },
    { val: 9, name: 'September' },
    { val: 10, name: 'October' },
    { val: 11, name: 'November' },
    { val: 12, name: 'December' }
  ];

  constructor(
    private payrollService: PayrollService,
    private employeeService: EmployeeService
  ) {}

  ngOnInit() {
    this.loadPayrollRecords();
    this.loadEmployees();
  }

  loadPayrollRecords() {
    this.payrollService.getPayrollList().subscribe({
      next: (res) => {
        this.payrollList.set(res.content || []);
      },
      error: (err) => console.error('Failed to load payroll list:', err)
    });
  }

  loadEmployees() {
    // Fetch a large page size to populate select drop-downs
    this.employeeService.getAllEmployees(undefined, 0, 100).subscribe({
      next: (res) => {
        this.employees.set(res.content || []);
      },
      error: (err) => console.error('Failed to load employees for payroll:', err)
    });
  }

  getMonthName(m: number) {
    const found = this.months.find(x => x.val === m);
    return found ? found.name : '';
  }

  onProcess() {
    if (!this.payrollInput.employeeId) {
      alert('Please select an employee.');
      return;
    }

    this.loading.set(true);
    this.payrollService.processPayroll(
      Number(this.payrollInput.employeeId),
      Number(this.payrollInput.month),
      Number(this.payrollInput.year),
      Number(this.payrollInput.workingDays)
    ).subscribe({
      next: () => {
        this.loading.set(false);
        this.loadPayrollRecords();
        alert('Payroll processed successfully!');
      },
      error: (err) => {
        this.loading.set(false);
        alert(err.error?.message || 'Error occurred while processing payroll.');
      }
    });
  }
}
