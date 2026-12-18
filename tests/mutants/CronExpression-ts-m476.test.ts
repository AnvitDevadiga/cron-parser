import CronExpressionParser from '../../src';
import { CronExpression } from '../../src/CronExpression';

describe('CronExpression take stops at the first failed step', () => {
  test('returns immediately without further next() calls when next() throws', () => {
    const expression = CronExpressionParser.parse('0 0 12 * * *', {
      currentDate: new Date('2026-12-18T00:00:00Z'),
      tz: 'UTC',
    });
    const spy = jest.spyOn(CronExpression.prototype, 'next').mockImplementationOnce(() => {
      throw new Error('planned failure');
    });
    const dates = expression.take(3);
    expect(dates).toEqual([]);
    expect(spy).toHaveBeenCalledTimes(1);
    spy.mockRestore();
  });
});
