import { AbstractControl } from '@angular/forms';

export function getControlErrorMessage(
  control: AbstractControl | null,
  fieldLabel: string
): string | null {
  if (!control || !control.errors || !(control.touched || control.dirty)) {
    return null;
  }

  if (control.errors['required']) {
    return `${fieldLabel} is required.`;
  }

  if (control.errors['email']) {
    return 'Please enter a valid email address.';
  }

  if (control.errors['futureDate']) {
    return `${fieldLabel} cannot be later than today.`;
  }

  if (control.errors['notNumeric']) {
    return `${fieldLabel} must be a valid number.`;
  }

  if (control.errors['min']) {
    return `${fieldLabel} must be greater than 0.`;
  }

  if (control.errors['duplicateUsername']) {
    return 'This username is already taken.';
  }

  if (control.errors['pattern']) {
    return `${fieldLabel} contains invalid characters.`;
  }

  return `${fieldLabel} is invalid.`;
}
