import { CronMinute } from '../../src/fields/CronMinute';

describe('CronField validate error message for fields without special chars', () => {
  test('does not append a chars suffix when the field has no chars', () => {
    expect(() => new CronMinute([60 as never])).toThrow(
      new Error('CronMinute Validation error, got value 60 expected range 0-59'),
    );
  });
});
