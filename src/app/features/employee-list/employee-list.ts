import { CommonModule } from '@angular/common';
import { Component, inject, signal, OnInit } from '@angular/core';
import { Employee } from '../../services/employee';
import { User } from '../../models/employee';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList implements OnInit {
  private empService = inject(Employee);
  private formBuilder = inject(FormBuilder);

  employees = signal<User[]>([]);
  editingUpdateID = signal<number | null>(null);

  // ==========================================
  // SIGNAL-BASED FORM (COMMENTED OUT)
  // ==========================================

  // name = signal<string>('');
  // email = signal<string>('');
  // role = signal<string>('');
  // department = signal<string>('');

  // ==========================================
  // REACTIVE FORM (ACTIVE)
  // ==========================================

  employeeForm = this.formBuilder.nonNullable.group({
    name: '',
    email: '',
    role: '',
    department: '',
  });

  ngOnInit() {
    this.loadEmployess();
  }

  loadEmployess() {
    this.empService.getEmployees().subscribe((data) => {
      this.employees.set(data);
    });
  }

  // ==========================================
  // EDIT EMPLOYEE
  // ==========================================

  editEmployee(user: User) {
    this.editingUpdateID.set(user.id!);

    // SIGNAL APPROACH
    // this.name.set(user.name);
    // this.email.set(user.email);
    // this.role.set(user.role);
    // this.department.set(user.department);

    // REACTIVE FORM APPROACH
    this.employeeForm.patchValue({
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
    });
  }

  // ==========================================
  // RESET FORM
  // ==========================================

  resetForm() {
    this.editingUpdateID.set(null);

    // SIGNAL APPROACH
    // this.name.set('');
    // this.email.set('');
    // this.role.set('');
    // this.department.set('');

    // REACTIVE FORM APPROACH
    this.employeeForm.reset();

    this.loadEmployess();
  }

  // ==========================================
  // SIGNAL-BASED SUBMIT (COMMENTED OUT)
  // ==========================================

  /*
  submitForm() {
    const payload: User = {
      name: this.name(),
      email: this.email(),
      role: this.role(),
      department: this.department(),
    };

    if (this.editingUpdateID() !== null) {
      this.empService
        .editEmployee(this.editingUpdateID()!, payload)
        .subscribe(() => {
          this.resetForm();
        });
    } else {
      this.empService.addEmployes(payload).subscribe(() => {
        this.resetForm();
      });
    }
  }
  */

  // ==========================================
  // REACTIVE FORM SUBMIT (ACTIVE)
  // ==========================================

  saveEmployee() {
    const payload = this.employeeForm.getRawValue();

    if (this.editingUpdateID() !== null) {
      this.empService.editEmployee(this.editingUpdateID()!, payload).subscribe(() => {
        this.resetForm();
      });
    } else {
      this.empService.addEmployes(payload).subscribe(() => {
        this.resetForm();
      });
    }
  }

  // ==========================================
  // DELETE EMPLOYEE
  // ==========================================

  deleteEmp(user: User) {
    this.empService.deleteEmployee(user.id!).subscribe(() => {
      this.employees.update((list) => list.filter((u) => u.id !== user.id));
    });
  }
}
