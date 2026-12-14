const STORAGE_KEY = "reelist-library-v3";
const SESSION_KEY = "reelist-session";
const $ = id => document.getElementById(id);
const catalog = [
  ["Series", "Breaking Bad", 2008, "watching", 5,
    "A chemistry teacher with terminal cancer starts making crystal meth with a former student to secure his family's future.",
    "images/posters/breaking-bad.jpg", "images/backdrops/breaking-badwllp.jpg"],
  ["Series", "Stranger Things", 2016, "watching", 4,
    "In a small 1980s town a boy vanishes, and his friends uncover secret experiments and a dark parallel dimension.",
    "images/posters/stranger-things.jpg", "images/backdrops/stranger-things-wllp.jpg"],
  ["Movie", "Inception", 2010, "done", 5,
    "A thief who steals secrets from dreams is offered a way to clear his past: plant an idea instead.",
    "images/posters/inception.jpg", "images/backdrops/inception-wllp.jpg"],
  ["Movie", "Interstellar", 2014, "done", 5,
    "With Earth failing, a former pilot joins a mission through a wormhole to find humanity a new home.",
    "images/posters/interstellar.jpg", "images/backdrops/interstellar-wllp.jpg"],
  ["Movie", "The Dark Knight", 2008, "done", 5,
    "Batman faces the Joker, a chaotic criminal who throws Gotham into turmoil.",
    "images/posters/the-dark-knight.jpg", "images/backdrops/the-dark-knight-wllp.jpg"],
  ["Movie", "Parasite", 2019, "done", 4,
    "A poor family schemes its way into jobs with a wealthy household, and things unravel in darkly funny ways.",
    "images/posters/parasite.jpg", "images/backdrops/parasite-wllp.jpg"],
  ["Series", "Better Call Saul", 2015, "plan", 0,
    "A prequel following small-time lawyer Jimmy McGill as he becomes Saul Goodman.",
    "images/posters/better-call-saul.jpg", "images/backdrops/better-call-saul-wllp.jpg"],
  ["Movie", "Dune", 2021, "plan", 0,
    "Paul Atreides travels to the desert planet Arrakis and is pulled into a fight for its future.",
    "images/posters/dune.jpg", "images/backdrops/dune-wllp.jpg"],
  ["Movie", "Oppenheimer", 2023, "plan", 0,
    "The story of the scientists who built the atomic bomb, and the weight of what they created.",
    "images/posters/oppenheimer.jpg", "images/backdrops/oppenheimer-wllp.jpg"],
  ["Series", "Severance", 2022, "none", 0,
    "Employees agree to separate their work memories from their personal lives, until one starts asking questions.",
    "images/posters/severance.jpg", "images/backdrops/severance-wllp.jpg"],
  ["Series", "Chernobyl", 2019, "none", 0,
    "A dramatization of the 1986 nuclear disaster and the people who fought to contain it.",
    "images/posters/chernobyl.jpg", "images/backdrops/chernobyl-wllp.jpg"],
  ["Series", "The Office", 2005, "none", 0,
    "A mockumentary about the everyday lives of workers at a struggling paper company.",
    "images/posters/the-office.jpg", "images/backdrops/the-office-wllp.jpg"],
  ["Movie", "Pulp Fiction", 1994, "none", 0,
    "Interwoven stories of hitmen, a boxer and a gangster's wife, told out of order.",
    "images/posters/pulp-fiction.jpg", "images/backdrops/pulp-fiction-wllp.jpg"],
  ["Movie", "Spirited Away", 2001, "none", 0,
    "A girl wanders into a world of spirits and must work in a bathhouse to free her parents.",
    "images/posters/spirited-away.jpg", "images/backdrops/spirited-away-wllp.jpg"]
];

const colors = [
  ["#2f4858", "#f3ede0"], ["#8c3b4a", "#fbe8d3"], ["#e9c46a", "#2a2008"], ["#3d5a80", "#e8f0f7"],
  ["#6a4c93", "#f1e9fb"], ["#d9822b", "#2b1503"], ["#2a6f6b", "#e3f5f3"], ["#b5446e", "#fde7ef"]
];

function makeTitle(row, i) {
  const [kind, title, year, status, rating, text, poster, backdrop] = row;
  return {
    title: title,
    year: year,
    kind: kind,
    status: status,
    rating: rating,
    text: text,
    bg: colors[i % colors.length][0],
    fg: colors[i % colors.length][1],
    poster: poster || "",
    backdrop: backdrop || ""
  };
}

const titles = [];
for (let i = 0; i < catalog.length; i++) {
  titles.push(makeTitle(catalog[i], i));
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(titles));
}

function load() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  if (!saved) return;

  for (let savedTitle of saved) {
    const existing = titles.find(t => t.title === savedTitle.title);
    if (existing) {
      const poster = existing.poster;
      const backdrop = existing.backdrop;
      Object.assign(existing, savedTitle);
      existing.poster = poster;
      existing.backdrop = backdrop;
    }
  }
}
load();
function statusLabel(status) {
  switch (status) {
    case "watching": return "Watching";
    case "plan": return "Plan to watch";
    case "done": return "Completed";
    default: return "";
  }
}

function ratingWord(r) {
  if (r >= 5) return "Masterpiece";
  else if (r >= 4) return "Great";
  else if (r >= 3) return "Good";
  else return "";
}

function refresh() {
  if (typeof refreshPage === "function") refreshPage();
}

function setStatus(i, status) {
  titles[i].status = status;
  if (status === "none") titles[i].rating = 0;
  save();
  refresh();
}

function setRating(i, stars) {
  const t = titles[i];
  t.rating = t.rating === stars ? 0 : stars;
  if (t.rating > 0 && t.status === "none") t.status = "done";
  save();
  refresh();
}
function makeCard(t, withQuickAdd) {
  const i = titles.indexOf(t);
  const card = document.createElement("article");
  card.className = "card";

  const poster = document.createElement("button");
  poster.className = "poster";
  poster.setAttribute("data-index", i);
  poster.setAttribute("aria-label", "Open " + t.title);
  poster.style.backgroundColor = t.bg;
  poster.style.color = t.fg;

  if (t.poster) {
    const posterImage = new Image();
    posterImage.onload = () => {
      poster.style.backgroundImage = "url('" + t.poster + "')";
      poster.classList.add("has-img");
    };
    posterImage.src = t.poster;
  }

  const heading = document.createElement("h4");
  heading.textContent = t.title;
  poster.appendChild(heading);

  if (t.status !== "none") {
    const badge = document.createElement("span");
    badge.className = "badge " + t.status;
    badge.textContent = statusLabel(t.status);
    poster.appendChild(badge);
  }

  const meta = document.createElement("p");
  meta.className = "meta";
  meta.textContent = t.kind + " · " + t.year + (t.rating ? "   ★ " + t.rating + "/5" : "");

  card.appendChild(poster);
  card.appendChild(meta);

  if (withQuickAdd) {
    const quick = document.createElement("button");
    quick.className = "quick";
    quick.textContent = "+ Watchlist";
    quick.setAttribute("data-add", i);
    card.appendChild(quick);
  }
  return card;
}
function getSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY)); }
  catch (e) { return null; }
}

function initUserArea() {
  const session = getSession();
  if (!session) return;
  const greeting = document.createElement("span");
  greeting.textContent = "Hi, " + session.name;
  const logout = document.createElement("button");
  logout.className = "btn ghost small";
  logout.textContent = "Log out";
  logout.addEventListener("click", () => {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    location.href = "index.html";
  });
  $("user-area").append(greeting, logout);
}
document.addEventListener("DOMContentLoaded", initUserArea);