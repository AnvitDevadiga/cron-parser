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

describe('CronFieldCollection.stringify single range handling', () => {
  test('does not render a range that reaches the maximum but starts above the field minimum as a wildcard', () => {
    // Minutes 5-59 form a step-1 range that reaches the maximum (59) but starts at 5, not at the minute minimum (0),
    // so it must be listed as 5-59 rather than '*'.
    const minutes = Array.from({ length: 55 }, (_, i) => <SixtyRange>(i + 5));
    const cronFields = new CronFieldCollection({
      second: new CronSecond([0]),
      minute: new CronMinute(minutes),
      hour: new CronHour(<HourRange[]>[9]),
      dayOfMonth: new CronDayOfMonth(<DayOfMonthRange[]>[15]),
      month: new CronMonth(<MonthRange[]>[1]),
      dayOfWeek: new CronDayOfWeek(<DayOfWeekRange[]>[1]),
    });

    expect(cronFields.stringify()).toEqual('5-59 9 15 1 1');
  });
});
