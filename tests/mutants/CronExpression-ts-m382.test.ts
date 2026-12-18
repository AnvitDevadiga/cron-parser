import { CronDate } from '../../src/CronDate';
import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpression DST transition day cache hit', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('reuses the cached DST transition result for repeated iterations on the same day', () => {
    const spy = jest.spyOn(CronDate.prototype, 'isDstTransitionDay');
    const interval = CronExpressionParser.parse('0 2 * * *', {
      currentDate: new Date('2026-03-27T00:00:00Z'),
      endDate: new Date('2026-03-30T00:00:00Z'),
      tz: 'Europe/Rome',
    });

    let count = 0;
    while (interval.hasNext()) {
      interval.next();
      count++;
    }

    expect(count).toBe(4);
    expect(spy.mock.calls.length).toBe(4);
  });
});
