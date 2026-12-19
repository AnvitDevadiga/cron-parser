import { CronDate } from '../../src/CronDate';
import CronExpressionParser from '../../src';

describe('CronExpression constructor with currentDate equal to startDate', () => {
  test('keeps the provided currentDate instead of replacing it with startDate', () => {
    const currentDate = new CronDate('2020-01-10T10:00:00.000Z', 'UTC');
    currentDate.dstEnd = 10;

    const interval = CronExpressionParser.parse('*/30 * * * *', {
      tz: 'UTC',
      currentDate,
      startDate: '2020-01-10T10:00:00.000Z',
    });

    expect(interval.next().toISOString()).toBe('2020-01-10T11:00:00.000Z');
  });
});
