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

export const Analytics = Object.freeze({
  tabChange:           (tab)      => trackEvent('tab_change',             { tab }),
  ctaClick:            (label)    => trackEvent('cta_click',              { label }),
  journeyNodeComplete: (nodeIndex) => trackEvent('journey_node_complete',  { node_index: nodeIndex }),
  quizComplete:        (level, score) => trackEvent('quiz_complete',       { level, score }),
  mythBusted:          (mythId)   => trackEvent('myth_busted',            { myth_id: mythId }),
  chatMessageSent:     (length)   => trackEvent('chat_message_sent',      { message_length: length }),
  evmVoted:            ()         => trackEvent('evm_voted'),
  checklistUpdated:    (pct)      => trackEvent('checklist_updated',      { readiness_pct: pct }),
  timelineViewed:      (phase)    => trackEvent('timeline_viewed',        { phase }),
});
