import { describe, it, expect, vi, beforeEach } from 'vitest';
import { trackEvent, Analytics } from '../utils/analytics';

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

  it('Analytics object is frozen', () => {
    expect(Object.isFrozen(Analytics)).toBe(true);
  });
});
