const state = {
  activeFile: "html",
  openTabs: ["html"],
  previewMode: false,
  activePanel: "files",
  theme: localStorage.getItem("portfolio-theme") || "dark"
};

const elements = {
  fileList: document.getElementById("file-list"),
  mobileNav: document.getElementById("mobile-nav"),
  editor: document.getElementById("editor"),
  tabs: document.getElementById("tabs"),
  breadcrumbs: document.getElementById("breadcrumbs"),
  themeToggle: document.getElementById("theme-toggle"),
  previewToggle: document.getElementById("preview-toggle"),
  explorerToggle: document.getElementById("explorer-toggle"),
  commandOpen: document.getElementById("command-open"),
  commandPalette: document.getElementById("command-palette"),
  commandInput: document.getElementById("command-input"),
  commandResults: document.getElementById("command-results"),
  searchInput: document.getElementById("search-input"),
  searchResults: document.getElementById("search-results"),
  gitList: document.getElementById("git-list"),
  terminalPanel: document.getElementById("terminal-panel"),
  terminalToggle: document.getElementById("terminal-toggle"),
  terminalOutput: document.getElementById("terminal-output"),
  terminalForm: document.getElementById("terminal-form"),
  terminalInput: document.getElementById("terminal-input"),
  statusFile: document.getElementById("status-file"),
  statusPosition: document.getElementById("status-position"),
  statusLanguage: document.getElementById("status-language")
};

const baseFiles = [
  {
    id: "html",
    name: "index.html",
    icon: "bi-filetype-html",
    language: "HTML",
    path: ["portfolio", "src", "index.html"],
    renderer: renderHome
  },
  {
    id: "about",
    name: "about.md",
    icon: "bi-markdown",
    language: "Markdown",
    path: ["portfolio", "docs", "about.md"],
    renderer: renderAbout
  },
  {
    id: "css",
    name: "style.css",
    icon: "bi-filetype-css",
    language: "CSS",
    path: ["portfolio", "src", "style.css"],
    renderer: renderSkills
  },
  {
    id: "js",
    name: "script.js",
    icon: "bi-filetype-js",
    language: "JavaScript",
    path: ["portfolio", "src", "script.js"],
    renderer: renderExperience
  },
  {
    id: "projects",
    name: "projects.json",
    icon: "bi-braces",
    language: "JSON",
    path: ["portfolio", "data", "projects.json"],
    renderer: renderProjects
  },
  {
    id: "contact",
    name: "contact.tsx",
    icon: "bi-person-lines-fill",
    language: "TypeScript React",
    path: ["portfolio", "src", "contact.tsx"],
    renderer: renderContact
  }
];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getProjectFiles() {
  return portfolio.projects.map(project => ({
    id: `project-${project.id}`,
    name: `project-${project.id}.md`,
    icon: "bi-file-earmark-code",
    language: "Markdown",
    path: ["portfolio", "projects", `project-${project.id}.md`],
    renderer: () => renderProjectDetail(project)
  }));
}

function getFiles() {
  return [...baseFiles, ...getProjectFiles()];
}

function getFile(id) {
  return getFiles().find(file => file.id === id) || baseFiles[0];
}

function renderLines(lines) {
  return lines.map((line, index) => `
    <div class="line">
      <div class="number">${index + 1}</div>
      <div class="code">${line}</div>
    </div>
  `).join("");
}

function renderEditorShell(content, modeLabel = state.previewMode ? "Preview" : "Código") {
  return `
    <div class="editor-toolbar">
      <span class="mode-pill">
        <i class="bi ${state.previewMode ? "bi-eye" : "bi-code-slash"}" aria-hidden="true"></i>
        ${modeLabel}
      </span>
      <span class="mode-pill">Ctrl + K abre comandos</span>
    </div>
    ${content}
  `;
}

