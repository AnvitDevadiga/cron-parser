import fs from 'fs';
import { CronFileParser } from '../../src/CronFileParser';

jest.mock('fs');

describe('CronFileParser error entries', () => {
  test('stores a parse error as a writable property', () => {
    const content = `
      */5 * * * * valid-command
      invalid expression here
    `;
    (fs.readFileSync as jest.Mock).mockReturnValue(content);

    const result = CronFileParser.parseFileSync('tests/crontab.example');

    expect(result.expressions).toHaveLength(1);
    const descriptor = Object.getOwnPropertyDescriptor(result.errors, 'invalid expression here');
    expect(descriptor).toBeDefined();
    expect(descriptor?.enumerable).toBe(true);
    expect(descriptor?.writable).toBe(true);
    expect(descriptor?.configurable).toBe(true);
    expect(Reflect.set(result.errors, 'invalid expression here', 'replaced')).toBe(true);
    expect(result.errors['invalid expression here']).toBe('replaced');
  });
});
