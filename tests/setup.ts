import '@testing-library/jest-dom';

// Mock Web Speech API if not in browser
if (typeof window !== 'undefined') {
  if (!('speechSynthesis' in window)) {
    (window as any).speechSynthesis = {
      speak: () => {},
      cancel: () => {},
      pause: () => {},
      resume: () => {},
      getVoices: () => [],
      speaking: false,
    };
  }
}
