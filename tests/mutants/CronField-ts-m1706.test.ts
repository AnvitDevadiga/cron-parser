import { CronMinute } from '../../src/fields/CronMinute';
import { SixtyRange } from '../../src/fields/types';

describe('CronField options without a rawValue', () => {
  test('treats a full-range field as a wildcard when options omit rawValue', () => {
    const values = Array.from({ length: 60 }, (_, i) => i) as SixtyRange[];
    const field = new CronMinute(values, { nthDayOfWeek: 1 });
    expect(field.isWildcard).toBe(true);
  });

  test('does not treat a partial-range field as a wildcard when options omit rawValue', () => {
    const field = new CronMinute([0, 15, 30, 45], { nthDayOfWeek: 1 });
    expect(field.isWildcard).toBe(false);
  });
});
