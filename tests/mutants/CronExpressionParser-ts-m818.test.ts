import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser alias handling outside month and dayOfWeek', () => {
  test('rejects a month name in the minute field as invalid characters', () => {
    expect(() => CronExpressionParser.parse('0 JAN * * * *')).toThrow('Invalid characters, got value: JAN');
  });

  test('rejects a weekday name in the hour field as invalid characters', () => {
    expect(() => CronExpressionParser.parse('0 0 SUN * * *')).toThrow('Invalid characters, got value: SUN');
  });
});
