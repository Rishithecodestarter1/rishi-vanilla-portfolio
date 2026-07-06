const THEME_STORAGE_KEY = "rishi-portfolio-theme";

function getPreferredTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  const toggle = document.querySelector("[data-theme-toggle]");
  const toggleText = document.querySelector("[data-theme-toggle-text]");
  const isDark = theme === "dark";

  document.body.classList.toggle("dark-theme", isDark);

  if (toggle) {
    toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  }

  if (toggleText) {
    toggleText.textContent = isDark ? "Light" : "Dark";
  }
}

function initTheme() {
  const toggle = document.querySelector("[data-theme-toggle]");
  const initialTheme = getPreferredTheme();

  applyTheme(initialTheme);

  if (!toggle) {
    return;
  }

  toggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  });
}

window.initTheme = initTheme;
