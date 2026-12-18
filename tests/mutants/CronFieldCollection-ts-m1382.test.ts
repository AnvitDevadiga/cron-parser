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
  test('does not render a step-1 range that starts at the minimum but stops before the maximum as a wildcard', () => {
    // Minutes 0-30 form a step-1 range that starts at the minute minimum (0) but ends at 30, not at the maximum (59),
    // so it must be listed as 0-30 rather than '*'.
    const minutes = Array.from({ length: 31 }, (_, i) => <SixtyRange>i);
    const cronFields = new CronFieldCollection({
      second: new CronSecond([0]),
      minute: new CronMinute(minutes),
      hour: new CronHour(<HourRange[]>[9]),
      dayOfMonth: new CronDayOfMonth(<DayOfMonthRange[]>[15]),
      month: new CronMonth(<MonthRange[]>[1]),
      dayOfWeek: new CronDayOfWeek(<DayOfWeekRange[]>[1]),
    });

    expect(cronFields.stringify()).toEqual('0-30 9 15 1 1');
  });
});
