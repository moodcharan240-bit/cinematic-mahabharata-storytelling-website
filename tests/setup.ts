class IO { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } }
(globalThis as any).IntersectionObserver = IO;
(globalThis as any).ResizeObserver = IO;
window.matchMedia = window.matchMedia || ((q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null, dispatchEvent: () => false } as any));
window.scrollTo = (() => {}) as any;
Element.prototype.scrollIntoView = () => {};
HTMLCanvasElement.prototype.getContext = (() => new Proxy({}, { get: () => () => ({ addColorStop() {} }) })) as any;
sessionStorage.setItem("mu-loaded", "1");
