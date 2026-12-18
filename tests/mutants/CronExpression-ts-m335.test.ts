import { CronExpressionParser } from '../../src/CronExpressionParser';
import { CronDate } from '../../src/CronDate';

describe('CronExpression loop limit error message', () => {
  test('throws the exact loop limit message when no occurrence is found', () => {
    // The parsed expression only matches January, but the date is frozen in June,
    // so the iteration never finds an occurrence and must report the loop limit.
    const cronExpression = CronExpressionParser.parse('0 0 0 1 1 *', {
      currentDate: '2024-06-01T00:00:00Z',
      tz: 'UTC',
    });
    const spy = jest.spyOn(CronDate.prototype, 'applyDateOperation').mockImplementation(() => undefined);
    try {
      expect(() => cronExpression.next()).toThrow(new Error('Invalid expression, loop limit exceeded'));
      expect(() => cronExpression.next()).toThrow(/^Invalid expression, loop limit exceeded$/);
    } finally {
      spy.mockRestore();
    }
  });
});
