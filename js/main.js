(function () {
  "use strict";

  const root = document.documentElement;
  const THEME_KEY = "tp-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  (function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) {
      root.setAttribute("data-theme", saved);
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.setAttribute("data-theme", prefersDark ? "dark" : "light");
    }
  })();

  document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        const current = root.getAttribute("data-theme");
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }

    const burger = document.querySelector(".nav__burger");
    const links = document.querySelector(".nav__links");
    if (burger && links) {
      burger.addEventListener("click", function () {
        const open = links.classList.toggle("is-open");
        burger.setAttribute("aria-expanded", String(open));
      });
      links.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          links.classList.remove("is-open");
          burger.setAttribute("aria-expanded", "false");
        });
      });
    }

    document.querySelectorAll(".copy-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const block = btn.closest(".code-block");
        const codeEl = block ? block.querySelector("code") : null;
        if (!codeEl) return;

        const text = codeEl.innerText;
        const done = function () {
          const label = btn.querySelector(".copy-btn__label");
          btn.classList.add("is-copied");
          if (label) label.textContent = "¡Copiado!";
          setTimeout(function () {
            btn.classList.remove("is-copied");
            if (label) label.textContent = "Copiar";
          }, 1600);
        };

        function fallbackCopy() {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); done(); } catch (e) {}
          document.body.removeChild(ta);
        }

        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(done).catch(fallbackCopy);
        } else {
          fallbackCopy();
        }
      });
    });

    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealEls.length) {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute("data-delay") || 0;
            entry.target.style.animationDelay = delay + "ms";
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }

    const progress = document.querySelector(".progress-bar");
    const toTop = document.querySelector(".to-top");

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const pct = height > 0 ? (scrollTop / height) * 100 : 0;
      if (progress) progress.style.width = pct + "%";
      if (toTop) toTop.classList.toggle("is-visible", scrollTop > 600);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const tocLinks = document.querySelectorAll(".toc a");
    if (tocLinks.length && "IntersectionObserver" in window) {
      const map = {};
      tocLinks.forEach(function (link) {
        const id = link.getAttribute("href");
        if (id && id.startsWith("#")) map[id.slice(1)] = link;
      });

      const spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            tocLinks.forEach(function (l) { l.classList.remove("is-active"); });
            const active = map[entry.target.id];
            if (active) active.classList.add("is-active");
          }
        });
      }, { rootMargin: "-40% 0px -55% 0px" });

      Object.keys(map).forEach(function (id) {
        const el = document.getElementById(id);
        if (el) spy.observe(el);
      });
    }
  });
})();
