import CronExpressionParser from '../../src';

describe('CronExpression reverse hour search across spring-forward DST', () => {
  test('prev() lands on 01:30 of the same day when stepping back over a 2-hour wall-clock jump', () => {
    const currentDate = new Date('2025-03-30T01:30:00Z');
    const expression = CronExpressionParser.parse('0 30 1 * * *', { currentDate, tz: 'Europe/Rome' });
    expect(expression.prev().toDate().toISOString()).toBe('2025-03-30T00:30:00.000Z');
  });
});
