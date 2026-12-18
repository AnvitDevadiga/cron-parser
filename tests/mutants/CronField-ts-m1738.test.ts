import { CronField } from '../../src/fields/CronField';

describe('CronField.sorter string comparison', () => {
  it('orders two strings alphabetically instead of subtracting them as numbers', () => {
    expect(CronField.sorter('a', 'b')).toBe(-1);
    expect(CronField.sorter('b', 'a')).toBe(1);
    expect(CronField.sorter('a', 'a')).toBe(0);
  });
});
