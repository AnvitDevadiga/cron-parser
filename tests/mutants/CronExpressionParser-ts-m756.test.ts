import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser second field raw value', () => {
  test('does not treat a full-range second field as a wildcard when the raw value is not *', () => {
    const expression = CronExpressionParser.parse('0-59 * * * * *');
    expect(expression.fields.second.isWildcard).toBe(false);
    expect(expression.fields.second.serialize().wildcard).toBe(false);
  });

  test('treats a * second field as a wildcard', () => {
    const expression = CronExpressionParser.parse('* * * * * *');
    expect(expression.fields.second.isWildcard).toBe(true);
  });
});
