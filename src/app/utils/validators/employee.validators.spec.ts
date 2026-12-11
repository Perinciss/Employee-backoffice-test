import { FormControl } from '@angular/forms';
import {
  maxDateTimeNowValidator,
  numericValueValidator,
} from './employee.validators';

describe('employee.validators', () => {
  it('rejects future dates in maxDateTimeNowValidator', () => {
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    const control = new FormControl(tomorrow, [maxDateTimeNowValidator()]);
    expect(control.errors?.['futureDate']).toBeTrue();
  });

  it('accepts past dates in maxDateTimeNowValidator', () => {
    const control = new FormControl('1995-05-14T08:30', [maxDateTimeNowValidator()]);
    expect(control.errors).toBeNull();
  });

  it('rejects non-numeric values in numericValueValidator', () => {
    const control = new FormControl('12abc', [numericValueValidator()]);
    expect(control.errors?.['notNumeric']).toBeTrue();
  });

  it('accepts positive numeric values in numericValueValidator', () => {
    const control = new FormControl('15000000', [numericValueValidator()]);
    expect(control.errors).toBeNull();
  });
});
