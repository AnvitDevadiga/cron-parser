import { CronExpression, CronExpressionOptions, TIME_SPAN_OUT_OF_BOUNDS_ERROR_MESSAGE } from '../../src/CronExpression';
import { CronFieldCollection } from '../../src/CronFieldCollection';
import { CronDayOfMonth, CronDayOfWeek, CronHour, CronMinute, CronMonth, CronSecond } from '../../src/fields';

describe('CronExpression initial date without currentDate or startDate', () => {
  let fields: CronFieldCollection;

  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date('2026-12-18T00:00:00Z'));
    fields = new CronFieldCollection({
      second: new CronSecond([0]),
      minute: new CronMinute([0]),
      hour: new CronHour([0]),
      month: new CronMonth([1]),
      dayOfMonth: new CronDayOfMonth([1]),
      dayOfWeek: new CronDayOfWeek([0, 7]),
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('throws when the current time is already past endDate and no currentDate is given', () => {
    const options: CronExpressionOptions = {
      tz: 'UTC',
      endDate: new Date('2000-01-01T00:00:00Z'),
    };
    expect(() => new CronExpression(fields, options).prev()).toThrow(TIME_SPAN_OUT_OF_BOUNDS_ERROR_MESSAGE);
  });
});
