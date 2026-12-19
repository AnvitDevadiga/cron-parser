import CronExpressionParser from '../../src';

describe('CronExpression #matchHour DST hour-by-hour stepping', () => {
  test('prev() steps back hour-by-hour on a DST day and stops at the matching hour', () => {
    const expression = CronExpressionParser.parse('0 0 0,3,6 * * *', {
      currentDate: '2026-03-08T00:00:00',
      tz: 'America/Havana',
    });

    expect(expression.prev().toISOString()).toBe('2026-03-07T11:00:00.000Z');
    expect(expression.prev().toISOString()).toBe('2026-03-07T08:00:00.000Z');
    expect(expression.prev().toISOString()).toBe('2026-03-07T05:00:00.000Z');
  });
});
