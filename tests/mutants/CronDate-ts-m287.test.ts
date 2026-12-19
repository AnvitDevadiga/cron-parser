import { CronDate, DateMathOp, TimeUnit } from '../../src/CronDate';

describe('CronDate stepping forward by a day over a DST change that skips midnight', () => {
  test('records no DST start when every hour is scheduled', () => {
    const date = new CronDate(new Date('2018-11-03T12:00:00.000-03:00'), 'America/Sao_Paulo');
    date.applyDateOperation(DateMathOp.Add, TimeUnit.Day, 24);
    expect(date.getDate()).toBe(4);
    expect(date.getHours()).toBe(1);
    expect(date.dstStart).toBeNull();
    expect(date.dstStartLandingHour).toBeNull();
  });

  test('records the DST start when not every hour is scheduled', () => {
    const date = new CronDate(new Date('2018-11-03T12:00:00.000-03:00'), 'America/Sao_Paulo');
    date.applyDateOperation(DateMathOp.Add, TimeUnit.Day, 12);
    expect(date.getHours()).toBe(1);
    expect(date.dstStart).toBe(0);
    expect(date.dstStartLandingHour).toBe(1);
  });
});
