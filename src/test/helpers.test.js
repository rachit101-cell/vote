import { describe, it, expect, vi } from 'vitest';
import { hexToRgba, clamp, calcReadinessPct, sanitiseInput, formatScore } from '../utils/helpers';

describe('hexToRgba', () => {
  it('converts a valid 6-digit hex colour to rgba', () => {
    expect(hexToRgba('#63B3ED', 0.5)).toBe('rgba(99,179,237,0.5)');
  });

  it('converts white (#FFFFFF)', () => {
    expect(hexToRgba('#FFFFFF', 1)).toBe('rgba(255,255,255,1)');
  });

  it('converts black (#000000)', () => {
    expect(hexToRgba('#000000', 0)).toBe('rgba(0,0,0,0)');
  });

  it('converts gold glow colour', () => {
    expect(hexToRgba('#F6AD55', 0.25)).toBe('rgba(246,173,85,0.25)');
  });

  it('returns fallback rgba for empty string', () => {
    expect(hexToRgba('', 0.5)).toBe('rgba(0,0,0,0.5)');
  });

  it('returns fallback rgba for null/undefined input', () => {
    expect(hexToRgba(null, 0.3)).toBe('rgba(0,0,0,0.3)');
    expect(hexToRgba(undefined, 0.3)).toBe('rgba(0,0,0,0.3)');
  });
});

describe('clamp', () => {
  it('returns value when within range', () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it('clamps to min when value is too small', () => {
    expect(clamp(-1, 0, 10)).toBe(0);
  });

  it('clamps to max when value is too large', () => {
    expect(clamp(15, 0, 10)).toBe(10);
  });

  it('returns min when value equals min', () => {
    expect(clamp(0, 0, 10)).toBe(0);
  });

  it('returns max when value equals max', () => {
    expect(clamp(10, 0, 10)).toBe(10);
  });

  it('works with float values', () => {
    expect(clamp(0.5, 0, 1)).toBe(0.5);
    expect(clamp(1.5, 0, 1)).toBe(1);
  });
});

describe('calcReadinessPct', () => {
  it('returns 0 for empty array', () => {
    expect(calcReadinessPct([])).toBe(0);
  });

  it('returns 0 for null/undefined', () => {
    expect(calcReadinessPct(null)).toBe(0);
    expect(calcReadinessPct(undefined)).toBe(0);
  });

  it('returns 100 when all items done', () => {
    const items = [{ done: true }, { done: true }, { done: true }];
    expect(calcReadinessPct(items)).toBe(100);
  });

  it('returns 0 when no items done', () => {
    const items = [{ done: false }, { done: false }];
    expect(calcReadinessPct(items)).toBe(0);
  });

  it('returns 50 when half done', () => {
    const items = [{ done: true }, { done: false }];
    expect(calcReadinessPct(items)).toBe(50);
  });

  it('rounds to nearest integer', () => {
    const items = [{ done: true }, { done: false }, { done: false }];
    expect(calcReadinessPct(items)).toBe(33);
  });

  it('calculates correctly for 8-item checklist', () => {
    const items = Array.from({ length: 8 }, (_, i) => ({ done: i < 6 }));
    expect(calcReadinessPct(items)).toBe(75);
  });
});

describe('sanitiseInput', () => {
  it('trims leading and trailing whitespace', () => {
    expect(sanitiseInput('  hello  ')).toBe('hello');
  });

  it('strips HTML tags', () => {
    expect(sanitiseInput('<script>alert(1)</script>hello')).toBe('hello');
  });

  it('strips nested HTML', () => {
    expect(sanitiseInput('<b>bold</b> text')).toBe('bold text');
  });

  it('enforces default max length of 2000', () => {
    const long = 'a'.repeat(3000);
    expect(sanitiseInput(long).length).toBe(2000);
  });

  it('enforces custom max length', () => {
    expect(sanitiseInput('hello world', 5)).toBe('hello');
  });

  it('returns empty string for non-string input', () => {
    expect(sanitiseInput(null)).toBe('');
    expect(sanitiseInput(42)).toBe('');
    expect(sanitiseInput(undefined)).toBe('');
  });

  it('preserves normal text unchanged', () => {
    const text = 'How do I register to vote?';
    expect(sanitiseInput(text)).toBe(text);
  });
});

describe('formatScore', () => {
  it('formats 3/4 as 75%', () => {
    expect(formatScore(3, 4)).toBe('75%');
  });

  it('formats 8/8 as 100%', () => {
    expect(formatScore(8, 8)).toBe('100%');
  });

  it('formats 0/8 as 0%', () => {
    expect(formatScore(0, 8)).toBe('0%');
  });

  it('returns 0% when total is 0 to avoid division by zero', () => {
    expect(formatScore(0, 0)).toBe('0%');
  });

  it('rounds correctly', () => {
    expect(formatScore(1, 3)).toBe('33%');
    expect(formatScore(2, 3)).toBe('67%');
  });
});
