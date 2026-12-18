import { CronDate } from '../../src/CronDate';

describe('CronDate leap year handling for years divisible by 400', () => {
  test('treats February 29 as the last day of 2000, which is a leap year', () => {
    const date = new CronDate(new Date('2000-02-29T12:00:00.000Z'), 'UTC');
    expect(date.getDate()).toBe(29);
    expect(date.isLastDayOfMonth()).toBeTruthy();
    expect(new CronDate(new Date('2000-02-28T12:00:00.000Z'), 'UTC').isLastDayOfMonth()).toBeFalsy();
  });
});
