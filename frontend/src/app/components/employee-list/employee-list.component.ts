import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {
  employees = signal<any[]>([]);
  searchQuery = '';
  showForm = signal(false);
  isEditMode = signal(false);

  currentEmployee: any = this.resetEmployeeObject();

  constructor(private employeeService: EmployeeService) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeeService.getAllEmployees(this.searchQuery).subscribe({
      next: (res) => {
        this.employees.set(res.content || []);
      },
      error: (err) => console.error('Failed to load employees:', err)
    });
  }

  onSearchChange() {
    this.loadEmployees();
  }

  resetEmployeeObject() {
    return {
      firstName: '',
      lastName: '',
      employeeCode: '',
      email: '',
      mobileNumber: '',
      whatsappNumber: '',
      joiningDate: new Date().toISOString().substring(0, 10),
      monthlySalary: 0,
      officeLatitude: 12.9716, // Default Bangalore coordinates for mock
      officeLongitude: 77.5946,
      allowedRadiusMeters: 100,
      status: 'ACTIVE'
    };
  }

  openAddForm() {
    this.isEditMode.set(false);
    this.currentEmployee = this.resetEmployeeObject();
    this.showForm.set(true);
  }

  openEditForm(emp: any) {
    this.isEditMode.set(true);
    // Deep clone to avoid immediate grid modification
    this.currentEmployee = { ...emp };
    this.showForm.set(true);
  }

  closeForm() {
    this.showForm.set(false);
  }

  onSave() {
    const action = this.isEditMode() 
      ? this.employeeService.updateEmployee(this.currentEmployee.id, this.currentEmployee)
      : this.employeeService.createEmployee(this.currentEmployee);

    action.subscribe({
      next: () => {
        this.loadEmployees();
        this.closeForm();
      },
      error: (err) => alert(err.error?.message || 'Error occurred while saving employee.')
    });
  }

  onDelete(id: number) {
    if (confirm('Are you sure you want to delete/disable this employee?')) {
      this.employeeService.deleteEmployee(id).subscribe({
        next: () => this.loadEmployees(),
        error: (err) => console.error(err)
      });
    }
  }
}
