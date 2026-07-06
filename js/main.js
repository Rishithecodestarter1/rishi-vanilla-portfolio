function setCurrentYear() {
  const year = document.querySelector("[data-current-year]");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
}

function initBackToTop() {
  const button = document.querySelector("[data-back-to-top]");

  if (!button) {
    return;
  }

  window.addEventListener(
    "scroll",
    () => {
      button.classList.toggle("is-visible", window.scrollY > 500);
    },
    { passive: true },
  );

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initActiveNav() {
  const links = Array.from(document.querySelectorAll("[data-nav-link]"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!links.length || !sections.length) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const activeId = `#${entry.target.id}`;
        links.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === activeId);
        });
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
  );

  sections.forEach((section) => observer.observe(section));
}

function initCopyEmail() {
  const button = document.querySelector("[data-copy-email]");
  const email = window.PortfolioData.profile.email;

  if (!button) {
    return;
  }

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      button.textContent = "Copied";
      setTimeout(() => {
        button.textContent = "Copy Email";
      }, 1600);
    } catch (error) {
      window.location.href = `mailto:${email}`;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileMenu();
  renderSocialLinks();
  renderSkills();
  renderServices();
  renderCertifications();
  initProjectFilters();
  renderContactDetails();
  initContactForm();
  initActiveNav();
  initBackToTop();
  initCopyEmail();
  setCurrentYear();
});

window.setCurrentYear = setCurrentYear;
window.initActiveNav = initActiveNav;
window.initBackToTop = initBackToTop;
window.initCopyEmail = initCopyEmail;
