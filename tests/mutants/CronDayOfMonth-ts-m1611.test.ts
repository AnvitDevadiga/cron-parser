import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronDayOfMonth valid characters are anchored at the end', () => {
  test('rejects a day of month value with trailing invalid characters', () => {
    expect(() => CronExpressionParser.parse('0 0 1x * *')).toThrow('Invalid characters, got value: 1x');
    expect(() => CronExpressionParser.parse('0 0 5abc * *')).toThrow('Invalid characters, got value: 5abc');
  });
});
