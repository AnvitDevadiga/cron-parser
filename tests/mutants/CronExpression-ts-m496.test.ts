import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpression includesDate basic time fields', () => {
  test('rejects a date whose seconds do not match while minutes, hours and month match', () => {
    const expression = CronExpressionParser.parse('30 0 12 * * *', { tz: 'UTC' });
    expect(expression.includesDate(new Date('2025-01-15T12:00:05Z'))).toBe(false);
    expect(expression.includesDate(new Date('2025-01-15T12:00:30Z'))).toBe(true);
  });
});
