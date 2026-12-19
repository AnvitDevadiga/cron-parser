import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpression #getMinOrMax when iterating backwards', () => {
  test('prev() moving to an earlier minute in the same hour uses the maximum allowed second', () => {
    const expression = CronExpressionParser.parse('10,40 10,20 * * * *', {
      currentDate: new Date('2020-01-01T12:30:20.000Z'),
      tz: 'UTC',
    });

    const prev = expression.prev();
    expect(prev.toDate().toISOString()).toBe('2020-01-01T12:20:40.000Z');
  });

  test('prev() moving to an earlier hour uses the maximum allowed minute and second', () => {
    const expression = CronExpressionParser.parse('10,40 15,45 8,10 * * *', {
      currentDate: new Date('2020-01-01T12:30:20.000Z'),
      tz: 'UTC',
    });

    const prev = expression.prev();
    expect(prev.toDate().toISOString()).toBe('2020-01-01T10:45:40.000Z');
  });
});
