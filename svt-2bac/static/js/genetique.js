/* =========================================================
   SVT 2BAC — Génétique humaine
   Arbres généalogiques · caryotype · électrophorèse
   ========================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------
     1. ARBRES GÉNÉALOGIQUES
     --------------------------------------------------------- */
  const stage = document.querySelector(".pedigree-stage");
  const info = document.getElementById("pedigreeInfo");
  const hintHTML = '<span class="pedigree-info__hint">👆 Clique sur un individu pour afficher son génotype.</span>';
  const tabs = Array.from(document.querySelectorAll(".mini-tab[data-target]"));
  const trees = Array.from(document.querySelectorAll(".pedigree"));
  const genoBtn = document.getElementById("toggleGenotypes");

  function resetInfo() {
    if (info) info.innerHTML = hintHTML;
    document.querySelectorAll(".person.is-selected").forEach((p) => p.classList.remove("is-selected"));
  }

  function selectPerson(person) {
    if (!info || !person) return;
    document.querySelectorAll(".person.is-selected").forEach((p) => p.classList.remove("is-selected"));
    person.classList.add("is-selected");

    const sex = person.dataset.sex === "M"
      ? '<span class="pi-sex">♂</span> garçon / homme'
      : '<span class="pi-sex pi-sex--f">♀</span> fille / femme';

    info.innerHTML =
      '<div class="pi-head"><strong>' + person.dataset.person + "</strong> · " + sex + "</div>" +
      '<dl class="pi-grid">' +
        "<div><dt>Phénotype</dt><dd>" + person.dataset.pheno + "</dd></div>" +
        "<div><dt>Génotype</dt><dd>" + person.dataset.geno + "</dd></div>" +
      "</dl>" +
      "<p>" + person.dataset.note + "</p>";
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
      });
      trees.forEach((tree) => tree.classList.toggle("is-active", tree.id === tab.dataset.target));
      resetInfo();
    });
  });

  document.querySelectorAll(".person").forEach((person) => {
    person.addEventListener("click", () => selectPerson(person));
    person.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectPerson(person);
      }
    });
  });

  if (genoBtn && stage) {
    genoBtn.addEventListener("click", () => {
      const on = stage.classList.toggle("show-geno");
      genoBtn.setAttribute("aria-pressed", String(on));
      genoBtn.textContent = on ? "🙈 Masquer les génotypes" : "👁 Afficher les génotypes";
    });
  }

  /* ---------------------------------------------------------
     2. LABORATOIRE CARYOTYPE
     --------------------------------------------------------- */
  const KARYOTYPES = {
    "normal-f": {
      title: "Femme normale",
      formula: "46,XX",
      sex: "XX",
      desc: "22 paires d'autosomes + une paire XX. Aucune anomalie de nombre ni de structure.",
      points: ["46 chromosomes répartis en 23 paires.", "Les deux chromosomes sexuels sont des X."],
    },
    "normal-m": {
      title: "Homme normal",
      formula: "46,XY",
      sex: "XY",
      desc: "22 paires d'autosomes + une paire XY. Le chromosome Y est plus court que l'X.",
      points: ["46 chromosomes répartis en 23 paires.", "Le père transmet X à ses filles et Y à ses fils."],
    },
    "t21-f": {
      title: "Trisomie 21 — fille",
      formula: "47,XX,+21",
      sex: "XX",
      extra: 21,
      desc: "Trois chromosomes 21 au lieu de deux. La non-disjonction a eu lieu pendant la méiose, le plus souvent chez la mère.",
      points: ["47 chromosomes au total.", "Retard intellectuel et traits morphologiques caractéristiques.", "Risque accru avec l'âge maternel."],
    },
    "t21-m": {
      title: "Trisomie 21 — garçon",
      formula: "47,XY,+21",
      sex: "XY",
      extra: 21,
      desc: "Trois chromosomes 21 au lieu de deux. Le caryotype permet de poser le diagnostic avec certitude.",
      points: ["47 chromosomes au total.", "Atteinte possible de malformations cardiaques.", "Diagnostic prénatal possible par amniocentèse."],
    },
    turner: {
      title: "Syndrome de Turner",
      formula: "45,X",
      sex: "X",
      desc: "Il manque un chromosome X : monosomie du chromosome sexuel. Le caryotype ne comporte que 45 chromosomes.",
      points: ["Femme de petite taille, cou large.", "Stérilité et caractères sexuels secondaires peu développés.", "Anomalie numérique des gonosomes."],
    },
    klinefelter: {
      title: "Syndrome de Klinefelter",
      formula: "47,XXY",
      sex: "XXY",
      desc: "Un chromosome X surnuméraire : trois chromosomes sexuels au lieu de deux.",
      points: ["Homme stérile, souvent de grande taille.", "Gynécomastie et pilosité réduite.", "Anomalie numérique des gonosomes."],
    },
  };

  const karyoSelect = document.getElementById("karyoSelect");
  const karyoGrid = document.getElementById("karyoGrid");
  const karyoPanel = document.getElementById("karyoPanel");

  function autosomeHeight(n, rank) {
    const base = 58 - (n - 1) * 1.15;
    return Math.max(26, Math.round(base - rank * 3));
  }

  function chromEl(kind, height, tilt) {
    const el = document.createElement("i");
    el.className = "chrom chrom--" + kind;
    el.style.setProperty("--h", height + "px");
    el.style.setProperty("--tilt", tilt + "deg");
    return el;
  }

  function renderKaryotype(key) {
    if (!karyoGrid || !karyoPanel) return;
    const cfg = KARYOTYPES[key] || KARYOTYPES["normal-f"];
    karyoGrid.innerHTML = "";

    for (let n = 1; n <= 22; n++) {
      const count = cfg.extra === n ? 3 : 2;
      const pair = document.createElement("div");
      pair.className = "karyo-pair" + (cfg.extra === n ? " is-abnormal" : "");
      pair.innerHTML = '<span class="pair-label">' + n + (cfg.extra === n ? " +1" : "") + "</span>";
      const row = document.createElement("div");
      row.className = "karyo-chroms";
      for (let c = 0; c < count; c++) {
        row.appendChild(chromEl("auto", autosomeHeight(n, c), (c - (count - 1) / 2) * 5 - 2));
      }
      pair.appendChild(row);
      karyoGrid.appendChild(pair);
    }

    const sexPair = document.createElement("div");
    const sexAbnormal = cfg.sex !== "XX" && cfg.sex !== "XY";
    sexPair.className = "karyo-pair karyo-pair--sex" + (sexAbnormal ? " is-abnormal" : "");
    sexPair.innerHTML = '<span class="pair-label">X / Y</span>';
    const sexRow = document.createElement("div");
    sexRow.className = "karyo-chroms";
    const letters = cfg.sex.split("");
    letters.forEach((letter, i) => {
      const h = letter === "Y" ? 26 : 44;
      sexRow.appendChild(chromEl(letter === "Y" ? "y" : "x", h, (i - (letters.length - 1) / 2) * 6 - 2));
    });
    sexPair.appendChild(sexRow);
    karyoGrid.appendChild(sexPair);

    karyoPanel.innerHTML =
      '<span class="kicker">' + cfg.formula + "</span>" +
      "<h4>" + cfg.title + "</h4>" +
      "<p>" + cfg.desc + "</p>" +
      '<ul class="k-list">' + cfg.points.map((p) => "<li>" + p + "</li>").join("") + "</ul>";
  }

  if (karyoSelect) {
    karyoSelect.addEventListener("change", () => renderKaryotype(karyoSelect.value));
    renderKaryotype(karyoSelect.value);
  }

  /* ---------------------------------------------------------
     3. GEL D'ÉLECTROPHORÈSE
     --------------------------------------------------------- */
  const GEL_SAMPLES = [
    {
      name: "Père",
      geno: "A/S",
      role: "porteur sain",
      bands: ["A", "S"],
      note: "Deux bandes : l'allèle A (normal) et l'allèle S. Il est hétérozygote, donc sain mais porteur. Il peut transmettre S à ses enfants.",
    },
    {
      name: "Mère",
      geno: "A/S",
      role: "porteuse saine",
      bands: ["A", "S"],
      note: "Deux bandes : même génotype que le père. Le couple A/S × A/S peut avoir un enfant malade S/S avec une probabilité de 1/4.",
    },
    {
      name: "Sofiane",
      geno: "S/S",
      role: "atteint",
      bands: ["S"],
      note: "Une seule bande basse : les deux allèles sont S. Sofiane est homozygote récessif, donc malade. C'est le cas que l'on repère immédiatement sur un gel.",
    },
    {
      name: "Nadia",
      geno: "A/A",
      role: "saine non porteuse",
      bands: ["A"],
      note: "Une seule bande haute : les deux allèles sont A. Elle est homozygote dominante et ne peut pas transmettre la maladie.",
    },
    {
      name: "Échantillon ?",
      geno: "A/S",
      role: "à identifier",
      bands: ["A", "S"],
      note: "Deux bandes de hauteurs différentes : c'est un hétérozygote A/S, donc un porteur sain. Une seule bande aurait signifié homozygote.",
    },
  ];

  const gel = document.getElementById("gel");
  const gelSamples = document.getElementById("gelSamples");
  const gelInfo = document.getElementById("gelInfo");
  const gelHint = '<span class="pedigree-info__hint">👆 Clique sur un échantillon.</span>';
  let gelActive = -1;

  function bandLegend(bands) {
    if (bands.length === 2) return "deux bandes → hétérozygote " + bands[0] + "/" + bands[1];
    const b = bands[0];
    return "une seule bande " + (b === "A" ? "haute" : "basse") + " → homozygote " + b + "/" + b;
  }

  function selectGel(i) {
    if (!gelInfo) return;
    const s = GEL_SAMPLES[i];
    if (!s) return;
    gelActive = i;
    document.querySelectorAll(".gel-lane, .gel-sample").forEach((el) => {
      el.classList.toggle("is-active", Number(el.dataset.i) === i);
    });
    const phased = s.geno === "A/S" ? "A et S" : s.geno.replace("/", " et ");
    gelInfo.innerHTML =
      "<h4>" + s.name + " — " + s.role + "</h4>" +
      '<dl class="pi-grid">' +
        "<div><dt>Génotype</dt><dd>" + s.geno + "</dd></div>" +
        "<div><dt>Allèles</dt><dd>" + phased + "</dd></div>" +
      "</dl>" +
      "<p><strong>Lecture :</strong> " + bandLegend(s.bands) + ".</p>" +
      "<p>" + s.note + "</p>";
  }

  if (gel) {
    gel.innerHTML = GEL_SAMPLES.map((s, i) =>
      '<button type="button" class="gel-lane" data-i="' + i + '" aria-label="Échantillon ' + s.name + '">' +
        '<span class="well" aria-hidden="true"></span>' +
        s.bands.map((b) => '<span class="band band--' + b.toLowerCase() + '" aria-hidden="true"></span>').join("") +
        '<span class="gel-lane-label">' + s.name + "</span>" +
      "</button>"
    ).join("");
    gel.addEventListener("click", (e) => {
      const lane = e.target.closest(".gel-lane");
      if (lane) selectGel(Number(lane.dataset.i));
    });
  }

  if (gelSamples) {
    gelSamples.innerHTML = GEL_SAMPLES.map((s, i) =>
      '<button type="button" class="gel-sample" data-i="' + i + '">' +
        "<b>" + s.name + "</b><span>clique pour lire</span>" +
      "</button>"
    ).join("");
    gelSamples.addEventListener("click", (e) => {
      const btn = e.target.closest(".gel-sample");
      if (btn) selectGel(Number(btn.dataset.i));
    });
  }

  if (gelInfo) gelInfo.innerHTML = gelHint;

  /* ---------------------------------------------------------
     4. PETIT CONFORT : ÉTAT INITIAL
     --------------------------------------------------------- */
  if (stage) stage.classList.remove("show-geno");
  if (genoBtn) {
    genoBtn.setAttribute("aria-pressed", "false");
    genoBtn.textContent = "👁 Afficher les génotypes";
  }
})();
