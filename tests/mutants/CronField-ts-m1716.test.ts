import { CronDayOfMonth } from '../../src/fields/CronDayOfMonth';
import { CronMinute } from '../../src/fields/CronMinute';

describe('CronField hasLastChar', () => {
  it('is false for a field whose raw value and values contain no L', () => {
    const minute = new CronMinute([5]);
    expect(minute.hasLastChar).toBe(false);
  });

  it('is true when the values list contains the L character', () => {
    const dayOfMonth = new CronDayOfMonth(['L'] as never, { rawValue: '' });
    expect(dayOfMonth.hasLastChar).toBe(true);
  });
});
