import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser strict hashed step wider than its range', () => {
  test('H(10-14)/6 is rejected in strict mode because the step 6 exceeds the 10-14 range width of 5', () => {
    const options = { strict: true, hashSeed: 'F00D' };

    expect(() => CronExpressionParser.parse('0 H(10-14)/6 * * * *', options)).toThrow(
      'Invalid step: 6, wider than the 10-14 range',
    );
  });
});
