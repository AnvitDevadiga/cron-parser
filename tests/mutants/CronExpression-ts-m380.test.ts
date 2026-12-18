import { CronDate } from '../../src/CronDate';
import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpression DST transition day cache', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('checks the DST transition status once per calendar day while iterating', () => {
    const spy = jest.spyOn(CronDate.prototype, 'isDstTransitionDay');
    const interval = CronExpressionParser.parse('0 2 * * *', {
      currentDate: new Date('2026-03-27T00:00:00Z'),
      endDate: new Date('2026-04-02T00:00:00Z'),
      tz: 'Europe/Rome',
    });

    while (interval.hasNext()) {
      interval.next();
    }

    expect(spy.mock.calls.length).toBe(7);
  });
});
