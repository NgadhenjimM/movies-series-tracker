let filter = "all";

function renderGrid() {
  const query = $("search").value.trim().toLowerCase();
  const grid = $("grid");
  grid.innerHTML = "";
  for (let t of titles) {
    if (t.status === "none") continue;
    if (filter !== "all" && filter !== t.status) continue;
    if (!t.title.toLowerCase().includes(query)) continue;
    grid.appendChild(makeCard(t, false));
  }
  if (grid.children.length === 0) grid.textContent = "Nothing here yet. Add a title from Discover.";
}

function renderTable() {
  const body = $("rated-body");
  body.innerHTML = "";
  for (let t of titles) {
    if (t.rating === 0) continue;
    const row = document.createElement("tr");
    for (let text of [t.title, t.kind, "★ " + t.rating + "/5 " + ratingWord(t.rating)]) {
      const td = document.createElement("td");
      td.textContent = text;
      row.appendChild(td);
    }
    body.appendChild(row);
  }
}

function refreshPage() {
  renderGrid();
  renderTable();
}

const tabs = document.querySelectorAll(".tab");
for (let tab of tabs) {
  tab.addEventListener("click", () => {
    filter = tab.getAttribute("data-filter");
    for (let other of tabs) other.classList.remove("active");
    tab.classList.add("active");
    renderGrid();
  });
}
$("search").addEventListener("input", renderGrid);
attachGrid($("grid"));

document.addEventListener("DOMContentLoaded", refreshPage);