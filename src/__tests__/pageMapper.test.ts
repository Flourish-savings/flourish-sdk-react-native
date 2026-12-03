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

  it('omits the redirect for a legacy Daily Rewards request', () => {
    // @ts-expect-error Legacy callers can bypass the public page type.
    const legacyPageName: PageName = 'dailyRewards';
    expect(mapPageName(legacyPageName)).toBeUndefined();
  });
});
