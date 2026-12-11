import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'rupiah',
  standalone: true,
})
export class RupiahPipe implements PipeTransform {
  transform(value: number | string | null | undefined): string {
    const amount = typeof value === 'string' ? Number(value) : value;
    if (amount === null || amount === undefined || Number.isNaN(amount)) {
      return 'Rp. 0,00';
    }

    const isNegative = amount < 0;
    const [integerPart, decimalPart] = Math.abs(amount).toFixed(2).split('.');
    const groupedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    return `${isNegative ? '-' : ''}Rp. ${groupedInteger},${decimalPart}`;
  }
}
