import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EMPLOYEE_STATUSES } from '../../data/groups.seed';
import { EmployeeStatus } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { ToastService } from '../../services/toast.service';
import { SearchableSelectComponent } from '../../shared/components/searchable-select/searchable-select.component';
import { RupiahPipe } from '../../shared/pipes/rupiah.pipe';
import { getControlErrorMessage } from '../../utils/errors/form-error.util';
import {
  toEmployeeModel,
  toLocalDateTimeInputMax,
} from '../../utils/transformers/employee.transformer';
import {
  maxDateTimeNowValidator,
  numericValueValidator,
  uniqueUsernameValidator,
} from '../../utils/validators/employee.validators';

@Component({
  selector: 'app-employee-add-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, SearchableSelectComponent, RupiahPipe],
  templateUrl: './employee-add.page.html',
  styleUrl: './employee-add.page.scss',
})
export class EmployeeAddPage {
  private readonly fb = inject(FormBuilder);
  private readonly employeeService = inject(EmployeeService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly groups = this.employeeService.groups;
  readonly statuses = EMPLOYEE_STATUSES;
  readonly maxBirthDate = toLocalDateTimeInputMax();

  readonly form = this.fb.nonNullable.group({
    username: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[a-zA-Z0-9._-]+$/),
        uniqueUsernameValidator((value) => this.employeeService.isUsernameTaken(value)),
      ],
    ],
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    birthDate: ['', [Validators.required, maxDateTimeNowValidator()]],
    basicSalary: ['', [Validators.required, numericValueValidator()]],
    status: ['' as '' | EmployeeStatus, [Validators.required]],
    group: ['', [Validators.required]],
    description: ['', [Validators.required]],
  });

  getError(controlName: keyof typeof this.form.controls, label: string): string | null {
    return getControlErrorMessage(this.form.get(controlName), label);
  }

  hasValidSalaryPreview(): boolean {
    const control = this.form.controls.basicSalary;
    return Boolean(control.value && control.valid);
  }

  onSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const employee = toEmployeeModel({
      ...raw,
      status: raw.status as EmployeeStatus,
    });

    this.employeeService.addEmployee(employee);
    this.toast.show(
      'success',
      'Employee Added',
      `${employee.firstName} ${employee.lastName} has been added to the directory.`
    );
    this.router.navigate(['/employees']);
  }

  onCancel(): void {
    this.router.navigate(['/employees']);
  }
}
