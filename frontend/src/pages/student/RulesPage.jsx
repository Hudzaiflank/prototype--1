import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";
import s from "./RulesPage.module.css";
import { cards, sprite } from "./rulesCards";

const RULES_ACCEPTED_KEY = "piscall_rules_accepted";
const LAST = cards.length + 1; // 0 = pembuka, 1..7 = kartu, 8 = semua di tangan
const TILT = [0, 1.1, -1.3, 2];

function Pip({ number, suit }) {
  return (
    <b className={s.pip} aria-hidden="true">
      {number}
      <i>{suit}</i>
    </b>
  );
}

// Layar teman menyembunyikan penulis, layar guru menampilkannya.
function AuthorScene({ className, children }) {
  const [view, setView] = useState(null);
  const shown = view ?? "teman";
  return (
    <div className={className} data-view={shown}>
      <div className={s.views} role="group" aria-label="Lihat dari layar siapa">
        {["teman", "guru"].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={shown === name}
            onClick={() => setView(name)}
          >
            Layar {name}
          </button>
        ))}
      </div>
      <span className={s.sr} aria-live="polite">
        {view === "guru" && "Guru melihat: ditulis Fajar"}
        {view === "teman" && "Teman melihat: penulis rahasia"}
      </span>
      {children}
    </div>
  );
}

function RuleCard({ card, index, step, onForward, onBack }) {
  const dragFrom = useRef(null);
  const number = index + 1;
  const isOpen = number === step;
  const Scene = card.id === "nama" ? AuthorScene : "div";

  // Geser ke kiri untuk lanjut, ke kanan untuk kembali.
  const handleDown = (event) => {
    if (event.button || event.target.closest("button")) return;
    dragFrom.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const handleMove = (event) => {
    if (dragFrom.current === null) return;
    event.currentTarget.classList.add(s.held);
    event.currentTarget.style.setProperty(
      "--drag",
      `${event.clientX - dragFrom.current}px`,
    );
  };
  const handleRelease = (event) => {
    if (dragFrom.current === null) return;
    const moved =
      event.type === "pointerup" ? event.clientX - dragFrom.current : 0;
    dragFrom.current = null;
    event.currentTarget.classList.remove(s.held);
    event.currentTarget.style.removeProperty("--drag");
    if (moved < -70) onForward();
    else if (moved > 70) onBack();
  };

  return (
    <li
      className={`${s.card} ${s[card.id]}`}
      data-state={isOpen ? "open" : number < step ? "done" : "waiting"}
      data-current={isOpen || undefined}
      inert={!isOpen}
      style={{
        "--off": index - 3,
        "--tilt": `${TILT[Math.min(Math.max(number - step, 0), 3)]}deg`,
        zIndex: cards.length - index,
      }}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={handleRelease}
      onPointerCancel={handleRelease}
    >
      <div className={s.inner}>
        <div className={s.back} />
        <article className={s.face}>
          <Scene className={s.scene}>
            <Pip number={number} suit={card.suit} />
            {card.art}
          </Scene>
          <div className={s.rule}>
            <h2 tabIndex={-1}>{card.title}</h2>
            <p>{card.text}</p>
          </div>
        </article>
      </div>
    </li>
  );
}

export function RulesPage() {
  const navigate = useNavigate();
  const stageRef = useRef(null);
  const [step, setStep] = useState(0);
  const [allRead, setAllRead] = useState(false);
  const isEnd = step === LAST;

  const show = (next) => {
    // Judul baru harus sudah tampil sebelum bisa menerima fokus.
    flushSync(() => {
      setStep(next);
      if (next === LAST) setAllRead(true);
    });
    stageRef.current
      .querySelector("[data-current] :is(h1, h2)")
      .focus({ preventScroll: true });
  };
  // Setelah semua dibaca, kartu yang dibuka lagi langsung kembali ke tangan.
  const forward = () => show(allRead && step > 0 ? LAST : step + 1);
  const back = () => {
    if (isEnd) setAllRead(false);
    show(isEnd ? 1 : step - 1);
  };

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "ArrowRight" && step < LAST) forward();
      if (event.key === "ArrowLeft" && step > 0 && step < LAST) back();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  });

  const handleStart = () => {
    sessionStorage.setItem(RULES_ACCEPTED_KEY, "true");
    navigate("/join", { state: { fromRules: true } });
  };

  let nextLabel = "Lanjut";
  if (step === 0) nextLabel = "Buka kartu pertama";
  else if (step === cards.length || allRead) nextLabel = "Lihat semua";

  return (
    <div className={s.page} data-step={step}>
      {sprite}
      <div className={s.stage} ref={stageRef}>
        <section
          className={s.intro}
          inert={step !== 0}
          data-current={step === 0 || undefined}
        >
          <h1 tabIndex={-1}>Sebelum main, buka tujuh kartu ini</h1>
          <p>Satu kartu, satu aturan. Selesai dalam semenit.</p>
        </section>

        <ol
          className={s.deck}
          aria-label="Kartu aturan"
          onClick={step === 0 ? forward : undefined}
        >
          {cards.map((card, index) => (
            <RuleCard
              key={card.id}
              card={card}
              index={index}
              step={step}
              onForward={forward}
              onBack={back}
            />
          ))}
        </ol>

        {isEnd && (
          <section className={s.ready} data-current>
            <h1 tabIndex={-1}>Tujuh aturan sudah di tanganmu</h1>
            <p>Ketuk kartu kalau mau membacanya lagi.</p>
            <ul className={s.hand}>
              {cards.map((card, index) => (
                <li key={card.id} style={{ "--off": index - 3, "--n": index }}>
                  <button
                    type="button"
                    className={s[card.id]}
                    onClick={() => show(index + 1)}
                  >
                    <span className={s.art}>
                      <Pip number={index + 1} suit={card.suit} />
                      {card.art}
                    </span>
                    <span>{card.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <nav className={s.controls} aria-label="Pindah kartu">
        <button type="button" className={s.plain} onClick={back}>
          {isEnd ? "Baca ulang" : "Kembali"}
        </button>
        <div className={s.count}>
          <span className={s.sr} aria-live="polite">
            {step > 0 && !isEnd && `${step} dari ${cards.length}`}
          </span>
          <span className={s.marks} aria-hidden="true">
            {cards.map((card, index) => (
              <i
                key={card.id}
                className={
                  index + 1 === step ? s.now : index + 1 < step ? s.read : ""
                }
              />
            ))}
          </span>
        </div>
        <button
          key={isEnd ? "start" : "next"}
          type="button"
          className={s.button}
          onClick={isEnd ? handleStart : forward}
        >
          {isEnd ? "Setuju, mulai main" : nextLabel}
        </button>
      </nav>
    </div>
  );
}

export { RULES_ACCEPTED_KEY };
