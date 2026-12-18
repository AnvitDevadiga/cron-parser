import CronExpressionParser from '../../src';

describe('CronExpression includesDate seconds check', () => {
  test('rejects a date whose seconds do not match even when minute, hour, month and day match', () => {
    const expression = CronExpressionParser.parse('0 0 12 * * *', { tz: 'UTC' });
    expect(expression.includesDate(new Date('2026-12-18T12:00:00Z'))).toBe(true);
    expect(expression.includesDate(new Date('2026-12-18T12:00:30Z'))).toBe(false);
  });
});
