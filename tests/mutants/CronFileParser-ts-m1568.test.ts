import fs from 'fs';
import { CronFileParser } from '../../src/CronFileParser';

jest.mock('fs');

describe('CronFileParser error entries', () => {
  test('stores a parse error as a configurable property', () => {
    const content = `
      */5 * * * * valid-command
      invalid expression here
    `;
    (fs.readFileSync as jest.Mock).mockReturnValue(content);

    const result = CronFileParser.parseFileSync('tests/crontab.example');

    expect(result.expressions).toHaveLength(1);
    const descriptor = Object.getOwnPropertyDescriptor(result.errors, 'invalid expression here');
    expect(descriptor).toBeDefined();
    expect(descriptor?.configurable).toBe(true);
    expect(Reflect.deleteProperty(result.errors, 'invalid expression here')).toBe(true);
    expect(Object.prototype.hasOwnProperty.call(result.errors, 'invalid expression here')).toBe(false);
  });
});
