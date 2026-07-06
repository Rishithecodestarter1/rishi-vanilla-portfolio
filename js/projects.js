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

window.renderSocialLinks = renderSocialLinks;
window.renderSkills = renderSkills;