function renderHome() {
  if (state.previewMode) {
    const links = portfolio.links.map(link => `
      <a class="action-link" href="${link.href}" target="_blank" rel="noreferrer">
        <i class="bi ${link.icon}" aria-hidden="true"></i>
        ${link.label}
      </a>
    `).join("");

    return renderEditorShell(`
      <section class="section" id="html">
        <div class="hero">
          <div class="eyebrow">${portfolio.role}</div>
          <h1><span class="typing-line" id="typing-title"></span></h1>
          <p>${portfolio.intro}</p>
          <div class="hero-actions">${links}</div>
          <div class="inline-terminal" aria-label="Terminal do portfólio">
            <div class="terminal-line">> npm run portfolio</div>
            <div class="terminal-line">> carregando experiência criativa...</div>
            <div class="terminal-line">> bem-vindo, developer<span class="cursor" aria-hidden="true"></span></div>
          </div>
        </div>
      </section>
    `);
  }

  return renderEditorShell(renderLines([
    `<span class="gray">&lt;main class="portfolio"&gt;</span>`,
    `  <span class="gray">&lt;h1&gt;</span>${portfolio.headline} <span class="blue">${portfolio.name}</span><span class="gray">&lt;/h1&gt;</span>`,
    `  <span class="gray">&lt;p&gt;</span>${portfolio.intro}<span class="gray">&lt;/p&gt;</span>`,
    `  <span class="gray">&lt;button&gt;</span>Abrir Command Palette<span class="gray">&lt;/button&gt;</span>`,
    `<span class="gray">&lt;/main&gt;</span>`
  ]), "Código");
}

function renderAbout() {
  const lines = [
    `<span class="gray"># Sobre mim</span>`,
    "",
    `Sou <span class="blue">${portfolio.name}</span>, <span class="green-text">${portfolio.role}</span>.`,
    "",
    "Gosto de construir produtos digitais com visual bem resolvido, boa experiência de uso e uma base de código fácil de evoluir.",
    "",
    "Este portfólio simula um editor de código para mostrar minhas informações de forma mais interativa e memorável."
  ];

  return renderEditorShell(renderLines(lines), "Markdown");
}

function renderSkills() {
  const lines = [];

  Object.entries(portfolio.skills).forEach(([group, skills], groupIndex, groups) => {
    lines.push(`<span class="${groupIndex === 0 ? "blue" : "purple"}">${group}</span> {`);

    skills.forEach(skill => {
      lines.push(`  <span class="green-text">${escapeHtml(skill)}</span>;`);
    });

    lines.push("}");

    if (groupIndex < groups.length - 1) {
      lines.push("");
    }
  });

  return renderEditorShell(renderLines(lines), "CSS");
}

function renderExperience() {
  const lines = [
    "{",
    `  <span class="blue">"experience"</span>: [`
  ];

  portfolio.experience.forEach((item, index) => {
    const comma = index === portfolio.experience.length - 1 ? "" : ",";

    lines.push("    {");
    lines.push(`      <span class="green-text">"role"</span>: <span class="orange">"${escapeHtml(item.role)}"</span>,`);
    lines.push(`      <span class="green-text">"company"</span>: <span class="orange">"${escapeHtml(item.company)}"</span>,`);
    lines.push(`      <span class="green-text">"period"</span>: <span class="yellow-text">"${escapeHtml(item.period)}"</span>,`);
    lines.push(`      <span class="green-text">"summary"</span>: <span class="orange">"${escapeHtml(item.summary)}"</span>`);
    lines.push(`    }${comma}`);
  });

  lines.push("  ]");
  lines.push("}");

  return renderEditorShell(renderLines(lines), "JSON");
}

function renderProjects() {
  if (!state.previewMode) {
    const lines = [
      "{",
      `  <span class="blue">"projects"</span>: [`
    ];

    portfolio.projects.forEach((project, index) => {
      const comma = index === portfolio.projects.length - 1 ? "" : ",";
      lines.push("    {");
      lines.push(`      <span class="green-text">"name"</span>: <span class="orange">"${escapeHtml(project.name)}"</span>,`);
      lines.push(`      <span class="green-text">"stack"</span>: <span class="orange">"${escapeHtml(project.stack.join(", "))}"</span>`);
      lines.push(`    }${comma}`);
    });

    lines.push("  ]");
    lines.push("}");

    return renderEditorShell(renderLines(lines), "JSON");
  }

  const cards = portfolio.projects.map(project => {
    const tags = project.stack.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join("");

    return `
      <article class="project-card">
        <h3>${escapeHtml(project.name)}</h3>
        <p>${escapeHtml(project.description)}</p>
        <div class="tags">${tags}</div>
        <div class="card-actions">
          <button class="project-open" type="button" data-project-id="${project.id}">
            <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
            Abrir detalhes
          </button>
          <a href="${project.repo}" target="_blank" rel="noreferrer">Código</a>
        </div>
      </article>
    `;
  }).join("");

  return renderEditorShell(`<div class="project-grid">${cards}</div>`, "Preview");
}

