import { CronDate } from '../../src/CronDate';

describe('CronDate timezone handling for an existing CronDate', () => {
  test('applies a different timezone when wrapping an existing CronDate', () => {
    const utc = new CronDate(0, 'UTC');
    const tokyo = new CronDate(utc, 'Asia/Tokyo');
    expect(tokyo.getHours()).toBe(9);
    expect(utc.getHours()).toBe(0);
  });
});
