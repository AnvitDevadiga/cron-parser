import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser month field raw value', () => {
  test('month range covering all values is not a wildcard', () => {
    const expression = CronExpressionParser.parse('0 0 0 * 1-12 *');
    expect(expression.fields.month.isWildcard).toBe(false);
  });

  test('month star is a wildcard', () => {
    const expression = CronExpressionParser.parse('0 0 0 * * *');
    expect(expression.fields.month.isWildcard).toBe(true);
  });
});
