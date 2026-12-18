import { CronDate, DateMathOp, TimeUnit } from '../../src/CronDate';

describe('CronDate adding hours across a DST change', () => {
  test('records the skipped hour when adding an hour crosses the spring-forward gap', () => {
    const date = new CronDate(new Date('2025-03-30T00:30:00.000Z'), 'Europe/Berlin');
    expect(date.getHours()).toBe(1);
    date.applyDateOperation(DateMathOp.Add, TimeUnit.Hour);
    expect(date.getHours()).toBe(3);
    expect(date.dstStart).toBe(2);
    expect(date.dstStartLandingHour).toBe(3);
  });

  test('records no DST start when adding an hour moves back over a fall-back', () => {
    const date = new CronDate(new Date('2025-10-26T00:30:00.000Z'), 'Antarctica/Troll');
    expect(date.getHours()).toBe(2);
    date.applyDateOperation(DateMathOp.Add, TimeUnit.Hour);
    expect(date.getHours()).toBe(1);
    expect(date.dstStart).toBeNull();
    expect(date.dstStartLandingHour).toBeNull();
  });
});
