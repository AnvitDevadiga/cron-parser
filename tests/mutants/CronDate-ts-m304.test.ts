import { CronDate, DateMathOp, TimeUnit } from '../../src/CronDate';

describe('CronDate adding an hour over a fall-back that lowers the offset', () => {
  test('records no DST start when adding an hour moves back over a fall-back', () => {
    const date = new CronDate(new Date('2025-10-26T00:30:00.000Z'), 'Antarctica/Troll');
    expect(date.getHours()).toBe(2);
    date.applyDateOperation(DateMathOp.Add, TimeUnit.Hour);
    expect(date.getHours()).toBe(1);
    expect(date.dstStart).toBeNull();
    expect(date.dstStartLandingHour).toBeNull();
  });
});
