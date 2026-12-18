import { CronExpressionParser } from '../../src/CronExpressionParser';
import { CronDate } from '../../src/CronDate';
import { LOOPS_LIMIT_EXCEEDED_ERROR_MESSAGE } from '../../src/CronExpression';

describe('CronExpression loop limit boundary', () => {
  test('stops after exactly LOOP_LIMIT - 1 iterations when no occurrence is found', () => {
    // The parsed expression only matches January, but the date stays in June,
    // so every iteration steps by one month and the loop must hit its limit.
    const cronExpression = CronExpressionParser.parse('0 0 0 1 1 *', {
      currentDate: '2024-06-01T00:00:00Z',
      tz: 'UTC',
    });
    const spy = jest.spyOn(CronDate.prototype, 'applyDateOperation').mockImplementation(() => undefined);
    try {
      expect(() => cronExpression.next()).toThrow(LOOPS_LIMIT_EXCEEDED_ERROR_MESSAGE);
      expect(spy.mock.calls.length).toBe(9999);
    } finally {
      spy.mockRestore();
    }
  });
});
