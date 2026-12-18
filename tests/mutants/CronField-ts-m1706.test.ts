import { CronMinute } from '../../src/fields/CronMinute';

describe('CronField constructor', () => {
  it('defaults rawValue to an empty string when options omit it', () => {
    const minute = new CronMinute([5], {} as never);
    expect(minute.options.rawValue).toBe('');
  });
});
