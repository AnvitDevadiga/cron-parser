import { CronExpressionParser } from '../../src/CronExpressionParser';

describe('CronExpressionParser', () => {
  describe('hashed steps across one field', () => {
    test('a field whose hashed steps expand to 257 values is rejected', () => {
      // 4 x H/1 (240) + H/4 (15) + 2 x H/60 (2) = 257 values, past the cap
      expect(() => CronExpressionParser.parse('H/1,H/1,H/1,H/1,H/4,H/60,H/60 * * * * *')).toThrow(
        'too many values in Second field',
      );
    });
  });
});
