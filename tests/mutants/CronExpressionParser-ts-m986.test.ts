import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser hashed step includes the field maximum', () => {
  test('H/1 in the second field expands to every second from 0 through 59', () => {
    const seconds = CronExpressionParser.parse('H/1 * * * * *', { hashSeed: 'F00D' }).fields.second.values as number[];
    expect(seconds).toEqual(Array.from({ length: 60 }, (_, value) => value));
    expect(seconds[seconds.length - 1]).toBe(59);
  });
});
