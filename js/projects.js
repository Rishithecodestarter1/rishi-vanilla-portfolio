function createBadge(text, className = "tech-badge") {
  const badge = document.createElement("span");
  badge.className = className;
  badge.textContent = text;
  return badge;
}

function createList(items) {
  const list = document.createElement("ul");

  items.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    list.appendChild(listItem);
  });

  return list;
}

function renderSocialLinks() {
  const { socialLinks } = window.PortfolioData;
  const container = document.querySelector("[data-social-links]");

  if (!container) {
    return;
  }

  container.innerHTML = "";

  socialLinks.forEach((link) => {
    const anchor = document.createElement("a");
    anchor.href = link.href;
    anchor.textContent = link.label;

    if (link.external) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }

    container.appendChild(anchor);
  });
}

function renderSkills() {
  const { skills } = window.PortfolioData;
  const grid = document.querySelector("[data-skills-grid]");

  if (!grid) {
    return;
  }

  grid.innerHTML = "";

  skills.forEach((group) => {
    const card = document.createElement("article");
    card.className = "skill-card";

    const title = document.createElement("h3");
    title.textContent = group.group;

    const status = createBadge(group.status, "status-label");
    const list = createList(group.items);

    card.append(title, status, list);
    grid.appendChild(card);
  });
}

function renderServices() {
  const { services } = window.PortfolioData;
  const grid = document.querySelector("[data-services-grid]");

  if (!grid) {
    return;
  }

  grid.innerHTML = "";

  services.forEach((service) => {
    const card = document.createElement("article");
    card.className = "service-card";

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    card.append(title, description);
    grid.appendChild(card);
  });
}

function renderCertifications() {
  const { certifications } = window.PortfolioData;
  const grid = document.querySelector("[data-certifications-grid]");

  if (!grid) {
    return;
  }

  grid.innerHTML = "";

  certifications.forEach((certification) => {
    const card = document.createElement("article");
    card.className = "certificate-card";

    const title = document.createElement("h3");
    title.textContent = certification.title;

    const issuer = document.createElement("p");
    issuer.textContent = certification.issuer;

    card.append(title, issuer);

    if (certification.file) {
      const link = document.createElement("a");
      link.className = "secondary-button";
      link.href = certification.file;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Open Certificate";
      card.appendChild(link);
    } else {
      const fallback = document.createElement("p");
      fallback.className = "coming-soon";
      fallback.textContent = "Certificate File To Be Added";
      card.appendChild(fallback);
    }

    grid.appendChild(card);
  });
}

window.renderSocialLinks = renderSocialLinks;
window.renderSkills = renderSkills;
window.renderServices = renderServices;
window.renderCertifications = renderCertifications;
