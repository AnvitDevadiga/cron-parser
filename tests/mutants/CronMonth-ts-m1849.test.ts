import { CronMonth } from '../../src/fields';

describe('CronMonth constructor validates its values', () => {
  test('rejects a month value above the allowed range', () => {
    expect(() => new CronMonth([13])).toThrow('CronMonth Validation error, got value 13 expected range 1-12');
  });
});
