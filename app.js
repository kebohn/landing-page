// Elemente und aktueller Zustand
const searchInput = document.querySelector("#search");
const favoritesButton = document.querySelector("#favorites");
const syncButton = document.querySelector("#sync");
const statusMessage = document.querySelector("#state");
const accountFilters = document.querySelector("#groups");
const pageGrid = document.querySelector("#pages");
const emptyMessage = document.querySelector("#empty");
const cardTemplate = document.querySelector("#page-card");

let selectedOwner = "";
let favoritesOnly = false;
const favorites = new Set(readStorage("favorites", []));
const pagesByOwner = new Map();
for (const { owner, fallback } of accounts) {
  pagesByOwner.set(
    owner,
    readStorage(
      "pages:" + owner,
      fallback.map((name) => ({ name })),
    ),
  );
}

// Zuerst die gespeicherten Karten zeigen, danach mit GitHub abgleichen.
createAccountFilters();
searchInput.addEventListener("input", render);
favoritesButton.addEventListener("click", () => {
  favoritesOnly = !favoritesOnly;
  favoritesButton.setAttribute("aria-pressed", favoritesOnly);
  render();
});
syncButton.addEventListener("click", refreshPages);
render();
refreshPages();

// Filter und Darstellung
function createAccountFilters() {
  const all = { owner: "", label: "Alle" };
  for (const { owner, label } of [all, ...accounts]) {
    const button = document.createElement("button");
    button.title = owner || "Alle Konten";
    button.dataset.owner = owner;
    button.append(label, document.createElement("small"));
    button.addEventListener("click", () => {
      selectedOwner = owner;
      render();
    });
    accountFilters.append(button);
  }
}

function render() {
  const total = Array.from(pagesByOwner.values()).reduce(
    (count, rows) => count + rows.length,
    0,
  );
  for (const button of accountFilters.children) {
    const owner = button.dataset.owner;
    button.setAttribute("aria-pressed", selectedOwner === owner);
    button.querySelector("small").textContent = owner
      ? pagesByOwner.get(owner).length
      : total;
  }
  pageGrid.replaceChildren();
  const query = searchInput.value.trim().toLowerCase();
  for (const account of accounts) {
    if (selectedOwner && selectedOwner !== account.owner) continue;
    for (const repo of pagesByOwner.get(account.owner)) {
      const page = describePage(account.owner, repo);
      if (favoritesOnly && !favorites.has(page.id)) continue;
      const keywords = [page.title, page.description, page.id, account.label]
        .join(" ")
        .toLowerCase();
      if (keywords.includes(query)) pageGrid.append(createCard(page));
    }
  }
  emptyMessage.hidden = pageGrid.childElementCount > 0;
  if (query) emptyMessage.textContent = "Keine passende Seite gefunden.";
  else if (favoritesOnly)
    emptyMessage.textContent =
      "Markiere eine Seite mit dem Stern, um sie hier zu sehen.";
  else
    emptyMessage.textContent =
      "Keine öffentlichen GitHub Pages für diese Auswahl gefunden.";
}

function describePage(owner, repo) {
  const id = owner + "/" + repo.name;
  const settings = projects[id] || {};
  const host = owner.toLowerCase() + ".github.io";
  const directory =
    repo.name.toLowerCase() === host ? "" : encodeURIComponent(repo.name) + "/";
  return {
    id,
    name: repo.name,
    title: settings.title || repo.name.replace(/[-_]/g, " "),
    description: settings.description || repo.description || "GitHub Pages",
    url: "https://" + host + "/" + directory + (settings.path || ""),
  };
}

function createCard(page) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  const link = card.querySelector(".page-link");
  link.href = page.url;
  link.querySelector("span").textContent = page.title;
  card.querySelector("p").textContent = page.description;
  const repository = card.querySelector(".repo");
  repository.href = "https://github.com/" + page.id;
  repository.append(page.id);
  drawIllustration(card.querySelector("canvas"), page.name);
  const star = card.querySelector(".star");
  star.title = page.title + " als Favorit";
  star.setAttribute("aria-pressed", favorites.has(page.id));
  star.addEventListener("click", () => {
    if (favorites.has(page.id)) favorites.delete(page.id);
    else favorites.add(page.id);
    saveStorage("favorites", [...favorites]);
    star.setAttribute("aria-pressed", favorites.has(page.id));
    if (favoritesOnly) render();
  });
  return card;
}

// GitHub liefert maximal 100 Repositories pro Antwort.
async function fetchPages(owner) {
  const pages = [];
  for (let number = 1; ; number++) {
    const url =
      "https://api.github.com/users/" +
      owner +
      "/repos?per_page=100&page=" +
      number;
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error("GitHub HTTP " + response.status);
    const repos = await response.json();
    if (
      !Array.isArray(repos) ||
      !repos.every((repo) => typeof repo.has_pages === "boolean")
    )
      throw new Error("Ungültige GitHub-Antwort");
    for (const repo of repos) {
      if (!repo.has_pages || repo.private !== false) continue;
      if (owner === "kebohn" && repo.name.toLowerCase() === "landing-page")
        continue;
      pages.push({ name: repo.name, description: repo.description });
    }
    if (repos.length < 100) return pages;
  }
}

// Bei Fehlern bleiben die bisherigen Seiten des betroffenen Kontos sichtbar.
async function refreshPages() {
  syncButton.disabled = true;
  statusMessage.textContent = "GitHub wird abgefragt …";
  const failed = [];
  await Promise.all(
    accounts.map(async ({ owner, label }) => {
      try {
        const pages = await fetchPages(owner);
        pagesByOwner.set(owner, pages);
        saveStorage("pages:" + owner, pages);
      } catch {
        failed.push(label);
      }
    }),
  );
  render();
  statusMessage.textContent = failed.length
    ? "Abgleich fehlgeschlagen für " +
      failed.join(", ") +
      " · Stand eventuell unvollständig"
    : "Mit GitHub abgeglichen · " + accounts.length + " Konten";
  syncButton.disabled = false;
}

// Lokaler Speicher
function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    statusMessage.textContent = "Speichern im Browser nicht möglich";
  }
}
