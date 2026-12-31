import ukiran from "../../assets/ukiran.svg";
import s from "./RulesPage.module.css";

// Tokoh dan benda yang dipakai ulang lewat <use href="#nama">.
export const sprite = (
  <svg className={s.sprite} aria-hidden="true">
    <symbol id="fajar" viewBox="0 0 200 220">
      <path d="M12 222c0-48 26-68 60-72h56c34 4 60 24 60 72z" fill="#fff" />
      <path
        d="M40 222c0-16 1-26 5-34M160 222c0-16-1-26-5-34"
        stroke="#c9d6e6"
        strokeWidth="3"
        fill="none"
      />
      <path d="M82 128h36v26l-18 16-18-16z" fill="#a96d45" />
      <path d="M93 166h14l8 56H85z" fill="#1a3a8f" />
      <path d="M90 158h20l-5 13H95z" fill="#1a3a8f" />
      <path
        d="M80 143l20 20-18 18-16-26zM120 143l-20 20 18 18 16-26z"
        fill="#e3ebf5"
      />
      <rect x="128" y="188" width="20" height="22" rx="3" fill="#ffd23f" />
      <circle cx="57" cy="100" r="10" fill="#c98a5e" />
      <circle cx="143" cy="100" r="10" fill="#c98a5e" />
      <rect x="58" y="44" width="84" height="100" rx="41" fill="#c98a5e" />
      <path
        d="M56 92c-8-42 14-66 48-66 36 0 48 28 40 66-5-6-8-14-9-24-22 5-46 2-60-10-6 10-14 18-19 34z"
        fill="#2a1a16"
      />
      <g fill="#2a1a16">
        <ellipse cx="81" cy="99" rx="4.6" ry="5.8" />
        <ellipse cx="119" cy="99" rx="4.6" ry="5.8" />
      </g>
      <g fill="none" stroke="#2a1a16" strokeWidth="3.5" strokeLinecap="round">
        <path d="M73 84q8-5 15-1M112 83q7-4 15 1" />
        <path className={s.smile} d="M87 121q13 13 26 0" />
        <path className={s.sad} d="M89 127q11-8 22 0" />
      </g>
      <path
        d="M100 102q5 8-2 10"
        fill="none"
        stroke="#a96d45"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <g fill="#e2533f" opacity=".28">
        <circle cx="70" cy="115" r="8" />
        <circle cx="130" cy="115" r="8" />
      </g>
    </symbol>
    <symbol id="salsa" viewBox="0 0 200 220">
      <path d="M12 222c0-48 26-68 60-72h56c34 4 60 24 60 72z" fill="#fff" />
      <path
        d="M40 222c0-16 1-26 5-34M160 222c0-16-1-26-5-34"
        stroke="#c9d6e6"
        strokeWidth="3"
        fill="none"
      />
      <path d="M82 128h36v26l-18 16-18-16z" fill="#b97c55" />
      <path d="M93 166h14l8 56H85z" fill="#1a3a8f" />
      <path d="M90 158h20l-5 13H95z" fill="#1a3a8f" />
      <path
        d="M80 143l20 20-18 18-16-26zM120 143l-20 20 18 18 16-26z"
        fill="#e3ebf5"
      />
      <rect x="128" y="188" width="20" height="22" rx="3" fill="#ffd23f" />
      <path
        d="M100 22c-42 0-58 32-56 70 1 32 0 52-20 76 14 30 138 30 152 0-20-24-21-44-20-76 2-38-14-70-56-70z"
        fill="#f7f9fc"
      />
      <rect x="64" y="48" width="72" height="92" rx="36" fill="#dca078" />
      <path
        d="M64 84c2-26 16-37 36-37s34 11 36 37c-8-14-20-22-36-22s-28 8-36 22z"
        fill="#ccd8e8"
      />
      <g fill="#2a1a16">
        <ellipse cx="81" cy="99" rx="4.6" ry="5.8" />
        <ellipse cx="119" cy="99" rx="4.6" ry="5.8" />
      </g>
      <g fill="none" stroke="#2a1a16" strokeWidth="3.5" strokeLinecap="round">
        <path d="M73 84q8-5 15-1M112 83q7-4 15 1" />
        <path className={s.smile} d="M87 121q13 13 26 0" />
        <path className={s.sad} d="M89 127q11-8 22 0" />
      </g>
      <path
        d="M100 102q5 8-2 10"
        fill="none"
        stroke="#b97c55"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <g fill="#e2533f" opacity=".28">
        <circle cx="70" cy="115" r="8" />
        <circle cx="130" cy="115" r="8" />
      </g>
      <path
        d="M66 118c4 18 18 26 34 26s30-8 34-26c8 26-4 44-34 62-26-12-42-34-34-62z"
        fill="#f7f9fc"
      />
      <path
        d="M70 134c10 18 28 26 52 28M134 128c-4 22-18 38-40 50"
        stroke="#ccd8e8"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </symbol>
    <symbol id="rani" viewBox="0 0 200 220">
      <rect x="42" y="30" width="116" height="136" rx="54" fill="#3a1f18" />
      <path d="M12 222c0-48 26-68 60-72h56c34 4 60 24 60 72z" fill="#fff" />
      <path
        d="M40 222c0-16 1-26 5-34M160 222c0-16-1-26-5-34"
        stroke="#c9d6e6"
        strokeWidth="3"
        fill="none"
      />
      <path d="M82 128h36v26l-18 16-18-16z" fill="#a96d45" />
      <path d="M93 166h14l8 56H85z" fill="#1a3a8f" />
      <path d="M90 158h20l-5 13H95z" fill="#1a3a8f" />
      <path
        d="M80 143l20 20-18 18-16-26zM120 143l-20 20 18 18 16-26z"
        fill="#e3ebf5"
      />
      <rect x="128" y="188" width="20" height="22" rx="3" fill="#ffd23f" />
      <circle cx="57" cy="100" r="10" fill="#c98a5e" />
      <circle cx="143" cy="100" r="10" fill="#c98a5e" />
      <rect x="58" y="44" width="84" height="100" rx="41" fill="#c98a5e" />
      <path
        d="M54 98c-4-46 18-66 48-66s50 22 44 66c-14-4-28-16-36-32-10 16-32 28-56 32z"
        fill="#3a1f18"
      />
      <rect
        x="122"
        y="52"
        width="26"
        height="9"
        rx="4.5"
        fill="#ffd23f"
        transform="rotate(38 135 56)"
      />
      <g fill="#2a1a16">
        <ellipse cx="81" cy="99" rx="4.6" ry="5.8" />
        <ellipse cx="119" cy="99" rx="4.6" ry="5.8" />
      </g>
      <g fill="none" stroke="#2a1a16" strokeWidth="3.5" strokeLinecap="round">
        <path d="M73 84q8-5 15-1M112 83q7-4 15 1" />
        <path className={s.smile} d="M87 121q13 13 26 0" />
        <path className={s.sad} d="M89 127q11-8 22 0" />
      </g>
      <path
        d="M100 102q5 8-2 10"
        fill="none"
        stroke="#a96d45"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <g fill="#e2533f" opacity=".28">
        <circle cx="70" cy="115" r="8" />
        <circle cx="130" cy="115" r="8" />
      </g>
    </symbol>
    <symbol id="bima" viewBox="0 0 200 220">
      <path d="M12 222c0-48 26-68 60-72h56c34 4 60 24 60 72z" fill="#fff" />
      <path
        d="M40 222c0-16 1-26 5-34M160 222c0-16-1-26-5-34"
        stroke="#c9d6e6"
        strokeWidth="3"
        fill="none"
      />
      <path d="M82 128h36v26l-18 16-18-16z" fill="#6d4227" />
      <path d="M93 166h14l8 56H85z" fill="#1a3a8f" />
      <path d="M90 158h20l-5 13H95z" fill="#1a3a8f" />
      <path
        d="M80 143l20 20-18 18-16-26zM120 143l-20 20 18 18 16-26z"
        fill="#e3ebf5"
      />
      <rect x="128" y="188" width="20" height="22" rx="3" fill="#ffd23f" />
      <circle cx="57" cy="100" r="10" fill="#8c5836" />
      <circle cx="143" cy="100" r="10" fill="#8c5836" />
      <rect x="58" y="44" width="84" height="100" rx="41" fill="#8c5836" />
      <g fill="#2a1a16">
        <circle cx="66" cy="62" r="17" />
        <circle cx="82" cy="44" r="19" />
        <circle cx="104" cy="38" r="20" />
        <circle cx="125" cy="48" r="18" />
        <circle cx="137" cy="66" r="15" />
        <rect x="66" y="46" width="68" height="24" rx="12" />
      </g>
      <g fill="#2a1a16">
        <ellipse cx="81" cy="99" rx="4.6" ry="5.8" />
        <ellipse cx="119" cy="99" rx="4.6" ry="5.8" />
      </g>
      <g fill="none" stroke="#2a1a16" strokeWidth="3.5" strokeLinecap="round">
        <path d="M73 84q8-5 15-1M112 83q7-4 15 1" />
        <path className={s.smile} d="M87 121q13 13 26 0" />
        <path className={s.sad} d="M89 127q11-8 22 0" />
      </g>
      <path
        d="M100 102q5 8-2 10"
        fill="none"
        stroke="#6d4227"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <g fill="#e2533f" opacity=".28">
        <circle cx="70" cy="115" r="8" />
        <circle cx="130" cy="115" r="8" />
      </g>
      <g fill="none" stroke="#0c2b20" strokeWidth="3.5">
        <circle cx="81" cy="99" r="14" />
        <circle cx="119" cy="99" r="14" />
        <path d="M95 97q5-4 10 0" />
      </g>
    </symbol>
    <symbol id="dewi" viewBox="0 0 200 220">
      <path d="M12 222c0-48 26-68 60-72h56c34 4 60 24 60 72z" fill="#fff" />
      <path
        d="M40 222c0-16 1-26 5-34M160 222c0-16-1-26-5-34"
        stroke="#c9d6e6"
        strokeWidth="3"
        fill="none"
      />
      <path d="M82 128h36v26l-18 16-18-16z" fill="#83502f" />
      <path d="M93 166h14l8 56H85z" fill="#1a3a8f" />
      <path d="M90 158h20l-5 13H95z" fill="#1a3a8f" />
      <path
        d="M80 143l20 20-18 18-16-26zM120 143l-20 20 18 18 16-26z"
        fill="#e3ebf5"
      />
      <rect x="128" y="188" width="20" height="22" rx="3" fill="#ffd23f" />
      <path
        d="M140 52c34-8 44 24 32 66-4 14-18 12-20 0-2-20-2-40-12-66z"
        fill="#2a1a16"
      />
      <circle cx="57" cy="100" r="10" fill="#a66a43" />
      <circle cx="143" cy="100" r="10" fill="#a66a43" />
      <rect x="58" y="44" width="84" height="100" rx="41" fill="#a66a43" />
      <path
        d="M55 90c-6-42 16-62 46-62s50 20 44 62c-10-20-24-30-44-30S66 70 55 90z"
        fill="#2a1a16"
      />
      <circle cx="146" cy="56" r="9" fill="#e2533f" />
      <g fill="#2a1a16">
        <ellipse cx="81" cy="99" rx="4.6" ry="5.8" />
        <ellipse cx="119" cy="99" rx="4.6" ry="5.8" />
      </g>
      <g fill="none" stroke="#2a1a16" strokeWidth="3.5" strokeLinecap="round">
        <path d="M73 84q8-5 15-1M112 83q7-4 15 1" />
        <path className={s.smile} d="M87 121q13 13 26 0" />
        <path className={s.sad} d="M89 127q11-8 22 0" />
      </g>
      <path
        d="M100 102q5 8-2 10"
        fill="none"
        stroke="#83502f"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <g fill="#e2533f" opacity=".28">
        <circle cx="70" cy="115" r="8" />
        <circle cx="130" cy="115" r="8" />
      </g>
    </symbol>
    <symbol id="guru" viewBox="0 0 200 220">
      <path d="M8 222c0-50 28-68 64-72h56c36 4 64 22 64 72z" fill="#1a4fc7" />
      <g fill="none" stroke="#ffd23f" strokeWidth="3">
        <circle cx="34" cy="204" r="10" />
        <circle cx="62" cy="190" r="10" />
        <circle cx="62" cy="218" r="10" />
        <circle cx="166" cy="204" r="10" />
        <circle cx="138" cy="190" r="10" />
        <circle cx="138" cy="218" r="10" />
      </g>
      <path
        d="M100 22c-42 0-58 32-56 70 1 32 0 52-20 76 14 30 138 30 152 0-20-24-21-44-20-76 2-38-14-70-56-70z"
        fill="#ffd23f"
      />
      <rect x="64" y="48" width="72" height="92" rx="36" fill="#dca078" />
      <path
        d="M64 84c2-26 16-37 36-37s34 11 36 37c-8-14-20-22-36-22s-28 8-36 22z"
        fill="#d79f12"
      />
      <g fill="#2a1a16">
        <ellipse cx="81" cy="99" rx="4.6" ry="5.8" />
        <ellipse cx="119" cy="99" rx="4.6" ry="5.8" />
      </g>
      <g fill="none" stroke="#2a1a16" strokeWidth="3.5" strokeLinecap="round">
        <path d="M73 84q8-5 15-1M112 83q7-4 15 1" />
        <path className={s.smile} d="M87 121q13 13 26 0" />
        <path className={s.sad} d="M89 127q11-8 22 0" />
      </g>
      <path
        d="M100 102q5 8-2 10"
        fill="none"
        stroke="#b97c55"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <g fill="#e2533f" opacity=".28">
        <circle cx="70" cy="115" r="8" />
        <circle cx="130" cy="115" r="8" />
      </g>
      <g fill="none" stroke="#0c2b20" strokeWidth="3.5">
        <circle cx="81" cy="99" r="14" />
        <circle cx="119" cy="99" r="14" />
        <path d="M95 97q5-4 10 0" />
      </g>
      <path
        d="M66 118c4 18 18 26 34 26s30-8 34-26c8 26-4 44-34 62-26-12-42-34-34-62z"
        fill="#ffd23f"
      />
      <path
        d="M70 134c10 18 28 26 52 28M134 128c-4 22-18 38-40 50"
        stroke="#d79f12"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </symbol>
    <symbol id="punggung" viewBox="0 0 118 165">
      <rect width="118" height="165" rx="12" fill="#fff" />
      <svg x="7" y="7" width="104" height="151" viewBox="0 0 104 151">
        <rect width="104" height="151" rx="7" fill="#1a4fc7" />
        <image href={ukiran} x="-48" y="-24" width="200" height="200" />
      </svg>
    </symbol>
    <symbol id="mahkota" viewBox="0 0 90 58">
      <path d="M6 14l20 16L45 4l19 26 20-16-8 40H14z" fill="#ffd23f" />
      <path d="M13 46h64l-2 10H15z" fill="#e2533f" />
      <circle cx="6" cy="13" r="6" fill="#ffd23f" />
      <circle cx="84" cy="13" r="6" fill="#ffd23f" />
      <circle cx="45" cy="6" r="6" fill="#ffd23f" />
    </symbol>
  </svg>
);

