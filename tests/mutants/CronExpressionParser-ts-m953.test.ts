import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser hashed range reaching the field maximum in strict mode', () => {
  test('accepts a hashed range that ends exactly at the field maximum', () => {
    const options = { hashSeed: 'F00D' };

    expect(
      CronExpressionParser.parse('0 H(0-59) * * * *', { ...options, strict: true }).stringify(true),
    ).toBe(CronExpressionParser.parse('0 H(0-59) * * * *', options).stringify(true));
  });
});
