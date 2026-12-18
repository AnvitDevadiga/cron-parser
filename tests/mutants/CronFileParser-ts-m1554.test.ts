import fs from 'fs';
import { CronFileParser } from '../../src/CronFileParser';
jest.mock('fs');
describe('CronFileParser variable value with a quote at the start only', () => {
  const parse = (content: string) => {
    (fs.readFileSync as jest.Mock).mockReturnValueOnce(content);
    return CronFileParser.parseFileSync('tests/crontab.example');
  };
  test('keeps a value that starts with a quote but does not end with one', () => {
    const result = parse('MYVAR="abc" tail\n0 0 * * * /bin/job');
    expect(result.variables).toEqual({ MYVAR: '"abc" tail' });
    expect(result.expressions).toHaveLength(1);
  });
});
