/* =========================================================
   Échiquier de croisement interactif — monohybridisme
   ========================================================= */
(function () {
  "use strict";

  const root = document.getElementById("punnett");
  if (!root) return;

  const select1 = document.getElementById("parent1");
  const select2 = document.getElementById("parent2");
  const preset = document.getElementById("punnettPreset");
  const ratiosBox = document.getElementById("punnettRatios");
  const note = document.getElementById("punnettNote");

  const GAMETES = {
    AA: ["A", "A"],
    Aa: ["A", "a"],
    aa: ["a", "a"],
  };

  function genotype(a, b) {
    if (a === "A" && b === "A") return "A/A";
    if (a === "a" && b === "a") return "a/a";
    return "A/a";
  }

  function phenotypeClass(gen) {
    if (gen === "A/A" || gen === "A/a") return "pheno-A";
    return "pheno-a";
  }

  function render() {
    const p1 = select1.value;
    const p2 = select2.value;
    const g1 = GAMETES[p1];
    const g2 = GAMETES[p2];

    root.innerHTML = "";

    // ligne d'en-tête
    const corner = document.createElement("div");
    corner.className = "cell corner";
    corner.setAttribute("aria-hidden", "true");
    root.appendChild(corner);

    g1.forEach((g) => {
      const head = document.createElement("div");
      head.className = "cell head";
      head.textContent = g;
      root.appendChild(head);
    });

    const counts = { "A/A": 0, "A/a": 0, "a/a": 0 };
    let genIndex = 0;

    g2.forEach((gFemale) => {
      const rowHead = document.createElement("div");
      rowHead.className = "cell head";
      rowHead.textContent = gFemale;
      root.appendChild(rowHead);

      g1.forEach((gMale) => {
        const gen = genotype(gMale, gFemale);
        counts[gen] += 1;

        const cell = document.createElement("div");
        cell.className = "cell gen " + phenotypeClass(gen);
        cell.textContent = gen;
        cell.style.animationDelay = genIndex * 70 + "ms";
        root.appendChild(cell);
        genIndex += 1;
      });
    });

    requestAnimationFrame(() => {
      root.querySelectorAll(".cell.gen").forEach((c) => c.classList.add("show"));
    });

    // proportions
    const total = 4;
    const rows = [
      ["A/A", counts["A/A"], "var(--red)"],
      ["A/a", counts["A/a"], "var(--violet)"],
      ["a/a", counts["a/a"], "var(--green)"],
    ];

    ratiosBox.innerHTML = rows
      .map(([label, n, color]) => {
        const pct = Math.round((n / total) * 100);
        return `
          <div class="ratio-row">
            <span>${label}</span>
            <span class="rbar"><i data-w="${pct}" style="background:${color}"></i></span>
            <span class="pct">${pct} %</span>
          </div>`;
      })
      .join("");

    requestAnimationFrame(() => {
      ratiosBox.querySelectorAll(".rbar i").forEach((bar, i) => {
        setTimeout(() => {
          bar.style.width = bar.dataset.w + "%";
        }, 120 + i * 90);
      });
    });

    // phénotypes
    const dominant = counts["A/A"] + counts["A/a"];
    const recessive = counts["a/a"];
    const parts = [];
    if (dominant) parts.push(`${(dominant / total) * 100} % [A]`);
    if (recessive) parts.push(`${(recessive / total) * 100} % [a]`);

    let message = "Phénotypes : " + parts.join(" · ") + ".";

    if (p1 === "Aa" && p2 === "Aa") {
      message += " C'est le croisement F1 × F1 : on retrouve 3/4 [A] et 1/4 [a].";
    } else if ((p1 === "AA" && p2 === "aa") || (p1 === "aa" && p2 === "AA")) {
      message += " F1 est homogène : les parents sont des lignées pures.";
    } else if (p1 === "aa" && p2 === "aa") {
      message += " Toute la descendance est homozygote récessive.";
    } else if (p1 === "AA" && p2 === "AA") {
      message += " Toute la descendance est homozygote dominante.";
    } else if (p1 === "Aa" || p2 === "Aa") {
      const other = p1 === "Aa" ? p2 : p1;
      if (other === "aa") message += " C'est un test-cross : il révèle le génotype A/a.";
      else message += " Un parent hétérozygote suffit à faire apparaître l'allèle a.";
    }

    note.textContent = message;
  }

  select1.addEventListener("change", render);
  select2.addEventListener("change", render);

  if (preset) {
    preset.addEventListener("click", () => {
      select1.value = "Aa";
      select2.value = "Aa";
      render();
    });
  }

  render();
})();
