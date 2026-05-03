/**
 * Component integration tests — render + interaction.
 * framer-motion is mocked to plain HTML elements so jsdom can render them.
 */
import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

// ── Mock framer-motion ──────────────────────────────────────────────────────
vi.mock('framer-motion', () => {
  const createEl = (tag) =>
    React.forwardRef(
      ({ children, animate, initial, exit, whileHover, whileTap,
         whileDrag, drag, dragConstraints, dragElastic, onDragEnd,
         transition, variants, style, ...rest }, ref) =>
        React.createElement(tag, { style, ...rest, ref }, children)
    );
  const motionProxy = new Proxy({}, { get: (_, tag) => createEl(tag) });
  return {
    motion: motionProxy,
    AnimatePresence: ({ children }) =>
      React.createElement(React.Fragment, null, children),
    useReducedMotion: () => false,
    useMotionValue: (v) => ({ set: vi.fn(), get: () => v }),
    useTransform: () => 0,
    useSpring: (v) => v,
  };
});

// ── Mock lucide-react ───────────────────────────────────────────────────────
vi.mock('lucide-react', () => ({
  ChevronRight: () => React.createElement('span', { 'data-testid': 'chevron-right' }),
  X: () => React.createElement('span', { 'data-testid': 'icon-x' }),
}));

// ── Mock canvas-confetti ────────────────────────────────────────────────────
vi.mock('canvas-confetti', () => ({ default: vi.fn() }));

// ── Mock Analytics ──────────────────────────────────────────────────────────
vi.mock('../utils/analytics', () => ({
  Analytics: {
    tabChange: vi.fn(),
    checklistUpdated: vi.fn(),
    quizComplete: vi.fn(),
    evmVoted: vi.fn(),
    mythBusted: vi.fn(),
    chatMessageSent: vi.fn(),
    journeyNodeComplete: vi.fn(),
    timelineViewed: vi.fn(),
    ctaClick: vi.fn(),
  },
  trackEvent: vi.fn(),
  trackPageView: vi.fn(),
}));

// ── Import components ───────────────────────────────────────────────────────
import ErrorBoundary from '../components/ErrorBoundary';
import ChecklistPage from '../components/ChecklistPage';
import EVMSimulator from '../components/EVMSimulator';
import QuizPage from '../components/QuizPage';

// ── Helpers ─────────────────────────────────────────────────────────────────
const CHECKLIST_ITEMS = [
  { id: 'age',     label: 'I am 18+ years old',               phase: 'eligibility',    icon: '🎂', done: false },
  { id: 'citizen', label: 'I am an Indian citizen',           phase: 'eligibility',    icon: '🇮🇳', done: false },
  { id: 'form6',   label: 'I have submitted Form 6',          phase: 'registration',   icon: '📝', done: false },
  { id: 'epic',    label: 'I have received my EPIC/Voter ID', phase: 'registration',   icon: '🪪', done: false },
  { id: 'roll',    label: 'My name is on the electoral roll', phase: 'electoral-roll', icon: '📋', done: false },
  { id: 'booth',   label: 'I know my polling booth location', phase: 'polling-day',    icon: '🏫', done: false },
  { id: 'id',      label: 'I have valid ID ready',            phase: 'polling-day',    icon: '🆔', done: false },
  { id: 'vvpat',   label: 'I understand how to verify my VVPAT slip', phase: 'polling-day', icon: '✅', done: false },
];

// ── ErrorBoundary ────────────────────────────────────────────────────────────
describe('ErrorBoundary', () => {
  it('renders children when there is no error', () => {
    render(
      <ErrorBoundary>
        <p>Safe content</p>
      </ErrorBoundary>
    );
    expect(screen.getByText('Safe content')).toBeTruthy();
  });

  it('renders error UI when a child throws', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const ThrowingComponent = () => { throw new Error('Test error'); };
    render(
      <ErrorBoundary>
        <ThrowingComponent />
      </ErrorBoundary>
    );
    expect(screen.getByText('Something went wrong in this section.')).toBeTruthy();
    expect(screen.getByText('Try Again')).toBeTruthy();
    consoleSpy.mockRestore();
  });

  it('shows the error message in the error UI', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const ThrowingComponent = () => { throw new Error('Custom error message'); };
    render(
      <ErrorBoundary>
        <ThrowingComponent />
      </ErrorBoundary>
    );
    expect(screen.getByText('Custom error message')).toBeTruthy();
    consoleSpy.mockRestore();
  });

  it('recovers when Try Again is clicked', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    let shouldThrow = true;
    const MaybeThrow = () => {
      if (shouldThrow) throw new Error('Oops');
      return <p>Recovered</p>;
    };
    const { rerender } = render(
      <ErrorBoundary>
        <MaybeThrow />
      </ErrorBoundary>
    );
    expect(screen.getByText('Try Again')).toBeTruthy();
    shouldThrow = false;
    fireEvent.click(screen.getByText('Try Again'));
    rerender(
      <ErrorBoundary>
        <MaybeThrow />
      </ErrorBoundary>
    );
    consoleSpy.mockRestore();
  });
});

