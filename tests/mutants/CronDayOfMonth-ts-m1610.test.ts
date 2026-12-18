import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronDayOfMonth valid characters are anchored at the start', () => {
  test('rejects a day of month value with leading invalid characters', () => {
    expect(() => CronExpressionParser.parse('0 0 x1 * *')).toThrow('Invalid characters, got value: x1');
    expect(() => CronExpressionParser.parse('0 0 abc5 * *')).toThrow('Invalid characters, got value: abc5');
  });
});
