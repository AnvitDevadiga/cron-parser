import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpression day of week only schedule', () => {
  test('skips non-matching weekdays when day of month is a wildcard and day of week is restricted', () => {
    // 2023-01-03 is a Tuesday; the schedule only allows Mondays (1).
    const interval = CronExpressionParser.parse('0 0 * * 1', {
      currentDate: new Date('2023-01-03T00:00:00.000Z'),
      tz: 'UTC',
    });

    expect(interval.next().toISOString()).toBe('2023-01-09T00:00:00.000Z');
  });
});
