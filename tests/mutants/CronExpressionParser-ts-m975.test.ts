import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser strict hashed step at the range width boundary', () => {
  test('H(10-14)/5 is accepted in strict mode because the step equals the 10-14 range width', () => {
    const options = { strict: true, hashSeed: 'F00D' };

    expect(() => CronExpressionParser.parse('0 H(10-14)/5 * * * *', options)).not.toThrow();

    const minutes = CronExpressionParser.parse('0 H(10-14)/5 * * * *', options).fields.minute.values as number[];
    expect(minutes).toHaveLength(1);
    expect(minutes[0]).toBeGreaterThanOrEqual(10);
    expect(minutes[0]).toBeLessThanOrEqual(14);
  });
});
