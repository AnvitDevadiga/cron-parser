import { CronField } from '../../src/fields/CronField';

describe('CronField.sorter mixed number and string values', () => {
  it('orders a string after a number in either argument position', () => {
    expect(CronField.sorter(2, 'x')).toBe(-1);
    expect(CronField.sorter('x', 2)).toBe(1);
  });
});
