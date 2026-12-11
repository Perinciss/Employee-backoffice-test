import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EMPLOYEE_STATUSES } from '../../data/groups.seed';
import { Employee, EmployeeStatus } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { ToastService } from '../../services/toast.service';
import { SearchableSelectComponent } from '../../shared/components/searchable-select/searchable-select.component';
import { RupiahPipe } from '../../shared/pipes/rupiah.pipe';
import { getControlErrorMessage } from '../../utils/errors/form-error.util';
import {
  getFullName,
  toEmployeeModel,
  toLocalDateTimeInputMax,
} from '../../utils/transformers/employee.transformer';
import {
  maxDateTimeNowValidator,
  numericValueValidator,
  uniqueUsernameValidator,
} from '../../utils/validators/employee.validators';

@Component({
  selector: 'app-employee-edit-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, SearchableSelectComponent, RupiahPipe],
  templateUrl: './employee-edit.page.html',
  styleUrl: './employee-edit.page.scss',
})
export class EmployeeEditPage implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly employeeService = inject(EmployeeService);
  private readonly toast = inject(ToastService);

  readonly groups = this.employeeService.groups;
  readonly statuses = EMPLOYEE_STATUSES;
  readonly maxBirthDate = toLocalDateTimeInputMax();
  readonly employee = signal<Employee | undefined>(undefined);

  readonly form = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9._-]+$/)]],
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    birthDate: ['', [Validators.required, maxDateTimeNowValidator()]],
    basicSalary: ['', [Validators.required, numericValueValidator()]],
    status: ['Active' as EmployeeStatus, [Validators.required]],
    group: ['', [Validators.required]],
    description: ['', [Validators.required]],
  });

  ngOnInit(): void {
    const username = this.route.snapshot.paramMap.get('username') ?? '';
    const found = username ? this.employeeService.getByUsername(username) : undefined;
    this.employee.set(found);

    if (!found) {
      return;
    }

    this.form.controls.username.addValidators(
      uniqueUsernameValidator((value) =>
        this.employeeService.isUsernameTaken(value, found.username)
      )
    );

    this.form.setValue({
      username: found.username,
      firstName: found.firstName,
      lastName: found.lastName,
      email: found.email,
      birthDate: found.birthDate.slice(0, 16),
      basicSalary: String(found.basicSalary),
      status: found.status,
      group: found.group,
      description: found.description,
    });
  }

  getError(controlName: keyof typeof this.form.controls, label: string): string | null {
    return getControlErrorMessage(this.form.get(controlName), label);
  }

  hasValidSalaryPreview(): boolean {
    const control = this.form.controls.basicSalary;
    return Boolean(control.value && control.valid);
  }

  onSave(): void {
    const current = this.employee();
    if (!current) {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const updated = toEmployeeModel(this.form.getRawValue());
    this.employeeService.updateEmployee(current.username, updated);
    this.toast.show(
      'edit',
      'Employee Updated',
      `Saved temporary changes for ${getFullName(updated)} (@${updated.username}).`
    );
    this.router.navigate(['/employees']);
  }

  onCancel(): void {
    this.router.navigate(['/employees']);
  }
}
