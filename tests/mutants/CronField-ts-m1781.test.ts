import { CronSecond } from '../../src/fields/CronSecond';

describe('CronField validation message suffix for fields without special characters', () => {
  test('error message ends at the range when the field has no special characters', () => {
    expect(() => new CronSecond([60])).toThrow(
      /^CronSecond Validation error, got value 60 expected range 0-59$/,
    );
  });
});
