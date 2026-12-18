import fs from 'fs';
import { CronFileParser } from '../../src/CronFileParser';

jest.mock('fs');

describe('CronFileParser variable properties are configurable', () => {
  const parse = (content: string) => {
    (fs.readFileSync as jest.Mock).mockReturnValueOnce(content);
    return CronFileParser.parseFileSync('tests/crontab.example');
  };

  test('a parsed variable property can be deleted from the result', () => {
    const result = parse('MYVAR=first\n0 0 * * * /bin/job');
    expect(Object.getOwnPropertyDescriptor(result.variables, 'MYVAR')?.configurable).toBe(true);
    delete result.variables.MYVAR;
    expect(result.variables).toEqual({});
    expect(result.expressions).toHaveLength(1);
  });
});
