import { CronFieldCollection } from '../../src/CronFieldCollection';

describe('CronFieldCollection.compactField mutant 1325', () => {
  test('two elements starting at zero are not merged into a range', () => {
    const result = CronFieldCollection.compactField([0, 1]);
    expect(result).toEqual([
      { start: 0, count: 1 },
      { start: 1, count: 1 },
    ]);
  });
});
