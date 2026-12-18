import { CronSecond } from '../../src/fields/CronSecond';

describe('CronField range validation lower bound', () => {
  test('rejects a numeric value below the minimum of the range', () => {
    expect(() => new CronSecond([-1] as any)).toThrow('CronSecond Validation error, got value -1 expected range 0-59');
  });
});
