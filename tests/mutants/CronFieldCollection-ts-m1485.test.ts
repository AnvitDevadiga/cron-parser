import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronFieldCollection stringifyField day of month max with multiple months', () => {
  test('does not shorten the day step to */2 when several months are selected', () => {
    const interval = CronExpressionParser.parse('0 0 1-29/2 2,3 *');
    expect(interval.stringify()).toEqual('0 0 1,3,5,7,9,11,13,15,17,19,21,23,25,27,29 2,3 *');
  });
});
