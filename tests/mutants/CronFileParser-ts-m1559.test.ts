import fs from 'fs';
import { CronFileParser } from '../../src/CronFileParser';

jest.mock('fs');

describe('CronFileParser variable properties are writable', () => {
  const parse = (content: string) => {
    (fs.readFileSync as jest.Mock).mockReturnValueOnce(content);
    return CronFileParser.parseFileSync('tests/crontab.example');
  };

  test('a parsed variable can be reassigned on the result', () => {
    const result = parse('MYVAR=first\n0 0 * * * /bin/job');
    expect(Object.getOwnPropertyDescriptor(result.variables, 'MYVAR')?.writable).toBe(true);
    result.variables.MYVAR = 'second';
    expect(result.variables).toEqual({ MYVAR: 'second' });
    expect(result.expressions).toHaveLength(1);
  });
});
