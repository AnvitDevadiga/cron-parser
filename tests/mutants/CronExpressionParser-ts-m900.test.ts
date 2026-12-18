import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser hashed range steps count toward the field value cap', () => {
  test('a list of hashed range steps is rejected once it expands past the value cap', () => {
    const field = 'H(0-59)/1,'.repeat(4) + 'H(0-16)/1';
    expect(() => CronExpressionParser.parse(`${field} * * * * *`)).toThrow('too many values in Second field');
  });
});
