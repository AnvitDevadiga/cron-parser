import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser expression length limit boundary', () => {
  const base = '0 * * * * *';
  const padTo = (length: number): string => base + ' '.repeat(length - base.length);

  test('accepts an expression of exactly the maximum length', () => {
    const expression = padTo(1024);
    expect(expression.length).toBe(1024);
    expect(() => CronExpressionParser.parse(expression)).not.toThrow();
  });

  test('rejects an expression one character longer than the maximum', () => {
    const expression = padTo(1025);
    expect(expression.length).toBe(1025);
    expect(() => CronExpressionParser.parse(expression)).toThrow('Invalid cron expression, too long');
  });
});
