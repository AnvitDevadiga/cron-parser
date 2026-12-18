import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('hashed range clamped to a single usable value', () => {
  test('H(59-100) in the minute field narrows to the one usable value 59', () => {
    const options = { hashSeed: 'seed-0' };
    const minutes = CronExpressionParser.parse('H(59-100) * * * *', options).fields.minute.values as number[];

    expect(minutes).toEqual([59]);
  });
});
