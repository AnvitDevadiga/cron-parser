import { CronDayOfMonth, CronMinute } from '../../src';

describe('CronField hasQuestionMarkChar', () => {
  test('is false when neither rawValue nor values contain a question mark', () => {
    const minuteField = new CronMinute([5], { rawValue: '5' });
    expect(minuteField.hasQuestionMarkChar).toBe(false);

    const dayField = new CronDayOfMonth([1, 2]);
    expect(dayField.hasQuestionMarkChar).toBe(false);
  });

  test('is true when rawValue contains a question mark', () => {
    const dayField = new CronDayOfMonth([1], { rawValue: '?' });
    expect(dayField.hasQuestionMarkChar).toBe(true);
  });

  test('looks up the question mark character in values when rawValue lacks it', () => {
    const values: (1 | 'L')[] = [1];
    const searched: unknown[] = [];
    values.includes = ((searchElement: unknown) => {
      searched.push(searchElement);
      return searchElement === '?';
    }) as typeof values.includes;

    const dayField = new CronDayOfMonth(values, { rawValue: '1' });
    expect(searched).toContain('?');
    expect(dayField.hasQuestionMarkChar).toBe(true);
  });
});
