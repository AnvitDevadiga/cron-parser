import { CronFieldCollection } from '../../src/CronFieldCollection';
import {
  CronSecond,
  CronMinute,
  CronHour,
  CronDayOfMonth,
  CronMonth,
  CronDayOfWeek,
  DayOfWeekRange,
  MonthRange,
  DayOfMonthRange,
  HourRange,
  SixtyRange,
} from '../../src/fields';

describe('CronFieldCollection.stringify day-of-month max for a single month', () => {
  test('renders a full day range as a wildcard when the single month is February', () => {
    // February's maximum day in the month table is 29, so days 1-29 form a full step-1 range and must render as '*'.
    // If the month lookup used the wrong index (month + 1), the maximum would be 30 and days 1-29 would render as '1-29'.
    const daysOfMonth = Array.from({ length: 29 }, (_, i) => <DayOfMonthRange>(i + 1));
    const cronFields = new CronFieldCollection({
      second: new CronSecond([0]),
      minute: new CronMinute([0]),
      hour: new CronHour(<HourRange[]>[9]),
      dayOfMonth: new CronDayOfMonth(daysOfMonth, { rawValue: '*', wildcard: true }),
      month: new CronMonth(<MonthRange[]>[2]),
      dayOfWeek: new CronDayOfWeek(<DayOfWeekRange[]>[1]),
    });

    expect(cronFields.stringify()).toEqual('0 9 * 2 1');
  });
});
