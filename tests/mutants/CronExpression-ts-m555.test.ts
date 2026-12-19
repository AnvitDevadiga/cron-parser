import { CronExpression } from '../../src/CronExpression';
import { CronFieldCollection } from '../../src/CronFieldCollection';
import { CronDayOfMonth, CronDayOfWeek, CronHour, CronMinute, CronMonth, CronSecond } from '../../src/fields';

describe('CronExpression day matching when both day fields are wildcards', () => {
  test('rejects a day the wildcard day of month values do not cover', () => {
    // The day of month field is flagged as wildcard but only lists day 1; day of week is a wildcard too.
    const fields = new CronFieldCollection({
      second: new CronSecond([0]),
      minute: new CronMinute([0]),
      hour: new CronHour([0]),
      dayOfMonth: new CronDayOfMonth([1], { rawValue: '*', wildcard: true }),
      month: new CronMonth([1]),
      dayOfWeek: new CronDayOfWeek([0, 1, 2, 3, 4, 5, 6], { rawValue: '*' }),
    });
    const expression = new CronExpression(fields, { tz: 'UTC' });

    expect(expression.includesDate(new Date('2024-01-01T00:00:00.000Z'))).toBe(true);
    expect(expression.includesDate(new Date('2024-01-02T00:00:00.000Z'))).toBe(false);
  });
});
