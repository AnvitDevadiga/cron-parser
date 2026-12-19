import { CronSecond } from '../../src/fields/CronSecond';
import { CronMinute } from '../../src/fields/CronMinute';
import { CronMonth } from '../../src/fields/CronMonth';

describe('CronField validate error message', () => {
  test('field without chars has no chars suffix', () => {
    expect(() => new CronSecond([60] as never)).toThrow(
      new Error('CronSecond Validation error, got value 60 expected range 0-59'),
    );
  });

  test('another field without chars has no chars suffix', () => {
    expect(() => new CronMinute([61] as never)).toThrow(
      new Error('CronMinute Validation error, got value 61 expected range 0-59'),
    );
  });

  test('month field has no chars suffix', () => {
    expect(() => new CronMonth([13] as never)).toThrow(
      new Error('CronMonth Validation error, got value 13 expected range 1-12'),
    );
  });
});
