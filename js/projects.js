const SOCIAL_SVGS = {
  github:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05A9.35 9.35 0 0 1 12 6.8c.85 0 1.7.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.81-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>',
  mail:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
};

function createBadge(text, className = "tech-badge") {
  const badge = document.createElement("span");
  badge.className = className;
  badge.textContent = text;
  return badge;
}

function renderSocialLinks() {
  const { socialLinks } = window.PortfolioData;
  const container = document.querySelector("[data-social-links]");
  if (!container) return;

  container.innerHTML = "";

  socialLinks.forEach((link) => {
    const anchor = document.createElement("a");
    anchor.className = "social-link-pill";
    anchor.href = link.href;
    anchor.setAttribute("aria-label", link.label);

    if (link.external) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }

    const iconWrap = document.createElement("span");
    iconWrap.innerHTML = SOCIAL_SVGS[link.iconName] || "";
    const labelSpan = document.createElement("span");
    labelSpan.textContent = link.label;

    anchor.append(iconWrap.firstElementChild || document.createTextNode(""), labelSpan);
    container.appendChild(anchor);
  });
}

function renderSkills() {
  const { skills } = window.PortfolioData;
  const grid = document.querySelector("[data-skills-grid]");
  if (!grid) return;

  grid.innerHTML = "";

  skills.forEach((group) => {
    const card = document.createElement("article");
    card.className = "skill-group";

    const title = document.createElement("h3");
    title.textContent = group.group;

    const list = document.createElement("ul");
    list.className = "skill-items";
    group.items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });

    card.append(title, list);
    grid.appendChild(card);
  });
}

function renderCertifications() {
  const { certifications } = window.PortfolioData;
  const list = document.querySelector("[data-certifications-grid]");
  if (!list) return;

  list.innerHTML = "";

  certifications.forEach((cert) => {
    const row = document.createElement("article");
    row.className = "certificate-row";

    const info = document.createElement("div");
    info.className = "certificate-info";

    const title = document.createElement("h4");
    title.textContent = cert.title;

    const issuer = document.createElement("p");
    issuer.textContent = `${cert.issuer} · ${cert.category}`;

    info.append(title, issuer);

    const link = document.createElement("a");
    link.className = "text-action-link";
    link.href = cert.file;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View credential";

    row.append(info, link);
    list.appendChild(row);
  });
}

function getStatusClass(status) {
  const lower = status.toLowerCase();
  return lower.includes("planned") || lower.includes("progress") || lower.includes("build")
    ? "status-badge status-planned"
    : "status-badge status-completed";
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = project.featured ? "project-card project-card-featured" : "project-card";
  card.dataset.category = project.category;

  const top = document.createElement("div");
  top.className = "project-card-top";

  const metaLeft = document.createElement("div");
  metaLeft.className = "project-meta-left";
  metaLeft.append(createBadge(project.status, getStatusClass(project.status)));

  const category = document.createElement("span");
  category.className = "category-text mono";
  category.textContent = project.category;

  top.append(metaLeft, category);

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.className = "project-summary";
  description.textContent = project.description;

  card.append(top, title, description);

  if (project.engineeringNote) {
    const note = document.createElement("p");
    note.className = "project-highlights";
    note.textContent = project.engineeringNote;
    card.appendChild(note);
  }

  const techList = document.createElement("div");
  techList.className = "tech-list";
  techList.setAttribute("aria-label", `${project.title} technology stack`);
  project.techStack.forEach((tech) => techList.appendChild(createBadge(tech, "tech-badge mono")));

  const actions = document.createElement("div");
  actions.className = "project-card-actions";

  const links = document.createElement("div");
  links.className = "project-links";

  if (project.github) {
    const github = document.createElement("a");
    github.className = "text-action-link";
    github.href = project.github;
    github.target = "_blank";
    github.rel = "noopener noreferrer";
    github.textContent = "GitHub Repo ↗";
    links.appendChild(github);
  } else {
    const fallback = document.createElement("span");
    fallback.className = "status-note mono";
    fallback.textContent = project.githubLabel || "Private Repo";
    links.appendChild(fallback);
  }

  if (project.liveDemo) {
    const live = document.createElement("a");
    live.className = "text-action-link";
    live.href = project.liveDemo;
    live.target = "_blank";
    live.rel = "noopener noreferrer";
    live.textContent = `${project.liveLabel || "Live Demo"} ↗`;
    links.appendChild(live);
  }

  actions.appendChild(links);

  if (!project.liveDemo && project.liveLabel) {
    const statusNote = document.createElement("span");
    statusNote.className = "status-note mono";
    statusNote.textContent = project.liveLabel;
    actions.appendChild(statusNote);
  }

  card.append(techList, actions);
  return card;
}

function renderProjects(projectsToRender = window.PortfolioData.projects) {
  const grid = document.querySelector("[data-projects-grid]");
  if (!grid) return;

  grid.innerHTML = "";
  projectsToRender.forEach((project) => grid.appendChild(createProjectCard(project)));
}

function projectMatchesSearch(project, keyword) {
  if (!keyword) return true;

  const haystack = [
    project.title,
    project.category,
    project.status,
    project.description,
    project.engineeringNote || "",
    ...project.techStack,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(keyword.toLowerCase());
}

function initProjectFilters() {
  const { projects } = window.PortfolioData;
  const filterContainer = document.querySelector("[data-filter-buttons]");
  const searchInput = document.querySelector("[data-project-search]");
  const countLabel = document.querySelector("[data-project-count]");
  const emptyState = document.querySelector("[data-project-empty]");
  const categories = ["All", "Full Stack", "Backend", "Frontend", "QA"];
  let activeCategory = "All";

  if (!filterContainer || !searchInput) {
    renderProjects(projects);
    return;
  }

  function updateProjects() {
    const keyword = searchInput.value.trim();
    const filteredProjects = projects.filter((project) => {
      const matchesCategory = activeCategory === "All" || project.category === activeCategory;
      return matchesCategory && projectMatchesSearch(project, keyword);
    });

    renderProjects(filteredProjects);

    if (countLabel) {
      countLabel.textContent = `${filteredProjects.length}/${projects.length} shown`;
    }

    if (emptyState) {
      emptyState.hidden = filteredProjects.length > 0;
    }
  }

  filterContainer.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.className = "filter-button";
    button.type = "button";
    button.textContent = category;
    button.setAttribute("aria-pressed", category === activeCategory ? "true" : "false");

    if (category === activeCategory) {
      button.classList.add("is-active");
    }

    button.addEventListener("click", () => {
      activeCategory = category;

      filterContainer.querySelectorAll(".filter-button").forEach((filterButton) => {
        const isActive = filterButton.textContent === activeCategory;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      updateProjects();
    });

    filterContainer.appendChild(button);
  });

  searchInput.addEventListener("input", updateProjects);
  updateProjects();
}

window.renderSocialLinks = renderSocialLinks;
window.renderSkills = renderSkills;
window.renderCertifications = renderCertifications;
window.renderProjects = renderProjects;
window.initProjectFilters = initProjectFilters;
