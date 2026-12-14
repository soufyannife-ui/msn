/* =========================================================
   Animation des étapes de la méiose
   ========================================================= */
(function () {
  "use strict";

  const root = document.getElementById("meiosis");
  if (!root) return;

  const tabsEl = document.getElementById("meiosisTabs");
  const vizEl = document.getElementById("meiosisViz");
  const numEl = document.getElementById("stageNum");
  const titleEl = document.getElementById("stageTitle");
  const descEl = document.getElementById("stageDesc");
  const hintEl = document.getElementById("stageHint");
  const progressEl = document.getElementById("meiosisProgress");
  const prevBtn = document.getElementById("meiosisPrev");
  const nextBtn = document.getElementById("meiosisNext");
  const playBtn = document.getElementById("meiosisPlay");

  const INK = "#1b1b1b";
  const RED = "#e11d2e";
  const BLUE = "#1d4ed8";
  const GREEN = "#15803d";
  const ORANGE = "#ea580c";
  const VIOLET = "#7c3aed";

  /* ---------- briques de dessin ---------- */
  function cell(cx, cy, rx, ry, color) {
    return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"
              fill="none" stroke="${color || BLUE}" stroke-width="2.4"
              filter="url(#wobble)"/>`;
  }

  function chromosome(x, y, rot, color, count) {
    const n = count === 1 ? 1 : 2;
    const paths =
      n === 2
        ? `<path d="M -4 -18 C -8 -9 -8 9 -4 18" fill="none" stroke="${color}" stroke-width="5"/>
           <path d="M 4 -18 C 8 -9 8 9 4 18" fill="none" stroke="${color}" stroke-width="5"/>`
        : `<path d="M 0 -18 C -4 -9 -4 9 0 18" fill="none" stroke="${color}" stroke-width="5"/>`;

    return `<g transform="translate(${x} ${y}) rotate(${rot || 0})">
      ${paths}
      <circle cx="0" cy="0" r="2.6" fill="${INK}" stroke="none"/>
    </g>`;
  }

  function bivalent(x, y) {
    return (
      chromosome(x - 6, y, 0, RED, 2) +
      chromosome(x + 6, y, 0, BLUE, 2) +
      `<path d="M ${x - 12} ${y - 7} L ${x + 12} ${y + 7}
              M ${x + 12} ${y - 7} L ${x - 12} ${y + 7}"
        fill="none" stroke="${ORANGE}" stroke-width="2.2"/>`
    );
  }

  function txt(x, y, text, color, size) {
    return `<text x="${x}" y="${y}" text-anchor="middle"
      font-family="Caveat, cursive" font-size="${size || 18}"
      fill="${color || INK}" stroke="none">${text}</text>`;
  }

  function arrowsToPoles(cyTop, cyBottom) {
    return `
      <path d="M110 ${cyTop + 26} v-16" fill="none" stroke="${GREEN}" stroke-width="2.4"/>
      <path d="M104 ${cyTop + 16} l6 -8 6 8" fill="none" stroke="${GREEN}" stroke-width="2.4"/>
      <path d="M110 ${cyBottom - 26} v16" fill="none" stroke="${GREEN}" stroke-width="2.4"/>
      <path d="M104 ${cyBottom - 16} l6 8 6 -8" fill="none" stroke="${GREEN}" stroke-width="2.4"/>`;
  }

  /* ---------- les 8 étapes ---------- */
  const STAGES = [
    {
      short: "Interphase",
      num: "Étape 0 · avant la méiose",
      title: "Interphase : l'ADN est répliqué",
      desc:
        "Avant de commencer, chaque chromosome est répliqué : il possède deux chromatides sœurs identiques reliées par un centromère. La cellule est diploïde (2n), avec deux paires d'homologues.",
      hint: "Une seule réplication aura lieu pour les deux divisions.",
      svg: () =>
        cell(110, 110, 84, 88) +
        chromosome(76, 82, -16, RED, 2) +
        chromosome(144, 80, 14, RED, 2) +
        chromosome(78, 144, 12, BLUE, 2) +
        chromosome(144, 146, -12, BLUE, 2) +
        txt(110, 214, "2n · ADN répliqué", INK, 21),
    },
    {
      short: "Prophase I",
      num: "Étape 1 · prophase I",
      title: "Prophase I : appariement et crossing-over",
      desc:
        "Les chromosomes se condensent, les homologues se rapprochent et s'apparient en tétrades (bivalents). Des crossing-over échangent des segments entre chromatides homologues : c'est le brassage intrachromosomique.",
      hint: "Les chromosomes échangent des morceaux : de nouvelles combinaisons d'allèles apparaissent.",
      svg: () =>
        cell(110, 110, 84, 88) +
        bivalent(78, 88) +
        bivalent(140, 140) +
        txt(110, 216, "tétrades · prophase I", INK, 21),
    },
    {
      short: "Métaphase I",
      num: "Étape 2 · métaphase I",
      title: "Métaphase I : les tétrades à l'équateur",
      desc:
        "Les bivalents s'alignent sur la plaque équatoriale. Chaque tétrade est orientée au hasard, indépendamment des autres : c'est ce qui prépare le brassage interchromosomique.",
      hint: "L'orientation de chaque paire est aléatoire.",
      svg: () =>
        cell(110, 110, 84, 88) +
        `<path d="M32 110h156" fill="none" stroke="${VIOLET}" stroke-width="2" stroke-dasharray="6 6"/>` +
        bivalent(82, 110) +
        bivalent(138, 110) +
        txt(110, 216, "plaque équatoriale", VIOLET, 21),
    },
    {
      short: "Anaphase I",
      num: "Étape 3 · anaphase I",
      title: "Anaphase I : séparation des homologues",
      desc:
        "Les chromosomes homologues se séparent et migrent vers les deux pôles. Chaque pôle reçoit un chromosome de chaque paire, encore formé de deux chromatides. C'est la division réductionnelle : 2n → n.",
      hint: "La réduction chromosomique a lieu ici, pas en anaphase II.",
      svg: () =>
        cell(110, 110, 84, 88) +
        chromosome(82, 62, -4, RED, 2) +
        chromosome(138, 62, 4, BLUE, 2) +
        chromosome(82, 158, 4, BLUE, 2) +
        chromosome(138, 158, -4, RED, 2) +
        arrowsToPoles(110, 158) +
        txt(110, 216, "2n → n", RED, 24),
    },
    {
      short: "Télophase I",
      num: "Étape 4 · télophase I",
      title: "Télophase I : deux cellules haploïdes",
      desc:
        "Deux cellules haploïdes sont formées. Chacune possède n chromosomes, mais chaque chromosome a encore deux chromatides. Les homologues sont désormais séparés.",
      hint: "Deux cellules à n chromosomes, mais pas encore de gamètes.",
      svg: () =>
        cell(60, 110, 46, 76) +
        cell(160, 110, 46, 76) +
        chromosome(47, 92, -10, RED, 2) +
        chromosome(75, 128, 8, BLUE, 2) +
        chromosome(147, 92, -8, RED, 2) +
        chromosome(175, 128, 10, BLUE, 2) +
        txt(110, 216, "2 cellules · n chromosomes", INK, 20),
    },
    {
      short: "Métaphase II",
      num: "Étape 5 · métaphase II",
      title: "Métaphase II : sur l'équateur de chaque cellule",
      desc:
        "Les chromosomes de chaque cellule s'alignent sur l'équateur. La deuxième division est équationnelle : elle va séparer les chromatides sœurs.",
      hint: "Pas de nouvelle réplication entre les deux divisions.",
      svg: () =>
        cell(60, 110, 46, 76) +
        cell(160, 110, 46, 76) +
        `<path d="M22 110h76M122 110h76" fill="none" stroke="${VIOLET}" stroke-width="2" stroke-dasharray="5 5"/>` +
        chromosome(46, 110, 0, RED, 2) +
        chromosome(74, 110, 0, BLUE, 2) +
        chromosome(146, 110, 0, RED, 2) +
        chromosome(174, 110, 0, BLUE, 2) +
        txt(110, 216, "2 cellules · plaques équatoriales", VIOLET, 19),
    },
    {
      short: "Anaphase II",
      num: "Étape 6 · anaphase II",
      title: "Anaphase II : séparation des chromatides",
      desc:
        "Les chromatides sœurs se séparent et migrent vers les pôles opposés de chaque cellule. Chaque future cellule ne recevra qu'une chromatide de chaque chromosome.",
      hint: "Ce sont les chromatides sœurs qui se séparent ici.",
      svg: () =>
        cell(60, 110, 46, 76) +
        cell(160, 110, 46, 76) +
        chromosome(46, 78, 0, RED, 1) +
        chromosome(74, 78, 0, BLUE, 1) +
        chromosome(46, 142, 0, RED, 1) +
        chromosome(74, 142, 0, BLUE, 1) +
        chromosome(146, 78, 0, RED, 1) +
        chromosome(174, 78, 0, BLUE, 1) +
        chromosome(146, 142, 0, RED, 1) +
        chromosome(174, 142, 0, BLUE, 1) +
        txt(110, 216, "les chromatides migrent", GREEN, 19),
    },
    {
      short: "Télophase II",
      num: "Étape 7 · télophase II",
      title: "Télophase II : quatre gamètes haploïdes",
      desc:
        "Quatre cellules haploïdes sont obtenues, chacune avec n chromosomes à une seule chromatide. Elles sont toutes génétiquement différentes : ce sont les gamètes.",
      hint: "4 cellules n = le résultat final de la méiose.",
      svg: () =>
        cell(62, 62, 38, 38) +
        cell(158, 62, 38, 38) +
        cell(62, 158, 38, 38) +
        cell(158, 158, 38, 38) +
        chromosome(54, 62, -6, RED, 1) +
        chromosome(70, 62, 6, BLUE, 1) +
        chromosome(150, 62, -6, RED, 1) +
        chromosome(166, 62, 6, BLUE, 1) +
        chromosome(54, 158, 6, RED, 1) +
        chromosome(70, 158, -6, BLUE, 1) +
        chromosome(150, 158, 6, RED, 1) +
        chromosome(166, 158, -6, BLUE, 1) +
        txt(62, 86, "n", GREEN, 20) +
        txt(158, 86, "n", GREEN, 20) +
        txt(62, 192, "n", GREEN, 20) +
        txt(158, 192, "n", GREEN, 20),
    },
  ];

  let current = 0;
  let playing = false;
  let timer = null;

  /* ---------- onglets ---------- */
  STAGES.forEach((stage, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.id = "mtab-" + i;
    btn.textContent = stage.short;
    btn.setAttribute("aria-selected", i === 0 ? "true" : "false");
    btn.setAttribute("aria-controls", "meiosisPanel");
    btn.addEventListener("click", () => {
      stopPlay();
      show(i);
    });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const next = (i + (e.key === "ArrowRight" ? 1 : -1) + STAGES.length) % STAGES.length;
        stopPlay();
        show(next);
        document.getElementById("mtab-" + next).focus();
      }
    });
    tabsEl.appendChild(btn);
  });

  /* ---------- barres de progression ---------- */
  STAGES.forEach(() => {
    const bar = document.createElement("i");
    progressEl.appendChild(bar);
  });

  function show(i) {
    current = i;
    const stage = STAGES[i];

    Array.from(tabsEl.children).forEach((btn, idx) => {
      btn.setAttribute("aria-selected", String(idx === i));
    });
    Array.from(progressEl.children).forEach((bar, idx) => {
      bar.classList.toggle("on", idx <= i);
    });

    numEl.textContent = stage.num;
    titleEl.textContent = stage.title;
    descEl.textContent = stage.desc;
    hintEl.textContent = "💡 " + stage.hint;

    vizEl.innerHTML = `<svg viewBox="0 0 220 230" role="img" aria-label="${stage.title}">${stage.svg()}</svg>`;
    vizEl.classList.remove("animate");
    void vizEl.offsetWidth; // relance l'animation
    vizEl.classList.add("animate");
  }

  function stopPlay() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    playing = false;
    if (playBtn) playBtn.textContent = "▶ Lire l'animation";
  }

  function play() {
    if (playing) {
      stopPlay();
      return;
    }
    playing = true;
    playBtn.textContent = "⏸ Pause";
    if (current === STAGES.length - 1) show(0);
    timer = setInterval(() => {
      if (current >= STAGES.length - 1) {
        stopPlay();
        return;
      }
      show(current + 1);
    }, 2400);
  }

  prevBtn.addEventListener("click", () => {
    stopPlay();
    show((current - 1 + STAGES.length) % STAGES.length);
  });
  nextBtn.addEventListener("click", () => {
    stopPlay();
    show((current + 1) % STAGES.length);
  });
  playBtn.addEventListener("click", play);

  show(0);
})();
