import { CronDate, DateMathOp, TimeUnit } from '../../src/CronDate';

describe('CronDate stepping forward by a day onto midnight', () => {
  test('records no DST start when the day step lands on 00:00', () => {
    const date = new CronDate(new Date('2021-12-30T00:58:58.000-00:00'), 'UTC');
    date.applyDateOperation(DateMathOp.Add, TimeUnit.Day);
    expect(date.getHours()).toBe(0);
    expect(date.dstStart).toBeNull();
    expect(date.dstStartLandingHour).toBeNull();
  });
});