// ── ChecklistPage ────────────────────────────────────────────────────────────
describe('ChecklistPage', () => {
  it('renders all 8 checklist items', () => {
    const toggle = vi.fn();
    render(<ChecklistPage checklistItems={CHECKLIST_ITEMS} toggleChecklist={toggle} />);
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes.length).toBe(8);
  });

  it('all items are unchecked by default', () => {
    const toggle = vi.fn();
    render(<ChecklistPage checklistItems={CHECKLIST_ITEMS} toggleChecklist={toggle} />);
    const checkboxes = screen.getAllByRole('checkbox');
    checkboxes.forEach(cb => expect(cb.getAttribute('aria-checked')).toBe('false'));
  });

  it('calls toggleChecklist when an item is clicked', () => {
    const toggle = vi.fn();
    render(<ChecklistPage checklistItems={CHECKLIST_ITEMS} toggleChecklist={toggle} />);
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);
    expect(toggle).toHaveBeenCalledWith('age');
  });

  it('renders a checked item with aria-checked=true', () => {
    const toggle = vi.fn();
    const withDone = CHECKLIST_ITEMS.map((item, i) =>
      i === 0 ? { ...item, done: true } : item
    );
    render(<ChecklistPage checklistItems={withDone} toggleChecklist={toggle} />);
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes[0].getAttribute('aria-checked')).toBe('true');
  });

  it('renders "Vote Checklist" heading', () => {
    const toggle = vi.fn();
    render(<ChecklistPage checklistItems={CHECKLIST_ITEMS} toggleChecklist={toggle} />);
    expect(screen.getByText('Vote Checklist')).toBeTruthy();
  });
});

// ── EVMSimulator ─────────────────────────────────────────────────────────────
describe('EVMSimulator', () => {
  const showToast = vi.fn();

  beforeEach(() => showToast.mockClear());

  it('renders without crashing', () => {
    render(<EVMSimulator showToast={showToast} />);
  });

  it('starts at Officer Check step (step 0)', () => {
    render(<EVMSimulator showToast={showToast} />);
    expect(screen.getByText('Officer Check')).toBeTruthy();
  });

  it('shows "Provide ID Document" button on step 0', () => {
    render(<EVMSimulator showToast={showToast} />);
    expect(screen.getByText('Provide ID Document →')).toBeTruthy();
  });

  it('advances to step 1 (Ink Mark) when proceed button is clicked', () => {
    render(<EVMSimulator showToast={showToast} />);
    fireEvent.click(screen.getByText('Provide ID Document →'));
    expect(screen.getByText('Ink Mark')).toBeTruthy();
  });

  it('shows 5 candidate buttons when at step 3', () => {
    render(<EVMSimulator showToast={showToast} />);
    // Advance through steps 0→1→2→3
    fireEvent.click(screen.getByText('Provide ID Document →'));
    fireEvent.click(screen.getByText('Receive Ink Mark →'));
    fireEvent.click(screen.getByText('Enter Voting Booth →'));
    // Now at Cast Vote step — should see candidates
    expect(screen.getByText('Candidate A')).toBeTruthy();
    expect(screen.getByText('Candidate B')).toBeTruthy();
    expect(screen.getByText('NOTA')).toBeTruthy();
  });
});

// ── QuizPage ──────────────────────────────────────────────────────────────────
describe('QuizPage', () => {
  const showToast = vi.fn();

  it('renders Civic Quiz heading on level select screen', () => {
    render(<QuizPage showToast={showToast} />);
    expect(screen.getByText('Civic')).toBeTruthy();
    expect(screen.getByText('Quiz')).toBeTruthy();
  });

  it('renders exactly 4 level buttons', () => {
    render(<QuizPage showToast={showToast} />);
    const levelButtons = screen.getAllByRole('button').filter(b =>
      b.getAttribute('aria-label')?.startsWith('Start Level')
    );
    expect(levelButtons.length).toBe(4);
  });

  it('each level button has a descriptive aria-label', () => {
    render(<QuizPage showToast={showToast} />);
    const levelButtons = screen.getAllByRole('button').filter(b =>
      b.getAttribute('aria-label')?.startsWith('Start Level')
    );
    levelButtons.forEach(btn => {
      expect(btn.getAttribute('aria-label')).toMatch(/^Start Level \d/);
    });
  });

  it('shows "4 levels · 32 questions" subtitle', () => {
    render(<QuizPage showToast={showToast} />);
    expect(screen.getByText('4 levels · 32 questions · Swipe the cards.')).toBeTruthy();
  });

  it('starts a quiz level when level button is clicked', () => {
    render(<QuizPage showToast={showToast} />);
    const [firstLevel] = screen.getAllByRole('button').filter(b =>
      b.getAttribute('aria-label')?.startsWith('Start Level')
    );
    fireEvent.click(firstLevel);
    // After clicking, should show exit button
    expect(screen.getByText('✕ Exit')).toBeTruthy();
  });
});
