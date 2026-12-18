import { CronField } from '../../src/fields/CronField';

describe('CronField.sorter string comparison', () => {
  it('orders two strings alphabetically', () => {
    expect(CronField.sorter('a', 'b')).toBe(-1);
    expect(CronField.sorter('b', 'a')).toBe(1);
  });
});
