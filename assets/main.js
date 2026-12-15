"use strict";

// The head script restores the saved theme before paint.
const root = document.documentElement;
const themeBtn = document.querySelector("[data-theme-toggle]");

/* Bootstrap components are themed with their own attribute, so keep it in
     step with the site theme. Runs on load and on every toggle. */
function syncBootstrapTheme() {
  const theme = root.dataset.theme === "light" ? "light" : "dark";
  document.querySelectorAll(".bs-scope").forEach(function (scope) {
    scope.setAttribute("data-bs-theme", theme);
  });
}

function paintThemeButton() {
  if (!themeBtn) return;
  const light = root.dataset.theme === "light";
  themeBtn.setAttribute("aria-pressed", String(light));
  themeBtn.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  themeBtn.innerHTML = light ? ICON.moon : ICON.sun;
}

const ICON = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>',
};

if (themeBtn) {
  paintThemeButton();
  syncBootstrapTheme();
  themeBtn.addEventListener("click", function () {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* storage can be blocked; the page still works for this visit */
    }
    paintThemeButton();
    syncBootstrapTheme();
  });
} else {
  syncBootstrapTheme();
}

// Mobile navigation
const head = document.querySelector(".site-head");
const navToggle = document.querySelector("[data-nav-toggle]");

if (head && navToggle) {
  const menu = document.querySelector("#nav-menu");
  if ("popover" in HTMLElement.prototype) {
    const narrow = matchMedia("(max-width: 819px)");
    const adapt = () => {
      if (narrow.matches) menu.setAttribute("popover", "auto");
      else menu.removeAttribute("popover");
    };
    navToggle.setAttribute("popovertarget", menu.id);
    navToggle.removeAttribute("aria-expanded");
    narrow.addEventListener("change", adapt);
    adapt();
  } else {
    navToggle.addEventListener("click", function () {
      const open = head.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    head.addEventListener("click", function (event) {
      if (event.target.closest(".topnav a")) {
        head.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && head.classList.contains("nav-open")) {
        head.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }
}

// Copy buttons on code blocks
document.querySelectorAll(".copy-btn").forEach(function (btn) {
  btn.addEventListener("click", async function () {
    const code = btn.closest(".code").querySelector("pre code");
    const text = code ? code.textContent : "";
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "Copied";
    } catch (e) {
      const range = document.createRange();
      range.selectNodeContents(code);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      btn.textContent = "Selected";
    }
    setTimeout(function () {
      btn.textContent = "Copy";
    }, 1600);
  });
});
