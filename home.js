const sliderTitles = titles.slice(0, 5);
let current = 0;
let timer;

function renderSlider() {
  const slides = $("slides");
  const dots = $("dots");
  slides.innerHTML = "";
  dots.innerHTML = "";

  sliderTitles.forEach((t, i) => {
    const slide = document.createElement("article");
    slide.className = "slide" + (i === current ? " active" : "");
    slide.style.backgroundColor = t.bg;
    const slideImage = t.backdrop || t.poster;
    if (slideImage) {
      slide.style.backgroundImage = "url('" + slideImage + "')";
      slide.classList.add("has-img");
    }

    const text = document.createElement("div");
    text.className = "slide-text";
    const heading = document.createElement("h2");
    heading.textContent = t.title;
    const meta = document.createElement("p");
    meta.className = "slide-meta";
    meta.textContent = t.kind + " · " + t.year;
    const description = document.createElement("p");
    description.textContent = t.text;
    const button = document.createElement("button");
    button.className = "btn";
    button.textContent = "View details";
    button.setAttribute("data-index", titles.indexOf(t));
    text.append(heading, meta, description, button);
    slide.appendChild(text);
    slides.appendChild(slide);

    const dot = document.createElement("button");
    dot.className = "dot" + (i === current ? " active" : "");
    dot.setAttribute("aria-label", "Go to slide " + (i + 1));
    dot.setAttribute("data-slide", i);
    dots.appendChild(dot);
  });
}

function showSlide(i) {
  current = i;
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  for (let k = 0; k < slides.length; k++) {
    slides[k].classList.toggle("active", k === i);
    dots[k].classList.toggle("active", k === i);
  }
}

function nextSlide() {
  if (current < sliderTitles.length - 1) showSlide(current + 1);
  else showSlide(0);
}

function prevSlide() {
  if (current > 0) showSlide(current - 1);
  else showSlide(sliderTitles.length - 1);
}

function restartTimer() {
  clearInterval(timer);
  timer = setInterval(nextSlide, 6000);
}

$("next").addEventListener("click", () => { nextSlide(); restartTimer(); });
$("prev").addEventListener("click", () => { prevSlide(); restartTimer(); });
$("dots").addEventListener("click", e => {
  const dot = e.target.closest("[data-slide]");
  if (dot) { showSlide(Number(dot.getAttribute("data-slide"))); restartTimer(); }
});
$("slides").addEventListener("click", e => {
  const btn = e.target.closest("[data-index]");
  if (btn) openModal(Number(btn.getAttribute("data-index")));
});

function updateStats() {
  let done = 0, plan = 0, sum = 0, rated = 0;
  for (let t of titles) {
    if (t.status === "done") done++;
    if (t.status === "plan") plan++;
    if (t.rating > 0) { sum += t.rating; rated++; }
  }
  $("stat-done").textContent = done;
  $("stat-plan").textContent = plan;
  $("stat-avg").textContent = rated > 0 ? (sum / rated).toFixed(1) : "-";
}

function refreshPage() {
  renderSlider();
  updateStats();
}

document.addEventListener("DOMContentLoaded", () => {
  refreshPage();
  restartTimer();
});
