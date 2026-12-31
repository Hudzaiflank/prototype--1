const $ = (id) => document.getElementById(id);
const cards = [...$("deck").children];
const LAST = cards.length + 1; // 0 = pembuka, 1..7 = kartu, 8 = semua di tangan
const start = $("startBtn");
let step = 0;
let allRead = false;

const show = (next, focus = true) => {
  step = Math.max(0, Math.min(LAST, next));
  document.body.dataset.step = step;
  document.body.style.setProperty("--step", step);
  cards.forEach((card, i) => {
    const n = i + 1;
    card.dataset.state = n === step ? "open" : n < step ? "done" : "waiting";
    card.style.setProperty("--off", i - 3);
    card.style.setProperty("--tilt", `${[0, 1.1, -1.3, 2][Math.min(Math.max(n - step, 0), 3)]}deg`);
    $("marks").children[i].className = n === step ? "now" : n < step ? "read" : "";
    card.style.zIndex = cards.length - i;
    card.style.removeProperty("--drag");
    card.inert = n !== step;
  });
  const end = step === LAST;
  if (end) allRead = true;
  $("intro").inert = step !== 0;
  $("ready").hidden = !end;
  start.hidden = !end;
  start.classList.toggle("is-disabled", !allRead);
  start.setAttribute("aria-disabled", String(!allRead));
  $("next").hidden = end;
  $("next").textContent =
    step === 0 ? "Buka kartu pertama" : step === cards.length || allRead ? "Lihat semua" : "Lanjut";
  $("prev").textContent = end ? "Baca ulang" : "Kembali";
  $("count").textContent = step > 0 && !end ? `${step} dari ${cards.length}` : "";
  if (focus) (end ? $("ready") : step ? cards[step - 1] : $("intro")).querySelector("h1, h2").focus({ preventScroll: true });
};

// Setelah semua pernah dibaca, kartu yang dibuka lagi langsung kembali ke tangan.
const forward = () => show(allRead && step > 0 ? LAST : step + 1);
const back = () => {
  if (step === LAST) {
    allRead = false;
    return show(1);
  }
  show(step - 1);
};
$("next").addEventListener("click", forward);
$("prev").addEventListener("click", back);
$("deck").addEventListener("click", () => step === 0 && forward());
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" && step < LAST) forward();
  if (e.key === "ArrowLeft" && step > 0 && step < LAST) back();
});

// Geser kartu ke kiri untuk lanjut, ke kanan untuk kembali.
for (const card of cards) {
  let from = null;
  const release = (e) => {
    if (from === null) return;
    const moved = e.type === "pointerup" ? e.clientX - from : 0;
    from = null;
    card.classList.remove("held");
    card.style.removeProperty("--drag");
    if (moved < -70) forward();
    else if (moved > 70) back();
  };
  card.addEventListener("pointerdown", (e) => {
    if (e.button || e.target.closest("button")) return;
    from = e.clientX;
    card.setPointerCapture(e.pointerId);
  });
  card.addEventListener("pointermove", (e) => {
    if (from === null) return;
    card.classList.add("held");
    card.style.setProperty("--drag", `${e.clientX - from}px`);
  });
  card.addEventListener("pointerup", release);
  card.addEventListener("pointercancel", release);
}

// Kartu 3: lihat bedanya layar teman dan layar guru
$("view").addEventListener("click", (e) => {
  const view = e.target.closest("button")?.dataset.view;
  if (!view) return;
  $("view").dataset.view = view;
  $("view").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === view));
  $("author").textContent = view === "guru" ? "Guru melihat: ditulis Fajar" : "Teman melihat: penulis rahasia";
});

cards.forEach((card, i) => {
  const li = document.createElement("li");
  li.style.setProperty("--off", i - 3);
  li.style.setProperty("--n", i);
  const button = document.createElement("button");
  button.type = "button";
  button.className = card.classList[1];
  const scene = card.querySelector(".scene");
  const art = document.createElement("span");
  art.className = "art";
  art.append(scene.querySelector(".pip").cloneNode(true), scene.querySelector("svg").cloneNode(true));
  const title = document.createElement("span");
  title.textContent = card.querySelector("h2").textContent;
  button.append(art, title);
  button.addEventListener("click", () => show(i + 1));
  li.append(button);
  $("hand").append(li);
});

// Di dalam aplikasi, RulesPage.jsx menangani klik ini lebih dulu.
start.addEventListener("click", (e) => start.classList.contains("is-disabled") && e.preventDefault());

show(0, false);
