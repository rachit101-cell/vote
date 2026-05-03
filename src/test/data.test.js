import { describe, it, expect } from 'vitest';
import { NODES }    from '../data/nodes';
import { MYTHS }    from '../data/myths';
import { QUIZ }     from '../data/quiz';
import { TIMELINE } from '../data/timeline';

// ─── DATA INTEGRITY ─────────────────────────────────────────

describe('NODES data', () => {
  it('has exactly 8 nodes', () => {
    expect(NODES).toHaveLength(8);
  });

  it('nodes are indexed 0–7', () => {
    NODES.forEach((n, i) => expect(n.index).toBe(i));
  });

  it('every node has steps and failureScenarios', () => {
    NODES.forEach((n) => {
      expect(Array.isArray(n.steps)).toBe(true);
      expect(n.steps.length).toBeGreaterThan(0);
      expect(Array.isArray(n.failureScenarios)).toBe(true);
      expect(n.officialLink).toMatch(/^https?:\/\//);
    });
  });

  it('is frozen', () => {
    expect(Object.isFrozen(NODES)).toBe(true);
    NODES.forEach(n => {
      expect(Object.isFrozen(n)).toBe(true);
      expect(Object.isFrozen(n.steps)).toBe(true);
      expect(Object.isFrozen(n.failureScenarios)).toBe(true);
    });
  });
});

describe('MYTHS data', () => {
  it('has exactly 10 myths', () => {
    expect(MYTHS).toHaveLength(10);
  });

  it('every myth has myth + fact + source', () => {
    MYTHS.forEach((m) => {
      expect(m.myth.length).toBeGreaterThan(10);
      expect(m.fact.length).toBeGreaterThan(10);
      expect(m.source).toMatch(/^https?:\/\//);
      expect(m.sourceLabel.length).toBeGreaterThan(0);
    });
  });

  it('myth IDs are unique', () => {
    const ids = MYTHS.map(m => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('is frozen', () => {
    expect(Object.isFrozen(MYTHS)).toBe(true);
    MYTHS.forEach(m => expect(Object.isFrozen(m)).toBe(true));
  });
});

describe('QUIZ data', () => {
  it('has exactly 4 levels', () => {
    expect(QUIZ).toHaveLength(4);
  });

  it('each level has 8 questions (32 total)', () => {
    const total = QUIZ.reduce((sum, l) => sum + l.questions.length, 0);
    expect(total).toBe(32);
    QUIZ.forEach(l => expect(l.questions).toHaveLength(8));
  });

  it('every question has 4 options and a valid answer index', () => {
    QUIZ.forEach(level => {
      level.questions.forEach(q => {
        expect(q.options).toHaveLength(4);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThanOrEqual(3);
        expect(q.explanation.length).toBeGreaterThan(0);
      });
    });
  });

  it('question IDs are unique across all levels', () => {
    const ids = QUIZ.flatMap(l => l.questions.map(q => q.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('is frozen', () => {
    expect(Object.isFrozen(QUIZ)).toBe(true);
    QUIZ.forEach(l => {
      expect(Object.isFrozen(l)).toBe(true);
      expect(Object.isFrozen(l.questions)).toBe(true);
    });
  });
});

describe('TIMELINE data', () => {
  it('has exactly 3 phases', () => {
    expect(TIMELINE).toHaveLength(3);
  });

  it('phases are before / during / after', () => {
    const phases = TIMELINE.map(t => t.phase);
    expect(phases).toEqual(['before', 'during', 'after']);
  });

  it('every phase has at least 3 events', () => {
    TIMELINE.forEach(p => {
      expect(p.events.length).toBeGreaterThanOrEqual(3);
      p.events.forEach(ev => {
        expect(ev.title.length).toBeGreaterThan(0);
        expect(ev.when.length).toBeGreaterThan(0);
        expect(ev.description.length).toBeGreaterThan(0);
      });
    });
  });

  it('is frozen', () => {
    expect(Object.isFrozen(TIMELINE)).toBe(true);
    TIMELINE.forEach(p => {
      expect(Object.isFrozen(p)).toBe(true);
      expect(Object.isFrozen(p.events)).toBe(true);
    });
  });
});
