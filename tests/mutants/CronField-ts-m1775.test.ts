import { CronSecond } from '../../src/fields/CronSecond';

describe('CronField validation message without special characters', () => {
  test('omits the chars suffix when the field defines no special characters', () => {
    expect(() => new CronSecond([100])).toThrow(/^CronSecond Validation error, got value 100 expected range 0-59$/);
  });
});
