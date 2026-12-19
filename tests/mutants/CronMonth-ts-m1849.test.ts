import { CronMonth } from '../../src/fields';

describe('CronMonth constructor validation', () => {
  test('throws on an out-of-range month value', () => {
    expect(() => new CronMonth([13] as never)).toThrow(
      'CronMonth Validation error, got value 13 expected range 1-12',
    );
  });

  test('throws on duplicate month values', () => {
    expect(() => new CronMonth([3, 3])).toThrow('CronMonth Validation error, duplicate values found: 3');
  });

  test('accepts valid month values', () => {
    expect(new CronMonth([1, 12]).values).toEqual([1, 12]);
  });
});