function renderProjectDetail(project) {
  const lines = [
    `<span class="gray"># ${escapeHtml(project.name)}</span>`,
    "",
    escapeHtml(project.description),
    "",
    `<span class="purple">Stack:</span> ${project.stack.map(escapeHtml).join(", ")}`,
    "",
    `<span class="green-text">Demo:</span> ${escapeHtml(project.demo)}`,
    `<span class="green-text">Código:</span> ${escapeHtml(project.repo)}`
  ];

  if (!state.previewMode) {
    return renderEditorShell(renderLines(lines), "Markdown");
  }

  const tags = project.stack.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join("");

  return renderEditorShell(`
    <div class="preview-panel">
      <h3>${escapeHtml(project.name)}</h3>
      <p>${escapeHtml(project.description)}</p>
      <div class="tags">${tags}</div>
      <div class="card-actions">
        <a href="${project.demo}" target="_blank" rel="noreferrer">Demo</a>
        <a href="${project.repo}" target="_blank" rel="noreferrer">Código</a>
      </div>
    </div>
  `, "Preview");
}

function renderContact() {
  if (!state.previewMode) {
    return renderEditorShell(renderLines([
      `<span class="purple">export default function</span> <span class="blue">Contact</span>() {`,
      `  <span class="green-text">return</span> <span class="orange">"Vamos conversar sobre seu próximo projeto."</span>;`,
      "}"
    ]), "TSX");
  }

  const cards = portfolio.contact.map(item => `
    <article class="contact-card">
      <h3><i class="bi ${item.icon}" aria-hidden="true"></i> ${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.value)}</p>
      <a href="${item.href}" target="_blank" rel="noreferrer">Abrir contato</a>
    </article>
  `).join("");

  return renderEditorShell(`<div class="contact-grid">${cards}</div>`, "Preview");
}

function renderFileList() {
  elements.fileList.innerHTML = baseFiles.map(file => `
    <button class="file ${file.id === state.activeFile ? "active" : ""}" type="button" data-target="${file.id}" aria-label="Abrir ${file.name}">
      <i class="bi ${file.icon}" aria-hidden="true"></i>
      <span>${file.name}</span>
    </button>
  `).join("");

  elements.mobileNav.innerHTML = baseFiles.map(file => `
    <button class="mobile-nav-button ${file.id === state.activeFile ? "active" : ""}" type="button" data-target="${file.id}" aria-label="Abrir ${file.name}">
      <i class="bi ${file.icon}" aria-hidden="true"></i>
      <span>${file.name.split(".")[0]}</span>
    </button>
  `).join("");
}

function renderGitPanel() {
  elements.gitList.innerHTML = portfolio.git.map(item => `
    <div class="git-item">
      <span class="git-badge">${item.status}</span>
      <div>
        <strong>${escapeHtml(item.file)}</strong>
        <span>${escapeHtml(item.description)}</span>
      </div>
    </div>
  `).join("");
}

function renderTabs() {
  elements.tabs.innerHTML = state.openTabs.map(id => {
    const file = getFile(id);
    const isActive = file.id === state.activeFile;
    const isPinned = file.id === "html";

    return `
      <button class="tab ${isActive ? "active" : ""} ${isPinned ? "pinned" : ""}" type="button" role="tab" aria-selected="${isActive}" data-tab-target="${file.id}">
        <i class="bi ${file.icon}" aria-hidden="true"></i>
        <span class="tab-name">${file.name}</span>
        <span class="tab-close" role="button" tabindex="0" data-close-tab="${file.id}" aria-label="Fechar ${file.name}">
          <i class="bi bi-x" aria-hidden="true"></i>
        </span>
      </button>
    `;
  }).join("");
}

