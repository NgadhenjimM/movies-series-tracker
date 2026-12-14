const modal = document.createElement("div");
modal.id = "modal";
modal.innerHTML = `
  <div id="modal-box">
    <div id="modal-hero">
      <button id="close" aria-label="Close">&times;</button>
      <div id="modal-head">
        <div id="modal-thumb"></div>
        <div><h3 id="modal-title"></h3><p id="modal-sub"></p></div>
      </div>
    </div>
    <div id="modal-body">
      <p id="modal-text"></p>
      <a id="trailer" class="btn ghost" target="_blank" rel="noopener">&#9654; Watch trailer</a>
      <p class="lbl">Add to a list</p>
      <div id="status-buttons">
        <button class="choice" data-status="plan">Plan to watch</button>
        <button class="choice" data-status="watching">Watching</button>
        <button class="choice" data-status="done">Completed</button>
        <button class="choice remove" data-status="none">Remove</button>
      </div>
      <p class="lbl">Your rating</p>
      <div id="stars">
        <button class="star" data-star="1" aria-label="1 star">&#9733;</button>
        <button class="star" data-star="2" aria-label="2 stars">&#9733;</button>
        <button class="star" data-star="3" aria-label="3 stars">&#9733;</button>
        <button class="star" data-star="4" aria-label="4 stars">&#9733;</button>
        <button class="star" data-star="5" aria-label="5 stars">&#9733;</button>
      </div>
    </div>
  </div>`;
document.body.appendChild(modal);

let openIndex = null;

function openModal(i) {
  openIndex = i;
  const t = titles[i];

  const hero = $("modal-hero");
  hero.style.backgroundColor = t.bg;
  const heroImage = t.backdrop || t.poster;
  hero.style.backgroundImage = heroImage ? "url('" + heroImage + "')" : "none";

  const thumb = $("modal-thumb");
  thumb.style.backgroundColor = t.bg;
  thumb.style.color = t.fg;
  thumb.style.backgroundImage = "none";
  thumb.textContent = t.title;
  if (t.poster) {
    const thumbImage = new Image();
    thumbImage.onload = () => {
      thumb.style.backgroundImage = "url('" + t.poster + "')";
      thumb.textContent = "";
    };
    thumbImage.src = t.poster;
  }

  $("modal-title").textContent = t.title;
  $("modal-sub").textContent = t.kind + " · " + t.year;
  $("modal-text").textContent = t.text || "No description available yet.";
  $("trailer").setAttribute("href","https://www.youtube.com/results?search_query=" + encodeURIComponent(t.title + " " + t.year + " official trailer"));

  refreshModal();
  modal.classList.add("open");
}

function refreshModal() {
  if (openIndex === null) return;
  const t = titles[openIndex];
  for (let btn of document.querySelectorAll(".choice")) {
    btn.classList.toggle("active", btn.getAttribute("data-status") === t.status);
  }
  for (let star of document.querySelectorAll(".star")) {
    star.classList.toggle("on", Number(star.getAttribute("data-star")) <= t.rating);
  }
}

function closeModal() {
  modal.classList.remove("open");
}

$("status-buttons").addEventListener("click", e => {
  const btn = e.target.closest(".choice");
  if (btn) { setStatus(openIndex, btn.getAttribute("data-status")); refreshModal(); }
});

$("stars").addEventListener("click", e => {
  const btn = e.target.closest(".star");
  if (btn) { setRating(openIndex, Number(btn.getAttribute("data-star"))); refreshModal(); }
});

$("close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); }); 

function attachGrid(grid) {
  grid.addEventListener("click", e => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) { setStatus(Number(addBtn.getAttribute("data-add")), "plan"); return; }
    const openBtn = e.target.closest("[data-index]");
    if (openBtn) openModal(Number(openBtn.getAttribute("data-index")));
  });
}