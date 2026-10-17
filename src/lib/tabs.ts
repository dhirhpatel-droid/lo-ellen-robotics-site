// Accessible tabs: any element with [data-tabs] containing role="tab" buttons
// (each with aria-controls pointing at its panel). Without JavaScript every panel
// stays visible as a plain list, so nothing is lost.
// Panels crossfade: the CSS stacks them in one spot and fades the .is-active one in;
// inactive panels are made inert so keyboard and screen-reader users skip them.

export function initTabs() {
  document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
    const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')!)!);

    const select = (index: number, focus = false) => {
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        panels[i].classList.toggle('is-active', on);
        panels[i].toggleAttribute('inert', !on);
      });
      if (focus) tabs[index].focus();
    };

    // Optional "Next" buttons inside panels step through the tabs in order.
    panels.forEach((panel, i) => {
      panel.querySelector('[data-tab-next]')?.addEventListener('click', () => {
        const next = (i + 1) % tabs.length;
        select(next);
        panels[next].querySelector<HTMLElement>('[data-tab-next]')?.focus();
      });
    });

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', (e) => {
        const last = tabs.length - 1;
        const next =
          e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i === last ? 0 : i + 1)
          : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i === 0 ? last : i - 1)
          : e.key === 'Home' ? 0
          : e.key === 'End' ? last
          : null;
        if (next === null) return;
        e.preventDefault();
        select(next, true);
      });
    });

    root.classList.add('tabs-ready');
    select(0);
  });
}
