// Isi dengan nomor WhatsApp tim, format internasional tanpa tanda plus. Contoh: "6281234567890"
const WHATSAPP = "6281313516935";

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (id) => document.getElementById(id);

// Kartu di hero
const heroCards = [...$("hero-cards").children];
const turn = (card, open) => {
  card.setAttribute("aria-pressed", open);
  card.setAttribute("aria-label", open ? `Isi kartu: ${card.dataset.story}` : "Enggak apa-apa. Balik kartu");
};
for (const card of heroCards) {
  card.innerHTML =
    '<span class="card-inner"><span class="face"><span>Enggak <span class="keep">apa-apa.</span></span></span><span class="face face-story"></span></span>';
  card.querySelector(".face-story").textContent = card.dataset.story;
  turn(card, false);
  card.addEventListener("click", () => turn(card, card.getAttribute("aria-pressed") !== "true"));
}
setTimeout(() => turn(heroCards[1], true), calm ? 0 : 1700);

// 730 siswa: setiap sentuhan membuka satu kelas terdekat.
const STUDENTS = 730;
const CLASSES = 24;
const field = $("students");
field.innerHTML = "<i></i>".repeat(STUDENTS);
const cards = [...field.children];
cards.forEach((c) => c.style.setProperty("--tilt", `${(Math.random() * 14 - 7).toFixed(1)}deg`));
let played = 0;
const report = () => {
  $("field-count").textContent =
    played === CLASSES ? "Semua 24 kelas sudah bermain." : `${played} dari ${CLASSES} kelas sudah bermain.`;
  $("play-class").textContent = played === CLASSES ? "Ulangi dari awal" : "Mainkan satu kelas";
};
const playClass = (origin) => {
  if (played === CLASSES) return;
  const size = Math.round(((played + 1) * STUDENTS) / CLASSES) - Math.round((played * STUDENTS) / CLASSES);
  cards
    .filter((c) => !c.classList.contains("open"))
    .map((c) => [c, Math.hypot(c.offsetLeft - origin.offsetLeft, c.offsetTop - origin.offsetTop)])
    .sort((a, b) => a[1] - b[1])
    .slice(0, size)
    .forEach(([c], i) => {
      c.style.setProperty("--wait", `${i * 14}ms`);
      c.classList.add("open");
    });
  played++;
  report();
};
field.addEventListener("click", (e) => e.target !== field && playClass(e.target));
$("play-class").addEventListener("click", () => {
  if (played === CLASSES) {
    cards.forEach((c) => c.classList.remove("open"));
    played = 0;
    return report();
  }
  const closed = cards.filter((c) => !c.classList.contains("open"));
  playClass(closed[Math.floor(Math.random() * closed.length)]);
});
report();
// Satu kelas terbuka sendiri saat bagian ini pertama terlihat, sebagai contoh.
new IntersectionObserver(
  (entries, observer) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    if (!played) playClass({ offsetLeft: field.offsetLeft + field.offsetWidth * 0.3, offsetTop: field.offsetTop + field.offsetHeight * 0.35 });
  },
  { rootMargin: "0px 0px -45% 0px" },
).observe(field);

// Satu sesi. Aturan acaknya sama dengan aplikasi: tidak ada yang menerima ceritanya sendiri.
const students = [
  ["Raka", "Aku bingung mau lanjut sekolah ke mana."],
  ["Dinda", "Sahabatku tiba-tiba menjauh, aku enggak tahu salahku apa."],
  ["Fajar", "Aku susah tidur kalau besoknya ada ulangan."],
  ["Salsa", "Di rumah aku selalu dibandingin sama kakak."],
];
const table = $("deal-table");
const stories = students.map(([name, text], i) => {
  const make = (className) => {
    const el = document.createElement("div");
    el.className = className;
    el.style.setProperty("--row", i + 1);
    $("rows").append(el);
    return el;
  };
  make("slot");
  make("holder").textContent = name;
  const story = make("story");
  story.innerHTML = '<q></q><span class="author"></span>';
  story.firstChild.textContent = text;
  story.lastChild.textContent = `Ditulis oleh ${name}`;
  return story;
});

const own = [0, 1, 2, 3];
let order = own; // order[penulis] = penerima
let dealt = [1, 3, 0, 2];
const place = (next) => {
  if (next === order) return;
  const before = stories.map((s) => s.offsetTop);
  order = next;
  stories.forEach((s, i) => s.style.setProperty("--row", order[i] + 1));
  if (calm) return;
  stories.forEach((s, i) =>
    s.animate([{ transform: `translateY(${before[i] - s.offsetTop}px)` }, { transform: "none" }], {
      duration: 650,
      easing: "cubic-bezier(.3,.7,.2,1)",
    }),
  );
};
const setStep = (step) => {
  table.dataset.step = step;
  document.querySelectorAll(".steps li").forEach((li) => li.classList.toggle("now", li.dataset.step === step));
  place(step >= 4 ? dealt : own);
};
$("deal").addEventListener("click", () => {
  let next;
  do next = own.map((n) => [Math.random(), n]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  while (next.some((to, from) => to === from || to === dealt[from]));
  dealt = next;
  setStep("4");
  $("deal-status").textContent = students
    .map(([name], to) => `${name} menerima: ${students[order.indexOf(to)][1]}`)
    .join(" ");
});
const stepWatcher = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && setStep(e.target.dataset.step)),
  { rootMargin: matchMedia("(max-width: 60rem)").matches ? "-72% 0px -27% 0px" : "-50% 0px -49% 0px" },
);
document.querySelectorAll(".steps li").forEach((li) => stepWatcher.observe(li));
setStep("1");

// Gerak khas setiap bagian dimulai saat isinya masuk layar.
const dealer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      dealer.unobserve(e.target);
    }),
  { rootMargin: "0px 0px -18% 0px" },
);
document.querySelectorAll("[data-deal]").forEach((group) => dealer.observe(group));

// Kontak
document.querySelectorAll("[data-message]").forEach((link) => {
  if (WHATSAPP) link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(link.dataset.message)}`;
  else
    link.addEventListener("click", (event) => {
      event.preventDefault();
      $("contact-note").textContent = "Draf: nomor WhatsApp belum diisi di script.js.";
    });
});
