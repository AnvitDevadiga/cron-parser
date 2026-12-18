import { CronDate } from '../../src/CronDate';

describe('CronDate unhandled timestamp error message', () => {
  test('throws an error naming the unparseable timestamp', () => {
    expect(() => new CronDate('not a date', 'UTC')).toThrow('CronDate: unhandled timestamp: not a date');
  });
});
