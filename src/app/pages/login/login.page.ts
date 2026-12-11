import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../services/auth.service';
import { getControlErrorMessage } from '../../utils/errors/form-error.util';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss',
})
export class LoginPage {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly appName = environment.appName;
  readonly authError = signal<string | null>(null);
  readonly showPassword = signal(false);

  readonly form = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  getError(controlName: 'username' | 'password', label: string): string | null {
    return getControlErrorMessage(this.form.get(controlName), label);
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((visible) => !visible);
  }

  fillDemoCredentials(): void {
    this.form.setValue({
      username: 'admin',
      password: 'password123',
    });
    this.authError.set(null);
  }

  onSubmit(): void {
    this.authError.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const result = this.auth.login(this.form.getRawValue());
    if (!result.ok) {
      this.authError.set(result.error ?? 'Unable to sign in.');
      return;
    }

    this.router.navigate(['/employees']);
  }
}
