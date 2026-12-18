import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser strict hashed step equal to the range width', () => {
  test('H(1-5)/5 is accepted in strict mode because the step equals the 1-5 range width', () => {
    const options = { strict: true, hashSeed: 'F00D' };

    expect(() => CronExpressionParser.parse('0 H(1-5)/5 * * * *', options)).not.toThrow();

    const minutes = CronExpressionParser.parse('0 H(1-5)/5 * * * *', options).fields.minute.values as number[];
    expect(minutes).toHaveLength(1);
    expect(minutes[0]).toBeGreaterThanOrEqual(1);
    expect(minutes[0]).toBeLessThanOrEqual(5);
  });
});
