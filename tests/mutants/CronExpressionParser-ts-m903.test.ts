import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser hashed range steps count only their own span toward the field value cap', () => {
  test('a list of single-value hashed range steps counts one value each, not their range end', () => {
    const field = Array.from({ length: 60 }, (_, value) => `H(${value}-${value})/1`).join(',');
    const seconds = CronExpressionParser.parse(`${field} * * * * *`, { hashSeed: 'F00D' }).fields.second.values as number[];
    expect(seconds).toEqual(Array.from({ length: 60 }, (_, value) => value));
  });
});
