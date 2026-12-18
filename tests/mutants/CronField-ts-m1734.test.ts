import { CronField } from '../../src/fields/CronField';

describe('CronField.sorter', () => {
  it('sorts a number before a string without treating the string as a number', () => {
    expect(CronField.sorter(1, '5')).toBe(-1);
    expect(CronField.sorter(1, 'x')).toBe(-1);
  });
});