function renderBreadcrumbs(file) {
  elements.breadcrumbs.innerHTML = file.path.map((part, index) => `
    <span>${escapeHtml(part)}</span>${index < file.path.length - 1 ? "<span>/</span>" : ""}
  `).join("");
}

function updateStatus(file) {
  elements.statusFile.textContent = file.name;
  elements.statusLanguage.textContent = file.language;
  elements.statusPosition.textContent = `Ln 1, Col ${Math.max(1, file.name.length)}`;
}

function updateActivityPanel(panel) {
  state.activePanel = panel;
  document.querySelectorAll("[data-activity]").forEach(button => {
    button.classList.toggle("active", button.dataset.activity === panel);
  });
  document.querySelectorAll("[data-panel]").forEach(sidePanel => {
    sidePanel.classList.toggle("active", sidePanel.dataset.panel === panel);
  });
  document.body.classList.remove("explorer-collapsed");
}

function setTheme(theme) {
  const nextTheme = theme || "dark";
  document.body.classList.remove("theme-light", "theme-dracula", "theme-monokai", "theme-nord");

  if (nextTheme !== "dark") {
    document.body.classList.add(`theme-${nextTheme}`);
  }

  state.theme = nextTheme;
  localStorage.setItem("portfolio-theme", nextTheme);
  updateThemeIcon();
}

function updateThemeIcon() {
  const icons = {
    dark: "bi-moon-stars",
    light: "bi-sun",
    dracula: "bi-stars",
    monokai: "bi-palette",
    nord: "bi-snow"
  };

  elements.themeToggle.innerHTML = `<i class="bi ${icons[state.theme] || icons.dark}" aria-hidden="true"></i>`;
}

function cycleTheme() {
  const themes = ["dark", "light", "dracula", "monokai", "nord"];
  const currentIndex = themes.indexOf(state.theme);
  setTheme(themes[(currentIndex + 1) % themes.length]);
}

function openFile(id) {
  const file = getFile(id);

  if (!state.openTabs.includes(file.id)) {
    state.openTabs.push(file.id);
  }

  state.activeFile = file.id;
  render();
  logTerminal(`open ${file.name}`);
}

function closeTab(id) {
  if (id === "html") {
    return;
  }

  const tabIndex = state.openTabs.indexOf(id);
  state.openTabs = state.openTabs.filter(tabId => tabId !== id);

  if (state.activeFile === id) {
    state.activeFile = state.openTabs[Math.max(0, tabIndex - 1)] || "html";
  }

  render();
}

function togglePreview() {
  state.previewMode = !state.previewMode;
  elements.previewToggle.classList.toggle("active", state.previewMode);
  render();
}

function animateEditor(fileId) {
  if (!window.gsap) {
    return;
  }

  gsap.from("#editor > *", {
    opacity: 0,
    y: 14,
    duration: .35,
    ease: "power2.out"
  });

  if (fileId === "html" && state.previewMode) {
    typeHeroTitle();
  }
}

function typeHeroTitle() {
  const target = document.getElementById("typing-title");

  if (!target) {
    return;
  }

  const text = `${portfolio.headline} ${portfolio.name}`;
  target.textContent = "";

  let index = 0;
  const interval = window.setInterval(() => {
    target.textContent = text.slice(0, index);
    index += 1;

    if (index > text.length) {
      window.clearInterval(interval);
    }
  }, 32);
}

function render() {
  const file = getFile(state.activeFile);

  elements.editor.innerHTML = file.renderer();
  renderFileList();
  renderTabs();
  renderBreadcrumbs(file);
  renderGitPanel();
  updateStatus(file);
  animateEditor(file.id);
  elements.editor.scrollTop = 0;
}

function getSearchItems() {
  const files = getFiles().map(file => ({
    type: "Arquivo",
    title: file.name,
    detail: file.path.join(" / "),
    action: () => openFile(file.id),
    icon: file.icon
  }));

  const skills = Object.entries(portfolio.skills).flatMap(([group, skillsGroup]) => skillsGroup.map(skill => ({
    type: "Skill",
    title: skill,
    detail: group,
    action: () => openFile("css"),
    icon: "bi-lightning-charge"
  })));

  const projects = portfolio.projects.map(project => ({
    type: "Projeto",
    title: project.name,
    detail: project.description,
    action: () => openFile(`project-${project.id}`),
    icon: "bi-kanban"
  }));

  return [...files, ...skills, ...projects];
}

