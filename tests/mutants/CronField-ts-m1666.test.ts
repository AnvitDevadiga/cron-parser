import { CronField } from '../../src/fields/CronField';

describe('CronField.min', () => {
  it('throws the override error when the base class getter is read', () => {
    expect(() => CronField.min).toThrow('min must be overridden');
  });
});
