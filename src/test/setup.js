// Vitest setup — polyfills for jsdom environment
import '@testing-library/jest-dom';
import React from 'react';

// Ensure React is globally available for components that rely on the
// automatic JSX runtime (some esbuild configs fall back to React.createElement)
globalThis.React = React;

// Silence CSS import errors in test env
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => { },
    removeListener: () => { },
    addEventListener: () => { },
    removeEventListener: () => { },
    dispatchEvent: () => false,
  }),
});

// AudioContext stub
global.AudioContext = class {
  createOscillator() { return { connect: () => { }, frequency: { value: 0 }, type: '', start: () => { }, stop: () => { } }; }
  createGain() { return { connect: () => { }, gain: { setValueAtTime: () => { }, exponentialRampToValueAtTime: () => { } } }; }
  get destination() { return {}; }
  get currentTime() { return 0; }
};
global.webkitAudioContext = global.AudioContext;

// IntersectionObserver stub (used by framer-motion internally)
global.IntersectionObserver = class {
  constructor() {}
  observe() {}
  unobserve() {}
  disconnect() {}
};
