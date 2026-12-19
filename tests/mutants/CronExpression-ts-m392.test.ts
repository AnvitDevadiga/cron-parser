import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpression moveToNextSecond rollover', () => {
  test('forward rollover resets seconds to the minimum allowed second of the next minute', () => {
    const interval = CronExpressionParser.parse('10,20 * * * * *', {
      currentDate: new Date('2026-01-01T12:00:30.000Z'),
      tz: 'UTC',
    });

    expect(interval.next().toDate().toISOString()).toBe('2026-01-01T12:01:10.000Z');
  });

  test('reverse rollover resets seconds to the maximum allowed second of the previous minute', () => {
    const interval = CronExpressionParser.parse('10,20 * * * * *', {
      currentDate: new Date('2026-01-01T12:00:05.000Z'),
      tz: 'UTC',
    });

    expect(interval.prev().toDate().toISOString()).toBe('2026-01-01T11:59:20.000Z');
  });
});