function renderSearch(query = "") {
  const normalized = query.trim().toLowerCase();
  const items = getSearchItems().filter(item => {
    const haystack = `${item.type} ${item.title} ${item.detail}`.toLowerCase();
    return !normalized || haystack.includes(normalized);
  });

  elements.searchResults.innerHTML = items.slice(0, 12).map((item, index) => `
    <button class="search-result" type="button" data-search-index="${index}">
      <strong><i class="bi ${item.icon}" aria-hidden="true"></i> ${escapeHtml(item.title)}</strong>
      <span>${escapeHtml(item.type)} · ${escapeHtml(item.detail)}</span>
    </button>
  `).join("");

  elements.searchResults.querySelectorAll("[data-search-index]").forEach(button => {
    button.addEventListener("click", () => {
      items[Number(button.dataset.searchIndex)].action();
    });
  });
}

function getCommands() {
  const fileCommands = getFiles().map(file => ({
    label: `Abrir ${file.name}`,
    icon: file.icon,
    keywords: file.name,
    run: () => openFile(file.id)
  }));

  return [
    ...fileCommands,
    { label: "Alternar preview", icon: "bi-eye", keywords: "preview código", run: togglePreview },
    { label: "Focar busca", icon: "bi-search", keywords: "search buscar", run: () => focusSearch() },
    { label: "Mostrar Explorer", icon: "bi-files", keywords: "explorer files", run: () => updateActivityPanel("files") },
    { label: "Mostrar Git", icon: "bi-git", keywords: "source control git", run: () => updateActivityPanel("git") },
    { label: "Tema Dark", icon: "bi-moon-stars", keywords: "theme dark", run: () => setTheme("dark") },
    { label: "Tema Light+", icon: "bi-sun", keywords: "theme light", run: () => setTheme("light") },
    { label: "Tema Dracula", icon: "bi-stars", keywords: "theme dracula", run: () => setTheme("dracula") },
    { label: "Tema Monokai", icon: "bi-palette", keywords: "theme monokai", run: () => setTheme("monokai") },
    { label: "Tema Nord", icon: "bi-snow", keywords: "theme nord", run: () => setTheme("nord") },
    { label: "Recolher Explorer", icon: "bi-layout-sidebar-inset", keywords: "collapse sidebar", run: () => document.body.classList.toggle("explorer-collapsed") },
    { label: "Limpar terminal", icon: "bi-terminal", keywords: "clear terminal", run: () => clearTerminal() }
  ];
}

function openCommandPalette() {
  elements.commandPalette.classList.add("open");
  elements.commandPalette.setAttribute("aria-hidden", "false");
  elements.commandInput.value = "";
  renderCommandResults();
  window.setTimeout(() => elements.commandInput.focus(), 0);
}

function closeCommandPalette() {
  elements.commandPalette.classList.remove("open");
  elements.commandPalette.setAttribute("aria-hidden", "true");
}

function renderCommandResults() {
  const query = elements.commandInput.value.trim().toLowerCase();
  const commands = getCommands().filter(command => {
    const haystack = `${command.label} ${command.keywords}`.toLowerCase();
    return !query || haystack.includes(query);
  });

  elements.commandResults.innerHTML = commands.slice(0, 10).map((command, index) => `
    <button class="command-item ${index === 0 ? "active" : ""}" type="button" data-command-index="${index}">
      <i class="bi ${command.icon}" aria-hidden="true"></i>
      ${escapeHtml(command.label)}
    </button>
  `).join("");

  elements.commandResults.querySelectorAll("[data-command-index]").forEach(button => {
    button.addEventListener("click", () => {
      commands[Number(button.dataset.commandIndex)].run();
      closeCommandPalette();
    });
  });
}

function runFirstCommandResult() {
  const first = elements.commandResults.querySelector("[data-command-index]");

  if (first) {
    first.click();
  }
}

function logTerminal(text) {
  const line = document.createElement("div");
  line.textContent = `> ${text}`;
  elements.terminalOutput.appendChild(line);
  elements.terminalOutput.scrollTop = elements.terminalOutput.scrollHeight;
}

