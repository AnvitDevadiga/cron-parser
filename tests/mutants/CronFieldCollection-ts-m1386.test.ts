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
  test('renders a full step-1 minute range as a wildcard when the minute field is not flagged as a wildcard', () => {
    // Minutes 0-59 form a step-1 range from the minute minimum to its maximum, so the minute field must render as '*'.
    // The field is explicitly not a wildcard, so only the day-field check could reject it; a minute field must still be stringified.
    const minutes = Array.from({ length: 60 }, (_, i) => <SixtyRange>i);
    const cronFields = new CronFieldCollection({
      second: new CronSecond([0]),
      minute: new CronMinute(minutes, { rawValue: '0-59', wildcard: false }),
      hour: new CronHour(<HourRange[]>[9]),
      dayOfMonth: new CronDayOfMonth(<DayOfMonthRange[]>[15]),
      month: new CronMonth(<MonthRange[]>[1]),
      dayOfWeek: new CronDayOfWeek(<DayOfWeekRange[]>[1]),
    });

    expect(cronFields.stringify()).toEqual('* 9 15 1 1');
  });
});
