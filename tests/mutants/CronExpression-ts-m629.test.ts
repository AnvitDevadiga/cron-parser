import CronExpressionParser from '../../src';

describe('CronExpression reverse hour search across spring-forward DST', () => {
  test('prev() stops at the matching hour 01:30 instead of stepping past it when an hour jumps backwards', () => {
    const currentDate = new Date('2026-03-29T02:30:00Z');
    const expression = CronExpressionParser.parse('0 30 1 * * *', { currentDate, tz: 'Europe/Rome' });
    expect(expression.prev().toDate().toISOString()).toBe('2026-03-29T00:30:00.000Z');
  });
});
