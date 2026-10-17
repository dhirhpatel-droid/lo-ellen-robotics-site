// Small, one-time motion helpers. Everything is skipped under prefers-reduced-motion.

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fade/slide elements marked [data-reveal] in once, the first time they scroll into view. */
export function initReveal() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reduceMotion() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  items.forEach((el) => io.observe(el));
}

/**
 * Count numbers marked [data-count-to] up once when they appear.
 * The real number is always in the HTML, so screen readers and no-JS visitors get it.
 */
export function initCountUp() {
  const items = document.querySelectorAll<HTMLElement>('[data-count-to]');
  if (reduceMotion() || !('IntersectionObserver' in window)) return;

  const run = (el: HTMLElement) => {
    const to = Number(el.dataset.countTo);
    const from = Number(el.dataset.countFrom ?? 0);
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(from + (to - from) * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        run(entry.target as HTMLElement);
        io.unobserve(entry.target);
      }
    },
    { threshold: 0.6 },
  );
  items.forEach((el) => io.observe(el));
}
