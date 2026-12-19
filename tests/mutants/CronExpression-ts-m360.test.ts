import { CronDate } from '../../src/CronDate';
import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpression currentDate equal to endDate', () => {
  test('keeps the currentDate timezone when currentDate equals endDate', () => {
    const instant = new Date('2024-01-15T12:00:00.000Z');
    const currentDate = new CronDate(instant, 'Pacific/Kiritimati');
    const expression = CronExpressionParser.parse('0 0 * * *', { currentDate, endDate: instant });

    const prev = expression.prev();
    expect(prev.toDate().toISOString()).toBe('2024-01-15T10:00:00.000Z');
    expect(prev.getHours()).toBe(0);
    expect(prev.getDate()).toBe(16);
  });
});
