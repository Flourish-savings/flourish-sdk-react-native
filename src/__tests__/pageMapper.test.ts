import type { PageName } from '../index';
import { mapPageName } from '../utils/pageMapper';

describe('mapPageName', () => {
  it.each([
    ['home', 'HOME'],
    ['missions', 'MISSIONS'],
  ] as const)('maps %s to %s', (pageName, redirectTo) => {
    expect(mapPageName(pageName)).toBe(redirectTo);
  });

  it('omits the redirect when no page is requested', () => {
    expect(mapPageName()).toBeUndefined();
  });

  it('maps Daily Rewards for clients that support it', () => {
    const pageName: PageName = 'dailyRewards';
    expect(mapPageName(pageName)).toBe('DAILY_REWARDS');
  });
});
