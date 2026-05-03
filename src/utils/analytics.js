/**
 * VoteMap Analytics — GA4 event helpers
 * All tracking calls are no-ops if gtag is unavailable (dev/test).
 */

const gtag = (...args) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag(...args);
  }
};

export const trackEvent = (eventName, params = {}) => {
  gtag('event', eventName, { app: 'votemap', ...params });
};

/**
 * Fire a GA4 page_view for the given tab/page.
 * Call this whenever the active tab changes.
 * @param {string} tab - e.g. 'home', 'quiz'
 * @param {string} [title] - optional human-readable page title
 */
export const trackPageView = (tab, title) => {
  const pageTitle = title ?? `VoteMap — ${tab.charAt(0).toUpperCase() + tab.slice(1)}`;
  gtag('event', 'page_view', {
    page_title: pageTitle,
    page_location: `${typeof window !== 'undefined' ? window.location.origin : ''}/#${tab}`,
    app: 'votemap',
  });
};

export const Analytics = Object.freeze({
  tabChange:           (tab)           => { trackEvent('tab_change', { tab }); trackPageView(tab); },
  ctaClick:            (label)         => trackEvent('cta_click',              { label }),
  journeyNodeComplete: (nodeIndex)     => trackEvent('journey_node_complete',  { node_index: nodeIndex }),
  quizComplete:        (level, score)  => trackEvent('quiz_complete',          { level, score }),
  mythBusted:          (mythId)        => trackEvent('myth_busted',            { myth_id: mythId }),
  chatMessageSent:     (length)        => trackEvent('chat_message_sent',      { message_length: length }),
  evmVoted:            ()              => trackEvent('evm_voted'),
  checklistUpdated:    (pct)           => trackEvent('checklist_updated',      { readiness_pct: pct }),
  timelineViewed:      (phase)         => trackEvent('timeline_viewed',        { phase }),
});
