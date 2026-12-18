import { CronDate } from '../../src/CronDate';

describe('CronDate last weekday of February in a non-leap year', () => {
  test('treats February 22, 2021 as within the last 7 days of the month', () => {
    const date = new CronDate(new Date('2021-02-22T12:00:00.000Z'), 'UTC');
    expect(date.getDate()).toBe(22);
    expect(date.isLastWeekdayOfMonth()).toBeTruthy();
    expect(new CronDate(new Date('2021-02-15T12:00:00.000Z'), 'UTC').isLastWeekdayOfMonth()).toBeFalsy();
  });
});
