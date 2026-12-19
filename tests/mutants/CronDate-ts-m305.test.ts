import { CronDate, DateMathOp, TimeUnit } from '../../src/CronDate';

describe('CronDate adding a year into a two-hour spring-forward gap', () => {
  test('records no DST start when the offset is unchanged although the wall clock jumps two hours', () => {
    // Antarctica/Troll is already on UTC+2 here; next year the same wall time falls in the 01:00-03:00 gap
    const date = new CronDate(new Date('2029-03-30T23:30:00.000Z'), 'Antarctica/Troll');
    expect(date.getFullYear()).toBe(2029);
    expect(date.getHours()).toBe(1);
    expect(date.getMinutes()).toBe(30);
    expect(date.getUTCOffset()).toBe(120);
    date.applyDateOperation(DateMathOp.Add, TimeUnit.Year);
    expect(date.getFullYear()).toBe(2030);
    expect(date.getHours()).toBe(3);
    expect(date.getUTCOffset()).toBe(120);
    expect(date.dstStart).toBeNull();
    expect(date.dstStartLandingHour).toBeNull();
  });
});
