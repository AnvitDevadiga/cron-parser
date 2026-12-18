import fs from 'fs';
import { CronFileParser } from '../../src/CronFileParser';
jest.mock('fs');
describe('CronFileParser variable line with a carriage return inside its entry', () => {
  const parse = (content: string) => {
    (fs.readFileSync as jest.Mock).mockReturnValueOnce(content);
    return CronFileParser.parseFileSync('tests/crontab.example');
  };
  test('does not read a variable from an entry whose value runs into a carriage return', () => {
    const result = parse('MAILTO=me@example.com\r0 0 * * * /bin/job');
    expect(result.variables).toEqual({});
    expect(result.expressions).toHaveLength(0);
    expect(Object.keys(result.errors)).toHaveLength(1);
  });
});
