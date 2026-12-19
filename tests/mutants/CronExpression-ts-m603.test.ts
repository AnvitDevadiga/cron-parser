import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpression stale DST start after an hour mismatch', () => {
  test('does not accept 03:00 on the day after a spring-forward skipped 02:00', () => {
    const expression = CronExpressionParser.parse('0 0 2,23 * * *', {
      currentDate: new Date('2026-03-08T06:30:00.000Z'),
      tz: 'America/New_York',
    });

    const dates = expression.take(4).map((date) => date.toISOString());

    expect(dates).toEqual([
      '2026-03-08T07:00:00.000Z',
      '2026-03-09T03:00:00.000Z',
      '2026-03-09T06:00:00.000Z',
      '2026-03-10T03:00:00.000Z',
    ]);
  });
});
