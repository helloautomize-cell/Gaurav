/**
 * Small runtime that lets each page's interactive code run inside React safely.
 * Every listener, timer, observer and animation frame created by a page is
 * tracked, so it is removed when the visitor navigates to another page.
 */
type AnyFn = (...args: never[]) => unknown;

export function createRuntime() {
  const cleanups: Array<() => void> = [];
  let alive = true;

  const on = (target: EventTarget, type: string, fn: EventListenerOrEventListenerObject, opts?: boolean | AddEventListenerOptions) => {
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  };

  const doc = new Proxy(document, {
    get(t, p) {
      if (p === "addEventListener") return (type: string, fn: EventListenerOrEventListenerObject, opts?: boolean | AddEventListenerOptions) => on(t, type, fn, opts);
      const v = Reflect.get(t, p, t);
      return typeof v === "function" ? (v as AnyFn).bind(t) : v;
    },
  });

  const raf = (cb: FrameRequestCallback) => (alive ? window.requestAnimationFrame(cb) : 0);
  const st = (cb: () => void, ms?: number) => {
    const id = window.setTimeout(() => alive && cb(), ms);
    cleanups.push(() => window.clearTimeout(id));
    return id;
  };
  const si = (cb: () => void, ms?: number) => {
    const id = window.setInterval(cb, ms);
    cleanups.push(() => window.clearInterval(id));
    return id;
  };
  class IO extends window.IntersectionObserver {
    constructor(cb: IntersectionObserverCallback, opts?: IntersectionObserverInit) {
      super(cb, opts);
      cleanups.push(() => this.disconnect());
    }
  }
  const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-jbm").trim() || "monospace";

  return {
    doc,
    onWindow: (type: string, fn: EventListenerOrEventListenerObject, opts?: boolean | AddEventListenerOptions) => on(window, type, fn, opts),
    raf,
    setTimeout: st,
    setInterval: si,
    IO,
    monoFont: `${mono}, monospace`,
    cleanup: () => {
      alive = false;
      cleanups.splice(0).forEach((f) => f());
    },
  };
}
