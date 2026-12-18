import { CronField } from '../../src/fields/CronField';

describe('CronField.sorter mixed number and string comparison', () => {
  it('orders a number before a string without comparing them as strings', () => {
    expect(CronField.sorter(1, 'a')).toBe(-1);
    expect(CronField.sorter('a', 1)).toBe(1);
  });
});
