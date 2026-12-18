import { CronDate, DateMathOp, TimeUnit } from '../../src/CronDate';

describe('CronDate adding a minute that crosses a half-hour spring-forward', () => {
  test('records no DST start when a sub-hour shift moves the wall clock by one hour', () => {
    const date = new CronDate(new Date('2025-10-04T15:29:00.000Z'), 'Australia/Lord_Howe');
    expect(date.getHours()).toBe(1);
    expect(date.getMinutes()).toBe(59);
    date.applyDateOperation(DateMathOp.Add, TimeUnit.Minute);
    expect(date.getHours()).toBe(2);
    expect(date.getMinutes()).toBe(30);
    expect(date.dstStart).toBeNull();
    expect(date.dstStartLandingHour).toBeNull();
  });
});
