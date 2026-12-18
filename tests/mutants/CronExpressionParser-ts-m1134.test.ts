import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser day of week range with a step that divides max minus min', () => {
  test('a stepped range ending on 7 also matches Sunday when max - min is a multiple of the step', () => {
    // 2-7/5: max - min = 5 is divisible by 5, but max + min = 9 is not
    const fields = CronExpressionParser.parse('0 0 * * 2-7/5').fields;
    expect(fields.dayOfWeek.values).toEqual([0, 2, 7]);
  });
});
