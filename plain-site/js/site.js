// Lo-Ellen Robotics: every script for the whole site.
// Each part checks that its section is on the page before doing anything,
// so one file works for every page.
'use strict';

// ---- from src/components/Nav.astro ----
{
  var header = document.querySelector(".site-header");
  var toggle = header.querySelector(".menu-toggle");
  var menu = header.querySelector(".menu");
  var outside = () => [document.querySelector("main"), document.querySelector("footer")];
  if (header.hasAttribute("data-over-hero")) {
  	const update = () => header.toggleAttribute("data-solid", window.scrollY > 24 || header.hasAttribute("data-open"));
  	update();
  	window.addEventListener("scroll", update, { passive: true });
  }
  var setOpen = (open) => {
  	toggle.setAttribute("aria-expanded", String(open));
  	toggle.querySelector(".menu-toggle-text").textContent = open ? "Close" : "Menu";
  	header.toggleAttribute("data-open", open);
  	if (header.hasAttribute("data-over-hero")) header.toggleAttribute("data-solid", open || window.scrollY > 24);
  	document.documentElement.style.overflow = open ? "hidden" : "";
  	outside().forEach((el) => el?.toggleAttribute("inert", open));
  	if (open) menu.querySelector("a")?.focus();
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => {
  	if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
  	if (e.key === "Escape" && header.hasAttribute("data-open")) {
  		setOpen(false);
  		toggle.focus();
  	}
  });
  window.matchMedia("(min-width: 52.01rem)").addEventListener("change", (e) => {
  	if (e.matches) setOpen(false);
  });
}

// ---- from src/components/Hero.astro ----
{
  var HOLD = 6500;
  var FADE = 2400;
  var wait = (ms) => new Promise((r) => setTimeout(r, ms));
  var pageLoaded = new Promise((r) => document.readyState === "complete" ? r(null) : addEventListener("load", r, { once: true }));
  async function run() {
  	const base = document.querySelector(".hero-photo");
  	const template = document.querySelector("[data-hero-slides]");
  	const target = document.querySelector("[data-hero-slides-target]");
  	const caption = document.querySelector("[data-hero-caption]");
  	if (!base || !template || !target || !caption || !template.content.childElementCount) return;
  	const baseCaption = caption.textContent ?? "";
  	const setCaption = async (text) => {
  		caption.classList.add("is-changing");
  		await wait(600);
  		caption.textContent = text;
  		caption.classList.remove("is-changing");
  	};
  	await Promise.all([pageLoaded, wait(2e3)]);
  	base.classList.add("is-settled");
  	target.append(template.content.cloneNode(true));
  	const slides = [...target.querySelectorAll(".slide")];
  	if ((await Promise.all(slides.map((s) => s.querySelector("img").decode().then(() => true, () => false)))).includes(false)) return;
  	await wait(4500);
  	for (const [i, slide] of slides.entries()) {
  		slide.classList.add("is-in");
  		setCaption(slide.dataset.caption ?? "");
  		if (i > 0) setTimeout(() => slides[i - 1].classList.remove("is-in"), FADE);
  		await wait(HOLD);
  	}
  	slides.at(-1).classList.remove("is-in");
  	setCaption(baseCaption);
  	setTimeout(() => target.replaceChildren(), 2500);
  }
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) run();
}

// ---- from src/components/LogoViewer.astro ----
{
  var dialog = document.querySelector(".logo-viewer");
  if (dialog) {
  	const img = dialog.querySelector(".big");
  	const name = dialog.querySelector(".name");
  	const note = dialog.querySelector(".note");
  	const navBtns = dialog.querySelectorAll(".nav-btn");
  	let list = [];
  	let index = 0;
  	let opener = null;
  	const show = (i) => {
  		index = (i + list.length) % list.length;
  		const t = list[index];
  		img.src = t.dataset.full ?? "";
  		img.alt = `${t.dataset.name} logo`;
  		name.textContent = t.dataset.name ?? "";
  		const count = list.length > 1 ? `${index + 1} of ${list.length}` : "";
  		note.textContent = [t.dataset.note, count].filter(Boolean).join(", ");
  	};
  	document.addEventListener("click", (e) => {
  		const tile = e.target.closest("[data-logo-open]");
  		if (!tile) return;
  		list = [...(tile.closest("[data-logo-group]") ?? document).querySelectorAll("[data-logo-open]")];
  		navBtns.forEach((b) => b.hidden = list.length < 2);
  		show(list.indexOf(tile));
  		opener = tile;
  		dialog.showModal();
  	});
  	navBtns.forEach((b) => b.addEventListener("click", () => show(index + Number(b.dataset.step))));
  	dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  	dialog.addEventListener("click", (e) => {
  		if (e.target === dialog) dialog.close();
  	});
  	dialog.addEventListener("keydown", (e) => {
  		if (list.length < 2) return;
  		if (e.key === "ArrowRight") show(index + 1);
  		if (e.key === "ArrowLeft") show(index - 1);
  	});
  	dialog.addEventListener("close", () => opener?.focus());
  }
}

