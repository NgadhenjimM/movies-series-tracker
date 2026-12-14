function refreshPage() {
  const query = $("search").value.trim().toLowerCase();
  const grid = $("discover-grid");
  for (let t of titles) {
    if (t.status !== "none") continue;
    if (!t.title.toLowerCase().includes(query)) continue;
    grid.appendChild(makeCard(t, true));
  }
  if (grid.children.length === 0) grid.textContent = "Nothing to discover with this search.";
}

$("search").addEventListener("input", refreshPage);
attachGrid($("discover-grid"));

document.addEventListener("DOMContentLoaded", refreshPage);