import { CronField } from '../../src/fields/CronField';

describe('CronField.sorter number before string with mixed operands', () => {
  it('orders a number before a string with a negative result', () => {
    expect(CronField.sorter(2, 'x')).toBe(-1);
    expect(CronField.sorter(10, 'a')).toBe(-1);
  });
});
