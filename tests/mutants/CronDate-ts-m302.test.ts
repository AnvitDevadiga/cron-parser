import { CronDate, DateMathOp, TimeUnit } from '../../src/CronDate';

describe('CronDate subtracting time across a UTC offset change', () => {
  test('records no DST start when subtracting a second moves the offset forward', () => {
    // Pago Pago repeated 1892-07-04 when its offset moved from +12:37 to -11:22
    const date = new CronDate(new Date('1892-07-04T11:22:48.000Z'), 'Pacific/Pago_Pago');
    expect(date.getHours()).toBe(0);
    const previousOffset = date.getUTCOffset();
    date.applyDateOperation(DateMathOp.Subtract, TimeUnit.Second);
    expect(date.getHours()).toBe(23);
    expect(date.getUTCOffset()).toBeGreaterThan(previousOffset);
    expect(date.dstStart).toBeNull();
    expect(date.dstStartLandingHour).toBeNull();
  });
});
