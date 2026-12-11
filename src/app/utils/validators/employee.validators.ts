import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function maxDateTimeNowValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (!value) {
      return null;
    }

    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      return { invalidDate: true };
    }

    return parsed.getTime() > Date.now() ? { futureDate: true } : null;
  };
}

export function numericValueValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const raw = control.value;
    if (raw === null || raw === undefined || raw === '') {
      return null;
    }

    const str = String(raw).trim();
    if (!/^\d+(\.\d{1,2})?$/.test(str)) {
      return { notNumeric: true };
    }

    return Number(str) <= 0 ? { min: true } : null;
  };
}

export function uniqueUsernameValidator(isTaken: (username: string) => boolean): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').trim().toLowerCase();
    if (!value) {
      return null;
    }

    return isTaken(value) ? { duplicateUsername: true } : null;
  };
}