// ---- from src/lib/motion.ts ----
{
  var reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /** Fade/slide elements marked [data-reveal] in once, the first time they scroll into view. */
  function initReveal() {
  	const items = document.querySelectorAll("[data-reveal]");
  	if (reduceMotion() || !("IntersectionObserver" in window)) {
  		items.forEach((el) => el.classList.add("is-visible"));
  		return;
  	}
  	const io = new IntersectionObserver((entries) => {
  		for (const entry of entries) {
  			if (!entry.isIntersecting) continue;
  			entry.target.classList.add("is-visible");
  			io.unobserve(entry.target);
  		}
  	}, { rootMargin: "0px 0px -10% 0px" });
  	items.forEach((el) => io.observe(el));
  }
  /**
  * Count numbers marked [data-count-to] up once when they appear.
  * The real number is always in the HTML, so screen readers and no-JS visitors get it.
  */
  function initCountUp() {
  	const items = document.querySelectorAll("[data-count-to]");
  	if (reduceMotion() || !("IntersectionObserver" in window)) return;
  	const run = (el) => {
  		const to = Number(el.dataset.countTo);
  		const from = Number(el.dataset.countFrom ?? 0);
  		const duration = 1400;
  		const start = performance.now();
  		const tick = (now) => {
  			const t = Math.min((now - start) / duration, 1);
  			const eased = 1 - Math.pow(1 - t, 3);
  			el.textContent = String(Math.round(from + (to - from) * eased));
  			if (t < 1) requestAnimationFrame(tick);
  		};
  		requestAnimationFrame(tick);
  	};
  	const io = new IntersectionObserver((entries) => {
  		for (const entry of entries) {
  			if (!entry.isIntersecting) continue;
  			run(entry.target);
  			io.unobserve(entry.target);
  		}
  	}, { threshold: .6 });
  	items.forEach((el) => io.observe(el));
  }
  
  
  function initTabs() {
  	document.querySelectorAll("[data-tabs]").forEach((root) => {
  		const tabs = [...root.querySelectorAll("[role=\"tab\"]")];
  		const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")));
  		const select = (index, focus = false) => {
  			tabs.forEach((tab, i) => {
  				const on = i === index;
  				tab.setAttribute("aria-selected", String(on));
  				tab.tabIndex = on ? 0 : -1;
  				panels[i].classList.toggle("is-active", on);
  				panels[i].toggleAttribute("inert", !on);
  			});
  			if (focus) tabs[index].focus();
  		};
  		panels.forEach((panel, i) => {
  			panel.querySelector("[data-tab-next]")?.addEventListener("click", () => {
  				const next = (i + 1) % tabs.length;
  				select(next);
  				panels[next].querySelector("[data-tab-next]")?.focus();
  			});
  		});
  		tabs.forEach((tab, i) => {
  			tab.addEventListener("click", () => select(i));
  			tab.addEventListener("keydown", (e) => {
  				const last = tabs.length - 1;
  				const next = e.key === "ArrowRight" || e.key === "ArrowDown" ? i === last ? 0 : i + 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? i === 0 ? last : i - 1 : e.key === "Home" ? 0 : e.key === "End" ? last : null;
  				if (next === null) return;
  				e.preventDefault();
  				select(next, true);
  			});
  		});
  		root.classList.add("tabs-ready");
  		select(0);
  	});
  }
  
  
  initTabs();
  initReveal();
  initCountUp();
}

// ---- from src/components/EditBuild.astro ----
{
  var video = document.querySelector("[data-edit-clip]");
  var button = document.querySelector("[data-edit-clip-toggle]");
  if (video && button) {
  	const label = button.querySelector("[data-label]");
  	let userPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  	const sync = () => {
  		const playing = !video.paused;
  		label.textContent = playing ? "Pause video" : "Play video";
  	};
  	video.addEventListener("play", sync);
  	video.addEventListener("pause", sync);
  	button.addEventListener("click", () => {
  		if (video.paused) {
  			userPaused = false;
  			video.play().catch(() => {});
  		} else {
  			userPaused = true;
  			video.pause();
  		}
  	});
  	new IntersectionObserver(([entry]) => {
  		if (entry.isIntersecting && !userPaused) video.play().catch(() => {});
  		else if (!entry.isIntersecting) video.pause();
  	}, { threshold: .4 }).observe(video);
  }
}

// ---- from src/components/Timeline.astro ----
{
  document.querySelectorAll("[data-tl-track]").forEach((track) => {
  	const section = track.closest("section");
  	const prev = section.querySelector("[data-tl-prev]");
  	const next = section.querySelector("[data-tl-next]");
  	const step = () => Math.max(track.clientWidth * .8, 260);
  	const update = () => {
  		prev.disabled = track.scrollLeft <= 4;
  		next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  	};
  	prev.addEventListener("click", () => track.scrollBy({ left: -step() }));
  	next.addEventListener("click", () => track.scrollBy({ left: step() }));
  	track.addEventListener("scroll", update, { passive: true });
  	window.addEventListener("resize", update);
  	update();
  });
}
