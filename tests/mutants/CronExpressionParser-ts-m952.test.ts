import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser strict hashed range rejects a maximum above the field range', () => {
  test('H(range) reaching past the day of month maximum is rejected in strict mode', () => {
    const options = { strict: true, hashSeed: 'F00D' };

    expect(() => CronExpressionParser.parse('0 0 0 H(1-32) * *', options)).toThrow(
      'Invalid range: 1-32, outside the 1-31 range of the dayOfMonth field',
    );
  });
});
