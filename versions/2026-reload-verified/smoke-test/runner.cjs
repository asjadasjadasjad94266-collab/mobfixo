const { JSDOM } = require("/tmp/smoke-deps/node_modules/jsdom");
const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
  url: "http://localhost/", pretendToBeVisual: true,
});
const w = dom.window;
global.window = w; global.document = w.document;
for (const k of Object.getOwnPropertyNames(w)) {
  if (!(k in global)) { try { global[k] = w[k]; } catch {} }
}
global.requestAnimationFrame = (cb) => w.requestAnimationFrame(cb);
global.cancelAnimationFrame = (id) => w.cancelAnimationFrame(id);
w.scrollTo = () => {}; w.confirm = () => true;
w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
class IO { constructor(cb) { this.cb = cb; } observe(el) { setTimeout(() => this.cb([{ target: el, isIntersecting: true, intersectionRatio: 1 }], this), 0); } unobserve() {} disconnect() {} }
global.IntersectionObserver = w.IntersectionObserver = IO;
w.HTMLAnchorElement.prototype.click = function () {};
require("/tmp/smoke/bundle.cjs");
