import { CronMinute } from '../../src/fields/CronMinute';

describe('CronField validate error message', () => {
  test('omits the chars suffix when the field has no special characters', () => {
    expect(() => new CronMinute([60] as never)).toThrow(
      'CronMinute Validation error, got value 60 expected range 0-59',
    );
    try {
      new CronMinute([60] as never);
    } catch (err) {
      expect((err as Error).message).toBe('CronMinute Validation error, got value 60 expected range 0-59');
    }
  });
});
