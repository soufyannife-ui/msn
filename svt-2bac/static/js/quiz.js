/* =========================================================
   QCM interactif — chargé depuis l'API Flask
   ========================================================= */
(function () {
  "use strict";

  const app = document.getElementById("quiz-app");
  if (!app) return;

  const slug = app.dataset.lesson;
  const letters = ["A", "B", "C", "D"];

  let questions = [];
  let index = 0;
  let score = 0;
  let locked = false;
  let best = null;

  function shell(inner) {
    app.innerHTML = inner;
  }

  function startScreen() {
    shell(`
      <div class="quiz-result">
        <p class="score" style="font-size:2.6rem">${questions.length} questions</p>
        <p>Une seule bonne réponse par question. Prends ton temps, lis bien les propositions.</p>
        <div class="quiz-actions">
          <button class="btn btn--red" id="quizStart" type="button">Commencer le QCM ✍️</button>
        </div>
      </div>
    `);
    document.getElementById("quizStart").addEventListener("click", () => {
      index = 0;
      score = 0;
      renderQuestion();
    });
  }

  function dots() {
    return questions
      .map((_q, i) => {
        let cls = "";
        if (i < index) cls = "done";
        if (i === index) cls = "now";
        return `<i class="${cls}"></i>`;
      })
      .join("");
  }

  function renderQuestion() {
    locked = false;
    const q = questions[index];
    const isLast = index === questions.length - 1;

    shell(`
      <div class="quiz-top">
        <span>Question ${index + 1} / ${questions.length}</span>
        <span>Score : <strong>${score}</strong></span>
      </div>
      <div class="quiz-dots" aria-hidden="true">${dots()}</div>
      <p class="quiz-q">${q.q}</p>
      <div class="quiz-options" id="quizOptions">
        ${q.options
          .map(
            (opt, i) => `
          <button type="button" data-index="${i}">
            <strong style="color:var(--red);margin-right:8px">${letters[i]}.</strong>${opt}
          </button>`
          )
          .join("")}
      </div>
      <div class="quiz-feedback" id="quizFeedback" aria-live="polite"></div>
      <div class="quiz-actions" id="quizActions"></div>
    `);

    document.getElementById("quizOptions").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-index]");
      if (btn) answer(Number(btn.dataset.index));
    });

    app.querySelectorAll("#quizOptions button").forEach((btn) => {
      btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          answer(Number(btn.dataset.index));
        }
      });
    });

    if (isLast) {
      // rien de spécial : le bouton de fin apparaît après la réponse
    }
  }

  function answer(choice) {
    if (locked) return;
    locked = true;

    const q = questions[index];
    const options = Array.from(document.querySelectorAll("#quizOptions button"));
    const feedback = document.getElementById("quizFeedback");
    const actions = document.getElementById("quizActions");
    const isCorrect = choice === q.answer;

    options.forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add("correct");
      if (i === choice && !isCorrect) btn.classList.add("wrong");
    });

    feedback.className = "quiz-feedback " + (isCorrect ? "ok" : "no");
    feedback.innerHTML = isCorrect
      ? `<strong>✔ Exact !</strong> ${q.why}`
      : `<strong>✘ Pas tout à fait.</strong> La bonne réponse est <strong>${letters[q.answer]} — ${q.options[q.answer]}</strong>.<br>${q.why}`;

    if (isCorrect) score += 1;

    const isLast = index === questions.length - 1;
    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "btn " + (isLast ? "btn--red" : "btn--blue");
    nextBtn.textContent = isLast ? "Voir mon score 🎯" : "Question suivante →";
    nextBtn.addEventListener("click", () => {
      if (isLast) {
        finish();
      } else {
        index += 1;
        renderQuestion();
      }
    });
    actions.appendChild(nextBtn);
    nextBtn.focus({ preventScroll: false });
  }

  function finish() {
    const total = questions.length;
    const pct = Math.round((score / total) * 100);

    let message = "Retourne voir les schémas, puis retente : tu vas y arriver.";
    if (pct === 100) message = "Sans faute ! Le tableau blanc n'a plus de secret pour toi. 🏆";
    else if (pct >= 75) message = "Très bon travail ! Encore un petit tour sur les points fragiles.";
    else if (pct >= 50) message = "C'est en progrès. Relis la partie « méthode » puis retente.";

    shell(`
      <div class="quiz-result">
        <p class="score">${score} / ${total}</p>
        <p><strong>${pct} %</strong> — ${message}</p>
        <p class="best" id="quizBest">Enregistrement du score…</p>
        <div class="quiz-actions">
          <button class="btn btn--blue" id="quizRetry" type="button">↺ Recommencer</button>
          <a class="btn btn--ghost" href="#bilan">Revoir le bilan</a>
        </div>
      </div>
    `);

    document.getElementById("quizRetry").addEventListener("click", () => {
      index = 0;
      score = 0;
      renderQuestion();
    });

    if (pct >= 75) {
      const rect = app.getBoundingClientRect();
      window.burstConfetti(rect.left + rect.width / 2, rect.top + 120);
    }

    fetch("/api/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: slug, score: score, total: total }),
    })
      .then((res) => res.json())
      .then((data) => {
        const bestEl = document.getElementById("quizBest");
        if (!bestEl) return;
        if (data.ok && data.progress && data.progress[slug]) {
          best = data.progress[slug].best;
          bestEl.textContent = `Meilleur score enregistré : ${best} / ${total}`;
        } else {
          bestEl.textContent = "Score non enregistré.";
        }
      })
      .catch(() => {
        const bestEl = document.getElementById("quizBest");
        if (bestEl) bestEl.textContent = "Serveur indisponible : score non enregistré.";
      });
  }

  fetch("/api/quiz/" + encodeURIComponent(slug))
    .then((res) => {
      if (!res.ok) throw new Error("quiz introuvable");
      return res.json();
    })
    .then((data) => {
      questions = (data.questions || []).map((q) => {
        // mélange des propositions pour que la bonne réponse ne soit pas toujours A
        const order = q.options.map((_opt, i) => i);
        for (let i = order.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [order[i], order[j]] = [order[j], order[i]];
        }
        return {
          q: q.q,
          options: order.map((i) => q.options[i]),
          answer: order.indexOf(q.answer),
          why: q.why,
        };
      });
      if (!questions.length) throw new Error("quiz vide");
      startScreen();
    })
    .catch(() => {
      shell(
        `<div class="quiz-feedback no">
           Impossible de charger le QCM. Vérifie que le serveur Flask est bien lancé,
           puis recharge la page.
         </div>`
      );
    });
})();
