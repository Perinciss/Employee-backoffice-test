import { RupiahPipe } from './rupiah.pipe';

describe('RupiahPipe', () => {
  const pipe = new RupiahPipe();

  it('formats whole numbers into Rp. xx.xxx,xx', () => {
    expect(pipe.transform(12500000)).toBe('Rp. 12.500.000,00');
  });

  it('formats decimal values with comma separator', () => {
    expect(pipe.transform(95000.5)).toBe('Rp. 95.000,50');
  });

  it('handles nullish input safely', () => {
    expect(pipe.transform(null)).toBe('Rp. 0,00');
  });
});
