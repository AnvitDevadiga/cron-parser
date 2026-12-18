import { CronDate } from '../../src/CronDate';

describe('CronDate leap year handling for century years', () => {
  test('treats February 28 as the last day of 1900, which is not a leap year', () => {
    const date = new CronDate(new Date('1900-02-28T12:00:00.000Z'), 'UTC');
    expect(date.getDate()).toBe(28);
    expect(date.isLastDayOfMonth()).toBeTruthy();
  });
});