function clearTerminal() {
  elements.terminalOutput.innerHTML = "";
  logTerminal("terminal limpo");
}

function runTerminalCommand(rawCommand) {
  const command = rawCommand.trim().toLowerCase();

  if (!command) {
    return;
  }

  logTerminal(command);

  if (command === "help") {
    logTerminal("comandos: help, open projects, open contact, open git, theme dark/light/dracula/monokai/nord, preview, clear");
    return;
  }

  if (command.startsWith("open ")) {
    const target = command.replace("open ", "");

    if (target === "git") {
      updateActivityPanel("git");
      logTerminal("source control aberto");
      return;
    }

    const file = getFiles().find(item => item.id.includes(target) || item.name.toLowerCase().includes(target));

    if (file) {
      openFile(file.id);
      return;
    }

    logTerminal("arquivo não encontrado");
    return;
  }

  if (command.startsWith("theme ")) {
    const theme = command.replace("theme ", "");
    setTheme(theme);
    logTerminal(`tema aplicado: ${theme}`);
    return;
  }

  if (command === "preview") {
    togglePreview();
    logTerminal(state.previewMode ? "preview ativado" : "modo código ativado");
    return;
  }

  if (command === "clear") {
    clearTerminal();
    return;
  }

  logTerminal("comando não reconhecido. tente: help");
}

function focusSearch() {
  updateActivityPanel("search");
  renderSearch(elements.searchInput.value);
  window.setTimeout(() => elements.searchInput.focus(), 0);
}

function setupEvents() {
  document.addEventListener("click", event => {
    const closeButton = event.target.closest("[data-close-tab]");
    const tabButton = event.target.closest("[data-tab-target]");
    const fileButton = event.target.closest("[data-target]");
    const activityButton = event.target.closest("[data-activity]");
    const commandButton = event.target.closest("[data-command]");
    const projectButton = event.target.closest("[data-project-id]");

    if (closeButton) {
      event.stopPropagation();
      closeTab(closeButton.dataset.closeTab);
      return;
    }

    if (tabButton) {
      openFile(tabButton.dataset.tabTarget);
      return;
    }

    if (fileButton) {
      openFile(fileButton.dataset.target);
      return;
    }

    if (activityButton) {
      updateActivityPanel(activityButton.dataset.activity);
      return;
    }

    if (commandButton) {
      runTerminalCommand(commandButton.dataset.command);
      return;
    }

    if (projectButton) {
      openFile(`project-${projectButton.dataset.projectId}`);
    }
  });

  document.addEventListener("keydown", event => {
    const isCommandShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";

    if (isCommandShortcut) {
      event.preventDefault();
      openCommandPalette();
      return;
    }

    if (event.key === "Escape") {
      closeCommandPalette();
    }
  });

  elements.commandOpen.addEventListener("click", openCommandPalette);
  elements.themeToggle.addEventListener("click", cycleTheme);
  elements.previewToggle.addEventListener("click", togglePreview);
  elements.explorerToggle.addEventListener("click", () => document.body.classList.toggle("explorer-collapsed"));
  elements.terminalToggle.addEventListener("click", () => document.body.classList.toggle("terminal-collapsed"));

  elements.commandPalette.addEventListener("click", event => {
    if (event.target === elements.commandPalette) {
      closeCommandPalette();
    }
  });

  elements.commandInput.addEventListener("input", renderCommandResults);
  elements.commandInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      runFirstCommandResult();
    }
  });

  elements.searchInput.addEventListener("input", () => renderSearch(elements.searchInput.value));

  elements.terminalForm.addEventListener("submit", event => {
    event.preventDefault();
    runTerminalCommand(elements.terminalInput.value);
    elements.terminalInput.value = "";
  });
}

function setupInitialAnimations() {
  if (!window.gsap) {
    return;
  }

  gsap.from(".explorer", {
    x: -80,
    opacity: 0,
    duration: .7,
    ease: "power2.out"
  });

  gsap.from(".content", {
    opacity: 0,
    duration: .7,
    delay: .2
  });
}

setTheme(state.theme);
setupEvents();
renderSearch();
render();
logTerminal("portfolio iniciado");
logTerminal("digite help para ver comandos");
setupInitialAnimations();