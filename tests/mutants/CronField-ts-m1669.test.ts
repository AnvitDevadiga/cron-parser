import { CronField } from '../../src/fields/CronField';

describe('CronField.max base getter', () => {
  it('throws the overridden-max error message', () => {
    expect(() => CronField.max).toThrow('max must be overridden');
  });
});
