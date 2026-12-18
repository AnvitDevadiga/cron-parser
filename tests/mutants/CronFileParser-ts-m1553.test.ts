import fs from 'fs';
import { CronFileParser } from '../../src/CronFileParser';
jest.mock('fs');
describe('CronFileParser variable value with quotes not at the start', () => {
  const parse = (content: string) => {
    (fs.readFileSync as jest.Mock).mockReturnValueOnce(content);
    return CronFileParser.parseFileSync('tests/crontab.example');
  };
  test('keeps a quoted segment that follows other text in the value', () => {
    const result = parse('MYVAR=prefix"quoted"\n0 0 * * * /bin/job');
    expect(result.variables).toEqual({ MYVAR: 'prefix"quoted"' });
    expect(result.expressions).toHaveLength(1);
  });
});
