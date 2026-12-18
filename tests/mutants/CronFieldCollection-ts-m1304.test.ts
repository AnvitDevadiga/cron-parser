import { CronFieldCollection } from '../../src/CronFieldCollection';

describe('CronFieldCollection.compactField previous item tracking', () => {
  test('uses the previous array entry when it is missing from a sparse input', () => {
    // A hole at index 1 is skipped by forEach, so arr[1] reads as undefined.
    // The previous value must still fall back to the range start (1), giving step 1.
    const input = [1, , 2, 3] as unknown as Parameters<typeof CronFieldCollection.compactField>[0];
    const result = CronFieldCollection.compactField(input);
    expect(result).toEqual([{ start: 1, end: 3, count: 3, step: 1 }]);
  });
});
