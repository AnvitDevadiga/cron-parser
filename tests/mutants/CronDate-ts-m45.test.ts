import { CronDate } from '../../src/CronDate';

describe('CronDate timezone handling for a new timestamp', () => {
  test('applies a timezone that differs from the zone of a CronDate timestamp', () => {
    const utc = new CronDate(0, 'UTC');
    const tokyo = new CronDate(utc, 'Asia/Tokyo');
    expect(tokyo.getHours()).toBe(9);
  });
});
