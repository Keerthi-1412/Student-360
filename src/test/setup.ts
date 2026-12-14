import "@testing-library/jest-dom/vitest";

// jsdom has no scrollTo, so stub it
Object.defineProperty(window, "scrollTo", {
  writable: true,
  value: () => {},
});

// jsdom has no matchMedia, so stub it
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});
