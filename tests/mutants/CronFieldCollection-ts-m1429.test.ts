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

describe('CronFieldCollection.stringify range step guard', () => {
  test('throws the range step error when a repeated value range has a zero step', () => {
    // Values [5, 5, 5] compact to a range with count 3 and step 0, which must hit the range step guard.
    const cronFields = new CronFieldCollection({
      second: new CronSecond([0]),
      minute: <any>{ wildcard: false, values: [5, 5, 5] },
      hour: new CronHour(<HourRange[]>[9]),
      dayOfMonth: new CronDayOfMonth(<DayOfMonthRange[]>[1], { rawValue: '*', wildcard: true }),
      month: new CronMonth(<MonthRange[]>[2]),
      dayOfWeek: new CronDayOfWeek(<DayOfWeekRange[]>[1]),
    });
    expect(() => cronFields.stringify()).toThrow('Unexpected range step');
  });
});
