import { CronDate, DateMathOp, TimeUnit } from '../../src/CronDate';

describe('CronDate adding an hour across a spring-forward gap', () => {
  test('records the skipped hour when hours are not all scheduled', () => {
    const date = new CronDate(new Date('2025-03-09T06:00:00.000Z'), 'America/New_York');
    expect(date.getHours()).toBe(1);
    date.applyDateOperation(DateMathOp.Add, TimeUnit.Hour, 5);
    expect(date.getHours()).toBe(3);
    expect(date.dstStart).toBe(2);
    expect(date.dstStartLandingHour).toBe(3);
  });

  test('records no DST start when every hour is scheduled', () => {
    const date = new CronDate(new Date('2025-03-09T06:00:00.000Z'), 'America/New_York');
    expect(date.getHours()).toBe(1);
    date.applyDateOperation(DateMathOp.Add, TimeUnit.Hour, 24);
    expect(date.getHours()).toBe(3);
    expect(date.dstStart).toBeNull();
    expect(date.dstStartLandingHour).toBeNull();
  });
});
