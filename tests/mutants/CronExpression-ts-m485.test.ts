import CronExpressionParser from '../../src';
import { CronExpression } from '../../src/CronExpression';

describe('CronExpression take stops at the first failed backward step', () => {
  test('returns immediately without further prev() calls when prev() throws', () => {
    const expression = CronExpressionParser.parse('0 0 12 * * *', {
      currentDate: new Date('2026-12-18T13:00:00Z'),
      startDate: new Date('2026-12-16T00:00:00Z'),
      tz: 'UTC',
    });
    const spy = jest.spyOn(CronExpression.prototype, 'prev');
    const dates = expression.take(-10);
    expect(dates.map((date) => date.toISOString())).toEqual([
      '2026-12-18T12:00:00.000Z',
      '2026-12-17T12:00:00.000Z',
      '2026-12-16T12:00:00.000Z',
    ]);
    expect(spy).toHaveBeenCalledTimes(4);
    spy.mockRestore();
  });
});
