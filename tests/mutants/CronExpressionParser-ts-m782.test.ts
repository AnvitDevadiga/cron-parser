import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser surrounding whitespace handling', () => {
  const currentDate = new Date(2020, 0, 1, 0, 0, 0);

  test('ignores leading whitespace and parses the expression', () => {
    const interval = CronExpressionParser.parse('   0 30 12 * * *', { currentDate });
    expect(interval.next().toDate().getTime()).toBe(new Date(2020, 0, 1, 12, 30, 0).getTime());
  });

  test('ignores trailing whitespace and parses the expression', () => {
    const interval = CronExpressionParser.parse('0 30 12 * * *   ', { currentDate });
    expect(interval.next().toDate().getTime()).toBe(new Date(2020, 0, 1, 12, 30, 0).getTime());
  });
});
