import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser hashed step count uses the field span for the value cap', () => {
  test('eight hashed daily steps stay under the day of month value cap and fail only on duplicates', () => {
    const field = 'H/1,'.repeat(7) + 'H/1';
    expect(() => CronExpressionParser.parse(`0 0 0 ${field} * *`, { hashSeed: 'F00D' })).toThrow(
      'CronDayOfMonth Validation error, duplicate values found: 1',
    );
  });
});
