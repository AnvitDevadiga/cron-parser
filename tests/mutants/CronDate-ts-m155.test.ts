import { Zone } from 'luxon';
import { CronDate } from '../../src/CronDate';

const FORWARD = Date.UTC(2020, 0, 10, 12, 0, 0);
const BACK = FORWARD + 30 * 60_000;

// Offset jumps forward by 60 minutes and returns to the old offset 30 minutes later
class QuickJumpZone extends Zone {
  get type(): string {
    return 'quick-jump';
  }
  get name(): string {
    return 'Quick/Jump';
  }
  get ianaName(): string {
    return 'Quick/Jump';
  }
  get isUniversal(): boolean {
    return false;
  }
  get isValid(): boolean {
    return true;
  }
  offsetName(): string {
    return 'QJ';
  }
  formatOffset(): string {
    return '+00:00';
  }
  offset(ts: number): number {
    return ts >= FORWARD && ts < BACK ? 60 : 0;
  }
  equals(other: Zone): boolean {
    return other === this;
  }
}

describe('CronDate getRepeatedTimeShift with a forward offset change', () => {
  test('returns 0 when the offset moved forward within the last day', () => {
    const zone = new QuickJumpZone();
    const date = new CronDate(BACK - 60_000, zone as unknown as string);
    expect(date.getUTCOffset()).toBe(60);
    expect(date.getRepeatedTimeShift()).toBe(0);
  });
});
