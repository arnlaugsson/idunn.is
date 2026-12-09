// GoatCounter is loaded from index.html. Its data-goatcounter-click attribute only binds
// elements present when count.js loads, which races React's render, so events are sent
// through the JS API at click time instead.

interface GoatCounter {
  count: (vars: { path: string; title?: string; event?: boolean }) => void;
}

declare global {
  interface Window {
    goatcounter?: GoatCounter;
  }
}

/** Record a click event in GoatCounter. Never throws: analytics must not break a link. */
export function trackEvent(name: string, title?: string): void {
  try {
    window.goatcounter?.count({ path: name, title, event: true });
  } catch (err) {
    console.warn('GoatCounter event failed:', name, err);
  }
}
