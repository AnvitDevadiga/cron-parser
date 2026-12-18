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

describe('CronFieldCollection.stringify range end guard', () => {
  test('throws the range end error when a descending stepped range ends at zero', () => {
    // Values [4, 2, 0] compact to a range with end 0 and step -2, which must hit the range end guard.
    const cronFields = new CronFieldCollection({
      second: new CronSecond([0]),
      minute: <any>{ wildcard: false, values: [4, 2, 0] },
      hour: new CronHour(<HourRange[]>[9]),
      dayOfMonth: new CronDayOfMonth(<DayOfMonthRange[]>[1], { rawValue: '*', wildcard: true }),
      month: new CronMonth(<MonthRange[]>[2]),
      dayOfWeek: new CronDayOfWeek(<DayOfWeekRange[]>[1]),
    });
    expect(() => cronFields.stringify()).toThrow('Unexpected range end');
  });
});
