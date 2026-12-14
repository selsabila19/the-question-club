(function () {
  const HIS_PROGRESS_KEY = "cs_his_story_progress_v1";
  const HIS_REACTION_KEY = "cs_his_story_lyna_note_v1";

  const hisState = {
    chapterIndex: 0,
    questionIndex: 0,
    answers: {},
    activeSpecial: null
  };

  // Screens
  const hisIntroScreen = document.getElementById("hisIntroScreen");
  const hisQuizScreen = document.getElementById("hisQuizScreen");
  const hisReviewScreen = document.getElementById("hisReviewScreen");
  const hisFinalScreen = document.getElementById("hisFinalScreen");

  // Controls
  const openHisSideBtn = document.getElementById("openHisSideBtn");
  const hisChaptersGrid = document.getElementById("hisChaptersGrid");
  const hisIntroBackBtn = document.getElementById("hisIntroBackBtn");
  const hisTakeBreakBtn = document.getElementById("hisTakeBreakBtn");
  const hisChapterPill = document.getElementById("hisChapterPill");
  const hisProgressLabel = document.getElementById("hisProgressLabel");
  const hisChapterProgressLabel = document.getElementById("hisChapterProgressLabel");
  const hisProgressFill = document.getElementById("hisProgressFill");

  const hisQuestionCard = document.getElementById("hisQuestionCard");
  const hisQuestionKicker = document.getElementById("hisQuestionKicker");
  const hisQuestionText = document.getElementById("hisQuestionText");
  const hisOptionsList = document.getElementById("hisOptionsList");
  const hisAnswerInput = document.getElementById("hisAnswerInput");
  const hisSkipBtn = document.getElementById("hisSkipBtn");
  const hisSaveContinueBtn = document.getElementById("hisSaveContinueBtn");

  const hisReviewList = document.getElementById("hisReviewList");
  const hisSubmitJournalBtn = document.getElementById("hisSubmitJournalBtn");
  const hisCopyAnswersBtn = document.getElementById("hisCopyAnswersBtn");
  const downloadBfAnswersBtn = document.getElementById("downloadBfAnswersBtn");
  const hisCopyFeedback = document.getElementById("hisCopyFeedback");
  const lynaReactionInput = document.getElementById("lynaReactionInput");
  const lynaReactionSaved = document.getElementById("lynaReactionSaved");
  const hisFinalHomeBtn = document.getElementById("hisFinalHomeBtn");

  function hideAllScreens() {
    document.querySelectorAll(".screen").forEach((el) => {
      el.hidden = true;
    });
  }

  function showHisScreen(screenEl) {
    hideAllScreens();
    screenEl.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function loadHisProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(HIS_PROGRESS_KEY) || "null");
      if (saved && typeof saved === "object") {
        hisState.chapterIndex = saved.chapterIndex || 0;
        hisState.questionIndex = saved.questionIndex || 0;
        hisState.answers = saved.answers || {};
      }
    } catch {
      // Ignore
    }
  }

  function saveHisProgress() {
    try {
      localStorage.setItem(
        HIS_PROGRESS_KEY,
        JSON.stringify({
          chapterIndex: hisState.chapterIndex,
          questionIndex: hisState.questionIndex,
          answers: hisState.answers
        })
      );
    } catch {
      // Ignore
    }
  }

  function getAnswerKey() {
    if (hisState.activeSpecial) return `special_${hisState.activeSpecial.id}`;
    return `c${hisState.chapterIndex}_q${hisState.questionIndex}`;
  }

  function renderHisOptions(options, savedVal) {
    hisOptionsList.innerHTML = "";
    if (!Array.isArray(options) || options.length === 0) {
      hisOptionsList.hidden = true;
      hisOptionsList.style.display = "none";
      return;
    }
    hisOptionsList.hidden = false;
    hisOptionsList.style.display = "flex";
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      if (savedVal === opt) btn.classList.add("selected");
      btn.innerHTML = `<span class="option-label" dir="auto">${opt}</span>`;
      btn.addEventListener("click", () => {
        hisOptionsList.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        hisAnswerInput.value = opt;
        hisState.answers[getAnswerKey()] = opt;
        saveHisProgress();
      });
      hisOptionsList.appendChild(btn);
    });
  }

  function renderHisQuestion() {
    if (hisState.activeSpecial) {
      hisQuestionCard.classList.add("special-card-active");
      hisQuestionKicker.textContent = hisState.activeSpecial.badge;
      hisQuestionText.textContent = hisState.activeSpecial.prompt;
      hisOptionsList.innerHTML = "";
      hisOptionsList.hidden = true;
      hisAnswerInput.value = hisState.answers[getAnswerKey()] || "";
      hisSaveContinueBtn.textContent = "Save & Continue →";
      return;
    }

    hisQuestionCard.classList.remove("special-card-active");
    const chapter = HIS_CHAPTERS[hisState.chapterIndex];
    const totalQ = chapter.questions.length;
    const q = chapter.questions[hisState.questionIndex];

    hisChapterPill.textContent = `CHAPTER ${chapter.number} · ${chapter.title.toUpperCase()}`;
    hisProgressLabel.textContent = `Question ${hisState.questionIndex + 1} of ${totalQ}`;
    hisChapterProgressLabel.textContent = `Chapter ${hisState.chapterIndex + 1} of ${HIS_CHAPTERS.length}`;
    hisProgressFill.style.width = `${Math.round(((hisState.questionIndex + 1) / totalQ) * 100)}%`;

    hisQuestionKicker.textContent = chapter.title.toUpperCase();
    hisQuestionText.textContent = q.prompt;
    const savedVal = hisState.answers[getAnswerKey()] || "";
    hisAnswerInput.value = savedVal;
    renderHisOptions(q.options, savedVal);
    hisSaveContinueBtn.textContent = "Save & Continue →";
  }

  function renderHisChapters() {
    if (!hisChaptersGrid) return;
    hisChaptersGrid.innerHTML = "";
    HIS_CHAPTERS.forEach((chapter, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      const variant = idx === 1 ? "blush" : idx === 4 ? "crimson" : "paper";
      card.className = `chapter-card variant-${variant}`;
      card.innerHTML = `
        <div class="card-top-row">
          <div class="card-num-group">
            <span class="card-number">${chapter.number}</span>
            <span class="card-kicker">HIS JOURNAL</span>
          </div>
          <span class="card-arrow-tr" aria-hidden="true">↗</span>
        </div>
        <div class="card-middle">
          <div>
            <h2 class="card-title">${chapter.title}</h2>
            <p class="card-subtitle">${chapter.subtitle}</p>
          </div>
        </div>
        <div class="card-footer">
          <span>${chapter.questions.length} questions</span>
          <span class="card-cta">Open chapter →</span>
        </div>
      `;
      card.addEventListener("click", () => {
        hisState.chapterIndex = idx;
        hisState.questionIndex = 0;
        hisState.activeSpecial = null;
        showHisScreen(hisQuizScreen);
        renderHisQuestion();
      });
      hisChaptersGrid.appendChild(card);
    });
  }

  function advanceHisJournal() {
    if (hisState.activeSpecial) {
      hisState.activeSpecial = null;
      hisState.chapterIndex += 1;
      hisState.questionIndex = 0;
      saveHisProgress();
      renderHisQuestion();
      return;
    }

    const chapter = HIS_CHAPTERS[hisState.chapterIndex];
    if (hisState.questionIndex < chapter.questions.length - 1) {
      hisState.questionIndex += 1;
      saveHisProgress();
      renderHisQuestion();
    } else if (hisState.chapterIndex < HIS_CHAPTERS.length - 1) {
      // Show a Special Card between chapters
      const special = HIS_SPECIAL_CARDS[hisState.chapterIndex % HIS_SPECIAL_CARDS.length];
      hisState.activeSpecial = special;
      saveHisProgress();
      renderHisQuestion();
    } else {
      showReviewScreen();
    }
  }

  function showReviewScreen() {
    hisReviewList.innerHTML = "";
    HIS_CHAPTERS.forEach((chapter, cIdx) => {
      chapter.questions.forEach((q, qIdx) => {
        const key = `c${cIdx}_q${qIdx}`;
        const val = hisState.answers[key] || "";
        if (!val.trim()) return;

        const item = document.createElement("div");
        item.className = "his-review-item";
        item.innerHTML = `<p class="his-review-q" dir="auto"><strong>${chapter.number}.</strong> ${q.prompt}</p>`;

        const textarea = document.createElement("textarea");
        textarea.className = "his-review-input";
        textarea.rows = 2;
        textarea.dir = "auto";
        textarea.value = val;
        textarea.addEventListener("input", () => {
          hisState.answers[key] = textarea.value;
          saveHisProgress();
        });
        item.appendChild(textarea);
        hisReviewList.appendChild(item);
      });
    });

    showHisScreen(hisReviewScreen);
  }

  function showFinalScreen() {
    try {
      lynaReactionInput.value = localStorage.getItem(HIS_REACTION_KEY) || "";
    } catch {
      // Ignore
    }
    hisCopyFeedback.hidden = true;

    // Save to Render Python backend if hosted on Render
    fetch("/api/save-boyfriend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lynaPrivateNote: lynaReactionInput.value.trim(),
        answers: hisState.answers
      })
    }).catch(() => {});

    // Auto-send His Side of the Story to Lyna via Web3Forms if configured
    if (typeof WEB3FORMS_ACCESS_KEY === "string" && WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "YOUR_WEB3FORMS_ACCESS_KEY") {
      const lines = ["C&S — His Side of the Story ♡", ""];
      HIS_CHAPTERS.forEach((chapter, cIdx) => {
        lines.push(`--- ${chapter.number} ${chapter.title} ---`);
        chapter.questions.forEach((q, qIdx) => {
          const ans = hisState.answers[`c${cIdx}_q${qIdx}`];
          if (ans && ans.trim()) {
            lines.push(`${q.prompt}\n→ ${ans.trim()}`);
          }
        });
        lines.push("");
      });
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "C&S — His Side of the Story (New Answers ♡)",
          from_name: "Your Boyfriend",
          message: lines.join("\n")
        })
      })
        .then((res) => res.json())
        .then((data) => {
          if (data && data.success) {
            hisCopyFeedback.textContent = "✓ Automatically sent to Lyna's email!";
            hisCopyFeedback.hidden = false;
          }
        })
        .catch(() => {});
    }

    showHisScreen(hisFinalScreen);
  }

  // Event Listeners
  openHisSideBtn.addEventListener("click", () => {
    loadHisProgress();
    renderHisChapters();
    showHisScreen(hisIntroScreen);
  });

  hisIntroBackBtn.addEventListener("click", () => {
    showHisScreen(document.getElementById("homeScreen"));
  });

  hisTakeBreakBtn.addEventListener("click", () => {
    const val = hisAnswerInput.value.trim();
    if (val) hisState.answers[getAnswerKey()] = val;
    saveHisProgress();
    showHisScreen(document.getElementById("homeScreen"));
  });

  hisSaveContinueBtn.addEventListener("click", () => {
    const val = hisAnswerInput.value.trim();
    if (val) {
      hisState.answers[getAnswerKey()] = val;
      saveHisProgress();
    }
    advanceHisJournal();
  });

  hisSkipBtn.addEventListener("click", () => {
    advanceHisJournal();
  });

  hisSubmitJournalBtn.addEventListener("click", showFinalScreen);

  hisCopyAnswersBtn.addEventListener("click", async () => {
    const lines = ["C&S — His Side of the Story ♡", ""];
    HIS_CHAPTERS.forEach((chapter, cIdx) => {
      lines.push(`--- ${chapter.number} ${chapter.title} ---`);
      chapter.questions.forEach((q, qIdx) => {
        const ans = hisState.answers[`c${cIdx}_q${qIdx}`];
        if (ans && ans.trim()) {
          lines.push(`${q.prompt}\n→ ${ans.trim()}`);
        }
      });
      lines.push("");
    });
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      hisCopyFeedback.hidden = false;
    } catch {
      hisCopyFeedback.textContent = "Clipboard blocked—please copy manually.";
      hisCopyFeedback.hidden = false;
    }
  });

  if (downloadBfAnswersBtn) {
    downloadBfAnswersBtn.addEventListener("click", () => {
      const answeredList = [];
      HIS_CHAPTERS.forEach((chapter, cIdx) => {
        chapter.questions.forEach((q, qIdx) => {
          const ans = hisState.answers[`c${cIdx}_q${qIdx}`];
          if (ans && ans.trim()) {
            answeredList.push({
              chapter: `${chapter.number} ${chapter.title}`,
              question: q.prompt,
              answer: ans.trim()
            });
          }
        });
      });
      HIS_SPECIAL_CARDS.forEach((card) => {
        const ans = hisState.answers[`special_${card.id}`];
        if (ans && ans.trim()) {
          answeredList.push({
            chapter: card.badge,
            question: card.prompt,
            answer: ans.trim()
          });
        }
      });

      const payload = {
        section: "C&S — His Side of the Story",
        savedAt: new Date().toISOString(),
        lynaPrivateNote: lynaReactionInput.value.trim(),
        answers: answeredList
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "boyfriend-answers.json";
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  lynaReactionInput.addEventListener("input", () => {
    try {
      localStorage.setItem(HIS_REACTION_KEY, lynaReactionInput.value);
      lynaReactionSaved.hidden = !lynaReactionInput.value.trim();
    } catch {
      // Ignore
    }
  });

  hisFinalHomeBtn.addEventListener("click", () => {
    showHisScreen(document.getElementById("homeScreen"));
  });
})();
