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
    anchor.textContent = link.icon || link.label;
    anchor.setAttribute("aria-label", link.label);
    anchor.title = link.label;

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

    if (service.icon) {
      const icon = document.createElement("span");
      icon.className = "card-icon";
      icon.textContent = service.icon;
      icon.setAttribute("aria-hidden", "true");
      card.appendChild(icon);
    }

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

    if (certification.category) {
      const category = createBadge(certification.category, "category-badge");
      card.appendChild(category);
    }

    if (certification.file) {
      const link = document.createElement("a");
      link.className = "secondary-button";
      link.href = certification.file;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.dataset.checkFile = "";
      link.dataset.missingText = "Certificate File To Be Added";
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

function getStatusClass(status) {
  const lower = status.toLowerCase();
  return lower.includes("planned") || lower.includes("progress")
    ? "status-badge status-planned"
    : "status-badge status-completed";
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.dataset.category = project.category;

  const badgeRow = document.createElement("div");
  badgeRow.className = "badge-row";
  badgeRow.append(createBadge(project.status, getStatusClass(project.status)));
  badgeRow.append(createBadge(project.category, "category-badge"));

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.className = "project-summary";
  description.textContent = project.description;

  const techList = document.createElement("div");
  techList.className = "tech-list";
  techList.setAttribute("aria-label", `${project.title} technology stack`);
  project.techStack.forEach((tech) => techList.appendChild(createBadge(tech)));

  const learningTitle = document.createElement("h4");
  learningTitle.textContent = "Learning points";
  const learningList = createList(project.learningPoints);

  const actions = document.createElement("div");
  actions.className = "project-card-actions";

  if (project.github) {
    const github = document.createElement("a");
    github.className = "secondary-button";
    github.href = project.github;
    github.target = "_blank";
    github.rel = "noopener noreferrer";
    github.textContent = "GitHub";
    actions.appendChild(github);
  } else {
    const githubFallback = document.createElement("span");
    githubFallback.className = "coming-soon";
    githubFallback.textContent = project.githubLabel || "GitHub Coming Soon";
    actions.appendChild(githubFallback);
  }

  if (project.liveDemo) {
    const liveDemo = document.createElement("a");
    liveDemo.className = "primary-button";
    liveDemo.href = project.liveDemo;
    liveDemo.target = "_blank";
    liveDemo.rel = "noopener noreferrer";
    liveDemo.textContent = project.liveLabel && project.liveLabel !== "Live Demo Coming Soon" ? project.liveLabel : "Live Demo";
    actions.appendChild(liveDemo);
  } else {
    const liveFallback = document.createElement("span");
    liveFallback.className = "coming-soon";
    liveFallback.textContent = project.liveLabel || "Live Demo Coming Soon";
    actions.appendChild(liveFallback);
  }

  card.append(badgeRow, title, description, techList, learningTitle, learningList, actions);
  return card;
}

function renderProjects(projectsToRender = window.PortfolioData.projects) {
  const grid = document.querySelector("[data-projects-grid]");

  if (!grid) {
    return;
  }

  grid.innerHTML = "";
  projectsToRender.forEach((project) => grid.appendChild(createProjectCard(project)));
}

function projectMatchesSearch(project, keyword) {
  if (!keyword) {
    return true;
  }

  const haystack = [
    project.title,
    project.category,
    project.status,
    project.description,
    ...project.techStack,
    ...project.learningPoints,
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
      countLabel.textContent = `Showing ${filteredProjects.length} of ${projects.length} projects`;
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
window.renderServices = renderServices;
window.renderCertifications = renderCertifications;
window.renderProjects = renderProjects;
window.initProjectFilters = initProjectFilters;
