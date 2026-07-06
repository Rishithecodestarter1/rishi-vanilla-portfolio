window.PortfolioUtils = {
  qs(selector, parent = document) {
    return parent.querySelector(selector);
  },

  qsa(selector, parent = document) {
    return Array.from(parent.querySelectorAll(selector));
  },

  createElement(tag, className = "", text = "") {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (text) {
      element.textContent = this.sanitizeText(text);
    }

    return element;
  },

  sanitizeText(value) {
    return String(value ?? "").trim();
  },

  setText(selector, value, parent = document) {
    const element = parent.querySelector(selector);

    if (element) {
      element.textContent = this.sanitizeText(value);
    }
  },

  setAttributes(element, attributes) {
    Object.entries(attributes).forEach(([name, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        element.setAttribute(name, value);
      }
    });
  },

  openExternalLink(element) {
    element.target = "_blank";
    element.rel = "noopener noreferrer";
  },
};
