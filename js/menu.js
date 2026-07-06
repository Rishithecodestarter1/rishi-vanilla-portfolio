function initMobileMenu() {
  const { qs, qsa } = window.PortfolioUtils;
  const menuButton = qs("[data-menu-toggle]");
  const menu = qs("[data-nav-menu]");
  const navLinks = qsa("[data-nav-link]");

  if (!menuButton || !menu) {
    return;
  }

  function setMenuState(isOpen) {
    menu.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  }

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuState(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      setMenuState(false);
    }
  });
}

window.initMobileMenu = initMobileMenu;
