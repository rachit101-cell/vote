import { describe, it, expect, vi, beforeEach } from 'vitest';
import { trackEvent, trackPageView, Analytics } from '../utils/analytics';

describe('analytics utility', () => {
  beforeEach(() => {
    window.gtag = vi.fn();
  });

  it('trackEvent calls window.gtag with event name and params', () => {
    trackEvent('test_event', { foo: 'bar' });
    expect(window.gtag).toHaveBeenCalledWith('event', 'test_event', { app: 'votemap', foo: 'bar' });
  });

  it('trackEvent is a no-op when window.gtag is unavailable', () => {
    delete window.gtag;
    expect(() => trackEvent('safe_event')).not.toThrow();
  });

  it('Analytics.tabChange fires tab_change event', () => {
    window.gtag = vi.fn();
    Analytics.tabChange('quiz');
    expect(window.gtag).toHaveBeenCalledWith('event', 'tab_change', expect.objectContaining({ tab: 'quiz' }));
  });

  it('Analytics.tabChange also fires page_view event', () => {
    window.gtag = vi.fn();
    Analytics.tabChange('timeline');
    const calls = window.gtag.mock.calls;
    const pageViewCall = calls.find(c => c[1] === 'page_view');
    expect(pageViewCall).toBeTruthy();
  });

  it('Analytics.mythBusted fires myth_busted event', () => {
    window.gtag = vi.fn();
    Analytics.mythBusted('evm-hack');
    expect(window.gtag).toHaveBeenCalledWith('event', 'myth_busted', expect.objectContaining({ myth_id: 'evm-hack' }));
  });

  it('Analytics.quizComplete fires quiz_complete with level and score', () => {
    window.gtag = vi.fn();
    Analytics.quizComplete(2, 6);
    expect(window.gtag).toHaveBeenCalledWith('event', 'quiz_complete', expect.objectContaining({ level: 2, score: 6 }));
  });

  it('Analytics.journeyNodeComplete fires with node_index', () => {
    window.gtag = vi.fn();
    Analytics.journeyNodeComplete(3);
    expect(window.gtag).toHaveBeenCalledWith('event', 'journey_node_complete', expect.objectContaining({ node_index: 3 }));
  });

  it('Analytics.chatMessageSent fires with message_length', () => {
    window.gtag = vi.fn();
    Analytics.chatMessageSent(42);
    expect(window.gtag).toHaveBeenCalledWith('event', 'chat_message_sent', expect.objectContaining({ message_length: 42 }));
  });

  it('Analytics.evmVoted fires evm_voted event', () => {
    window.gtag = vi.fn();
    Analytics.evmVoted();
    expect(window.gtag).toHaveBeenCalledWith('event', 'evm_voted', expect.objectContaining({ app: 'votemap' }));
  });

  it('Analytics.checklistUpdated fires with readiness_pct', () => {
    window.gtag = vi.fn();
    Analytics.checklistUpdated(75);
    expect(window.gtag).toHaveBeenCalledWith('event', 'checklist_updated', expect.objectContaining({ readiness_pct: 75 }));
  });

  it('Analytics.timelineViewed fires with phase', () => {
    window.gtag = vi.fn();
    Analytics.timelineViewed('during');
    expect(window.gtag).toHaveBeenCalledWith('event', 'timeline_viewed', expect.objectContaining({ phase: 'during' }));
  });

  it('trackPageView fires page_view with page_title', () => {
    window.gtag = vi.fn();
    trackPageView('quiz', 'VoteMap — Quiz');
    expect(window.gtag).toHaveBeenCalledWith('event', 'page_view', expect.objectContaining({
      page_title: 'VoteMap — Quiz',
      app: 'votemap',
    }));
  });

  it('trackPageView auto-generates title from tab name when not provided', () => {
    window.gtag = vi.fn();
    trackPageView('journey');
    expect(window.gtag).toHaveBeenCalledWith('event', 'page_view', expect.objectContaining({
      page_title: 'VoteMap — Journey',
    }));
  });

  it('trackPageView is a no-op when gtag unavailable', () => {
    delete window.gtag;
    expect(() => trackPageView('home')).not.toThrow();
  });

  it('Analytics object is frozen', () => {
    expect(Object.isFrozen(Analytics)).toBe(true);
  });
});