export const cards = [
  {
    id: "bukan-lomba",
    suit: "♠\uFE0E",
    title: "Ini bukan lomba",
    text: "Tidak ada yang menang, tidak ada jawaban yang salah. Santai saja.",
    art: (
      <svg
        viewBox="0 0 400 390"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
      >
        <text
          className={s.suit}
          x="120"
          y="60"
          style={{ fontSize: 34 }}
          fill="#fff"
          transform="rotate(-14 120 60)"
        >
          ♠&#xFE0E;
        </text>
        <text
          className={s.suit}
          x="205"
          y="40"
          style={{ fontSize: 30 }}
          fill="#f9d0c7"
          transform="rotate(10 205 40)"
        >
          ♦&#xFE0E;
        </text>
        <text
          className={s.suit}
          x="290"
          y="70"
          style={{ fontSize: 36 }}
          fill="#fff"
          transform="rotate(16 290 70)"
        >
          ♣&#xFE0E;
        </text>
        <text
          className={s.suit}
          x="360"
          y="44"
          style={{ fontSize: 32 }}
          fill="#f9d0c7"
          transform="rotate(-8 360 44)"
        >
          ♥&#xFE0E;
        </text>
        <text
          className={s.suit}
          x="165"
          y="120"
          style={{ fontSize: 26 }}
          fill="#ffd23f"
          transform="rotate(18 165 120)"
        >
          ♥&#xFE0E;
        </text>
        <text
          className={s.suit}
          x="262"
          y="128"
          style={{ fontSize: 24 }}
          fill="#ffd23f"
          transform="rotate(-20 262 128)"
        >
          ♠&#xFE0E;
        </text>
        <text
          className={s.suit}
          x="350"
          y="130"
          style={{ fontSize: 28 }}
          fill="#fff"
          transform="rotate(12 350 130)"
        >
          ♦&#xFE0E;
        </text>
        <text
          className={s.suit}
          x="52"
          y="132"
          style={{ fontSize: 26 }}
          fill="#fff"
          transform="rotate(-10 52 132)"
        >
          ♣&#xFE0E;
        </text>
        <use href="#bima" x="-25" y="181" width="190" height="209" />
        <use href="#dewi" x="235" y="181" width="190" height="209" />
        <use href="#salsa" x="105" y="181" width="190" height="209" />
        <g className={`${s.jatuh} ${s.d1}`}>
          <use href="#mahkota" x="26" y="162" width="84" height="54" />
        </g>
        <g className={`${s.jatuh} ${s.d2}`}>
          <use href="#mahkota" x="154" y="155" width="84" height="54" />
        </g>
        <g className={`${s.jatuh} ${s.d3}`}>
          <use href="#mahkota" x="284" y="162" width="84" height="54" />
        </g>
      </svg>
    ),
  },
  {
    id: "tulis",
    suit: "♥\uFE0E",
    title: "Tulis cerita, lalu kartunya diacak",
    text: "Tulis dengan jujur, senyamanmu. Setelah diacak, ceritanya dibahas bersama.",
    art: (
      <svg
        viewBox="0 0 400 390"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
      >
        <use href="#rani" x="88" y="6" width="224" height="246" />
        <g className={`${s.kocok} ${s.k2}`}>
          <use href="#punggung" x="141" y="206" width="118" height="165" />
        </g>
        <g className={`${s.kocok} ${s.k3}`}>
          <use
            href="#punggung"
            x="262"
            y="212"
            width="118"
            height="165"
            transform="rotate(7 321 295)"
          />
        </g>
        <g className={`${s.kocok} ${s.k1}`}>
          <g transform="rotate(-7 79 295)">
            <rect x="20" y="212" width="118" height="165" rx="12" fill="#fff" />
            <rect
              x="27"
              y="219"
              width="104"
              height="151"
              rx="7"
              fill="#ffd23f"
            />
            <text
              className={s.tulis}
              x="79"
              y="302"
              textAnchor="middle"
              style={{ fontSize: 22 }}
              fill="#5c1414"
            >
              Ceritamu
            </text>
          </g>
        </g>
      </svg>
    ),
  },
  {
    id: "nama",
    suit: "♣\uFE0E",
    title: "Di kelas, hanya guru yang tahu namamu",
    text: "Temanmu membaca ceritanya tanpa tahu siapa yang menulis.",
    art: (
      <svg
        viewBox="0 0 400 390"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
      >
        <g className={s.penulis}>
          <use href="#fajar" x="80" y="46" width="240" height="264" />
        </g>
        <text
          className={s.tanya}
          x="200"
          y="196"
          textAnchor="middle"
          style={{ fontSize: 84, fontWeight: 800 }}
          fill="#fff"
        >
          ?
        </text>
        <rect x="42" y="250" width="316" height="128" rx="16" fill="#f9d0c7" />
        <g className={s.tulis} fill="#5c1414">
          <text x="62" y="287">
            Aku susah tidur kalau
          </text>
          <text x="62" y="317">
            besoknya ada ulangan.
          </text>
        </g>
        <g className={s["untuk-teman"]}>
          <rect x="60" y="332" width="172" height="34" rx="8" fill="#fff" />
          <text x="72" y="356" fill="#5c1414">
            Penulis rahasia
          </text>
        </g>
        <g className={s["untuk-guru"]}>
          <rect x="60" y="332" width="172" height="34" rx="8" fill="#5c1414" />
          <text x="72" y="356" fill="#fff">
            Ditulis Fajar
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: "rahasia",
    suit: "♦\uFE0E",
    title: "Cerita di sini, selesai di sini",
    text: "Jangan disebar, difoto, atau direkam. Kode room juga jangan dibagikan ke luar kelas.",
    art: (
      <svg
        viewBox="0 0 400 390"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
      >
        <use href="#bima" x="-24" y="170" width="204" height="224" />
        <use href="#rani" x="220" y="170" width="204" height="224" />
        <path d="M112 214l16-62h144l16 62z" fill="#143f9f" />
        <g className={`${s.masuk} ${s.d1}`}>
          <rect
            x="132"
            y="104"
            width="120"
            height="160"
            rx="12"
            fill="#fff"
            transform="rotate(-5 192 184)"
          />
          <path
            d="M150 134h74M150 154h58"
            stroke="#c9d6e6"
            strokeWidth="7"
            strokeLinecap="round"
            transform="rotate(-5 192 184)"
          />
        </g>
        <g className={`${s.masuk} ${s.d2}`}>
          <rect
            x="150"
            y="122"
            width="120"
            height="160"
            rx="12"
            fill="#f9d0c7"
            transform="rotate(4 210 202)"
          />
          <path
            d="M170 150h76M170 170h50"
            stroke="#c98474"
            strokeWidth="7"
            strokeLinecap="round"
            transform="rotate(4 210 202)"
          />
        </g>
        <rect x="112" y="212" width="176" height="190" rx="10" fill="#1a4fc7" />
        <svg
          x="112"
          y="212"
          width="176"
          height="180"
          viewBox="0 0 176 180"
          opacity=".55"
        >
          <image href={ukiran} x="-62" y="-60" width="300" height="300" />
        </svg>
        <path d="M172 211h56a28 28 0 01-56 0z" fill="#143f9f" />
        <rect x="128" y="278" width="144" height="56" rx="10" fill="#fff" />
        <text x="200" y="314" textAnchor="middle" fill="#143f9f" fontSize="23">
          Hanya di sini
        </text>
      </svg>
    ),
  },
  {
    id: "dengar",
    suit: "♠\uFE0E",
    title: "Dengar dulu, baru bicara",
    text: "Jangan mengejek, menyalahkan, atau memberi cap. Coba pahami dulu rasanya.",
    art: (
      <svg
        viewBox="0 0 400 390"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
      >
        <use
          href="#dewi"
          x="-4"
          y="186"
          width="196"
          height="216"
          className={s.sedih}
        />
        <use href="#fajar" x="206" y="186" width="196" height="216" />
        <g className={`${s.kata} ${s.d1}`}>
          <path d="M304 62h28l-6 24z" fill="#fff" />
          <rect x="120" y="16" width="226" height="50" rx="20" fill="#fff" />
          <text x="138" y="49" fill="#8a5a5a">
            Gitu aja kok sedih.
          </text>
          <path
            className={s.coret}
            pathLength="1"
            d="M134 43L332 39"
            stroke="#b3261e"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
        <g className={`${s.kata} ${s.d3}`}>
          <path d="M292 171h28l-6 24z" fill="#ffd23f" />
          <rect x="168" y="98" width="210" height="77" rx="20" fill="#ffd23f" />
          <text x="186" y="131" fill="#0c2b20">
            Pasti berat, ya.
          </text>
          <text x="186" y="158" fill="#0c2b20">
            Mau cerita lagi?
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: "belum-siap",
    suit: "♥\uFE0E",
    title: "Boleh bilang “aku\u00a0belum\u00a0siap”",
    text: "Kamu boleh melewati topik yang berat, dan jangan paksa temanmu. Butuh jeda? Bilang ke Guru BK.",
    art: (
      <svg
        viewBox="0 0 400 390"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
      >
        <use href="#salsa" x="-14" y="132" width="246" height="271" />
        <g className={`${s.masuk} ${s.d1}`}>
          <g transform="rotate(7 295 150)">
            <rect x="218" y="42" width="156" height="206" rx="16" fill="#fff" />
            <text
              className={s.tulis}
              style={{ fontSize: 36 }}
              fill="#5c1414"
              textAnchor="middle"
            >
              <tspan x="296" y="126">
                Aku
              </tspan>
              <tspan x="296" y="164">
                belum
              </tspan>
              <tspan x="296" y="202">
                siap.
              </tspan>
            </text>
          </g>
          <path
            d="M196 392c4-60 28-96 66-132l28 24c-26 30-38 62-38 108z"
            fill="#fff"
          />
          <path
            d="M252 268c-8-16 2-34 18-40 14-6 32 0 34 14 2 18-10 38-26 46z"
            fill="#dca078"
          />
        </g>
        <g className={`${s.kata} ${s.d3}`}>
          <path d="M348 362h28l-6 24z" fill="#ffd23f" />
          <rect
            x="236"
            y="316"
            width="152"
            height="50"
            rx="20"
            fill="#ffd23f"
          />
          <text x="254" y="349" fill="#0c2b20">
            Oke, santai.
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: "bahaya",
    suit: "♣\uFE0E",
    title: "Kalau berbahaya, jangan dirahasiakan",
    text: "Ada yang bisa membahayakan dirimu atau orang lain? Bilang ke Guru BK. Itu tanda peduli, bukan mengadu.",
    art: (
      <svg
        viewBox="0 0 400 390"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
      >
        <use href="#rani" x="-2" y="186" width="196" height="216" />
        <use href="#guru" x="202" y="178" width="204" height="224" />
        <g className={`${s.kata} ${s.d1}`}>
          <path d="M108 85h28l-6 24z" fill="#fff" />
          <rect x="92" y="12" width="206" height="77" rx="20" fill="#fff" />
          <text x="110" y="45" fill="#0c2b20">
            Bu, aku khawatir
          </text>
          <text x="110" y="72" fill="#0c2b20">
            sama temanku.
          </text>
        </g>
        <g className={`${s.kata} ${s.d3}`}>
          <path d="M292 177h28l-6 24z" fill="#1a4fc7" />
          <rect
            x="166"
            y="104"
            width="216"
            height="77"
            rx="20"
            fill="#1a4fc7"
          />
          <text x="184" y="137" fill="#fff">
            Terima kasih, ya.
          </text>
          <text x="184" y="164" fill="#fff">
            Biar Ibu bantu.
          </text>
        </g>
      </svg>
    ),
  },
];
