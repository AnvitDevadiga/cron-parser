import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser strict mode day restriction', () => {
  test('rejects both dayOfMonth and dayOfWeek restricted with the exact strict-mode message', () => {
    expect(() => CronExpressionParser.parse('0 0 0 1 * 1', { strict: true })).toThrow(
      'Cannot use both dayOfMonth and dayOfWeek together in strict mode!',
    );
  });
});
