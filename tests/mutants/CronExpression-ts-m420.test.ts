import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpression hour rollover seconds', () => {
  test('sets the seconds to the minimum allowed second when rolling over to the next hour', () => {
    const interval = CronExpressionParser.parse('30 0 * * * *', {
      currentDate: new Date('2023-01-01T10:15:10.000Z'),
      tz: 'UTC',
    });

    expect(interval.next().toISOString()).toBe('2023-01-01T11:00:30.000Z');
  });
});
