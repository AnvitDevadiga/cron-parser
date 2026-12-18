import CronExpressionParser from '../../src';

describe('CronExpression reverse hour overshoot protection across spring-forward DST', () => {
  test('prev() keeps stepping back over the DST hour until it lands on 01:30 of the same day', () => {
    const currentDate = new Date('2025-03-30T01:30:00Z');
    const expression = CronExpressionParser.parse('0 30 1 * * *', { currentDate, tz: 'Europe/Rome' });
    expect(expression.prev().toDate().toISOString()).toBe('2025-03-30T00:30:00.000Z');
  });
});
