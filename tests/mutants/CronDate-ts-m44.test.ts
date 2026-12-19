import { DateTime } from 'luxon';
import { CronDate } from '../../src/CronDate';

describe('CronDate timezone assignment', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('does not reassign the zone when the date is already in the requested timezone', () => {
    const setZone = jest.spyOn(DateTime.prototype, 'setZone');
    const date = new CronDate(new Date('2021-02-22T12:00:00.000Z'), 'UTC');
    expect(setZone).not.toHaveBeenCalled();
    expect(date.getHours()).toBe(12);
    expect(date.getUTCOffset()).toBe(0);
  });

  test('reassigns the zone when the requested timezone differs from the current zone', () => {
    const setZone = jest.spyOn(DateTime.prototype, 'setZone');
    const source = new CronDate(new Date('2021-02-22T12:00:00.000Z'), 'UTC');
    const date = new CronDate(source, 'Asia/Tokyo');
    expect(setZone).toHaveBeenCalledTimes(1);
    expect(date.getHours()).toBe(21);
    expect(date.getUTCOffset()).toBe(540);
  });
});
