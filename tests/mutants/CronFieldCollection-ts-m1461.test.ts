import { CronFieldCollection } from '../../src/CronFieldCollection';
import {
  CronSecond,
  CronHour,
  CronDayOfMonth,
  CronMonth,
  CronDayOfWeek,
  DayOfWeekRange,
  MonthRange,
  DayOfMonthRange,
  HourRange,
} from '../../src/fields';

describe('CronFieldCollection.stringify range start guard', () => {
  test('throws the range start error when a stepped range has a non-numeric start', () => {
    // Values ['1', '3', '5', '7', '9'] are strings, so the compacted range has a non-number start,
    // a step of 2 and a count of 5. 2 * 5 > 9 then reaches the range start guard.
    const cronFields = new CronFieldCollection({
      second: new CronSecond([0]),
      minute: <any>{ wildcard: false, values: ['1', '3', '5', '7', '9'] },
      hour: new CronHour(<HourRange[]>[9]),
      dayOfMonth: new CronDayOfMonth(<DayOfMonthRange[]>[1], { rawValue: '*', wildcard: true }),
      month: new CronMonth(<MonthRange[]>[2]),
      dayOfWeek: new CronDayOfWeek(<DayOfWeekRange[]>[1]),
    });
    expect(() => cronFields.stringify()).toThrow('Unexpected range start');
  });
});
