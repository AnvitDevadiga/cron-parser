import { CronDate } from '../../src/CronDate';

describe('CronDate last weekday of a non-February month', () => {
  test('uses the correct month length for December', () => {
    expect(new CronDate(new Date('2021-12-31T12:00:00.000Z'), 'UTC').isLastWeekdayOfMonth()).toBe(true);
    expect(new CronDate(new Date('2021-12-25T12:00:00.000Z'), 'UTC').isLastWeekdayOfMonth()).toBe(true);
    expect(new CronDate(new Date('2021-12-24T12:00:00.000Z'), 'UTC').isLastWeekdayOfMonth()).toBe(false);
  });
});
