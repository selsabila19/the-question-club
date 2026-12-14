(function () {
  const STORAGE_KEY = "cs_question_club_deep_answers_v1";
  const PROFILE_KEY = "cs_question_club_bf_profile_v1";
  const CUSTOM_BANK_KEY = "cs_question_club_custom_bank_v1";

  // Load any girlfriend-edited questions/answers from localStorage
  function loadChapters() {
    try {
      const saved = JSON.parse(localStorage.getItem(CUSTOM_BANK_KEY) || "null");
      if (Array.isArray(saved) && saved.length === QUIZ_CHAPTERS.length) {
        return saved;
      }
    } catch {
      // Fallback to defaults
    }
    return JSON.parse(JSON.stringify(QUIZ_CHAPTERS));
  }

  let chaptersData = loadChapters();

  const state = {
    profile: null,
    currentChapterIndex: 0,
    currentChapter: null,
    questionIndex: 0,
    selectedOption: null,
    revealed: false,
    score: 0,
    totalGradable: 0,
    discovered: [],
    lastShareText: "",
    activeSpecialCard: null
  };

  // DOM Elements
  const loginScreen = document.getElementById("loginScreen");
  const loginForm = document.getElementById("loginForm");
  const bfNameInput = document.getElementById("bfName");
  const bfAnniversaryInput = document.getElementById("bfAnniversary");
  const bfSnackInput = document.getElementById("bfSnack");

  const homeScreen = document.getElementById("homeScreen");
  const quizScreen = document.getElementById("quizScreen");
  const resultsScreen = document.getElementById("resultsScreen");
  const chaptersGrid = document.getElementById("chaptersGrid");

  const copyResultBtn = document.getElementById("copyResultBtn");
  const downloadGfAnswersBtn = document.getElementById("downloadGfAnswersBtn");
  const copyFeedback = document.getElementById("copyFeedback");

  const questionCard = document.getElementById("questionCard");
  const openCreatorBtn = document.getElementById("openCreatorBtn");
  const creatorModal = document.getElementById("creatorModal");
  const creatorModalBody = document.getElementById("creatorModalBody");
  const closeCreatorBtn = document.getElementById("closeCreatorBtn");
  const saveCreatorBtn = document.getElementById("saveCreatorBtn");
  const resetCreatorBtn = document.getElementById("resetCreatorBtn");

  const brandHomeBtn = document.getElementById("brandHomeBtn");
  const backToHomeBtn = document.getElementById("backToHomeBtn");
  const quizChapterPill = document.getElementById("quizChapterPill");
  const progressLabel = document.getElementById("progressLabel");
  const scoreBadge = document.getElementById("scoreBadge");
  const progressBar = document.getElementById("progressBar");
  const progressFill = document.getElementById("progressFill");

  const questionKicker = document.getElementById("questionKicker");
  const questionText = document.getElementById("questionText");
  const optionsList = document.getElementById("optionsList");
  const openEndedBox = document.getElementById("openEndedBox");
  const openEndedInput = document.getElementById("openEndedInput");
  const savedIndicator = document.getElementById("savedIndicator");

  const revealPanel = document.getElementById("revealPanel");
  const revealBadge = document.getElementById("revealBadge");
  const revealAnswer = document.getElementById("revealAnswer");
  const revealNote = document.getElementById("revealNote");
  const primaryActionBtn = document.getElementById("primaryActionBtn");

  const resultsBadge = document.getElementById("resultsBadge");
  const resultsTitle = document.getElementById("resultsTitle");
  const resultsSubtitle = document.getElementById("resultsSubtitle");
  const resultsScoreBox = document.getElementById("resultsScoreBox");
  const finalScoreNumber = document.getElementById("finalScoreNumber");
  const finalScoreCaption = document.getElementById("finalScoreCaption");
  const discoveredHeading = document.getElementById("discoveredHeading");
  const discoveredList = document.getElementById("discoveredList");

  function getChapterIconSvg(iconName) {
    const sparkle = `<path d="M36 4l1.2 3.8L41 9l-3.8 1.2L36 14l-1.2-3.8L31 9l3.8-1.2L36 4z" stroke="currentColor" stroke-width="1.3" fill="none"/>`;
    switch (iconName) {
      case "book":
        return `<svg class="card-icon" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          ${sparkle}
          <path d="M8 14c4-2 9-2 13 1v19c-4-2-9-2-13 0V14z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M34 14c-4-2-9-2-13 1v19c4-2 9-2 13 0V14z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
        </svg>`;
      case "arrows":
        return `<svg class="card-icon" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          ${sparkle}
          <path d="M8 16h8l10 14h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M30 26l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M8 30h8l10-14h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M30 12l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      case "heart":
        return `<svg class="card-icon" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          ${sparkle}
          <path d="M21 35s-11-6.8-11-15.2C10 15.6 13.2 13 16.8 13c2.2 0 3.7 1.1 4.2 2.2.5-1.1 2-2.2 4.2-2.2 3.6 0 6.8 2.6 6.8 6.8C32 28.2 21 35 21 35z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
        </svg>`;
      case "chat":
      default:
        return `<svg class="card-icon" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          ${sparkle}
          <path d="M10 21c0-5.5 5.4-10 12-10s12 4.5 12 10-5.4 10-12 10c-1.8 0-3.5-.3-5-.9L11 33l1.6-4.5C11 26.7 10 24 10 21z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
        </svg>`;
    }
  }

  function renderHomeChapters() {
    chaptersGrid.innerHTML = "";
    chaptersData.forEach((chapter) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `chapter-card variant-${chapter.variant}`;
      card.innerHTML = `
        <div class="card-top-row">
          <div class="card-num-group">
            <span class="card-number">${chapter.number}</span>
            <span class="card-kicker">${chapter.kicker}</span>
          </div>
          <span class="card-arrow-tr" aria-hidden="true">↗</span>
        </div>
        <div class="card-middle">
          <div>
            <h2 class="card-title">${chapter.title}</h2>
            <p class="card-subtitle">${chapter.subtitle}</p>
          </div>
          ${getChapterIconSvg(chapter.icon)}
        </div>
        <div class="card-footer">
          <span>${chapter.questions.length} questions · ${chapter.duration}</span>
          <span class="card-cta">${chapter.cta} →</span>
        </div>
      `;
      card.addEventListener("click", () => startChapter(chapter.id));
      chaptersGrid.appendChild(card);
    });
  }

  function showScreen(screen) {
    loginScreen.hidden = screen !== "login";
    homeScreen.hidden = screen !== "home";
    quizScreen.hidden = screen !== "quiz";
    resultsScreen.hidden = screen !== "results";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startChapter(chapterId) {
    const idx = chaptersData.findIndex((c) => c.id === chapterId);
    if (idx === -1) return;

    state.currentChapterIndex = idx;
    state.currentChapter = chaptersData[idx];
    state.questionIndex = 0;
    state.selectedOption = null;
    state.revealed = false;
    state.score = 0;
    state.totalGradable = 0;
    state.discovered = [];
    state.activeSpecialCard = null;

    quizChapterPill.textContent = `${state.currentChapter.number} · ${state.currentChapter.title.toUpperCase()}`;
    showScreen("quiz");
    renderQuestion();
  }

  function loadSavedDeepAnswers() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveDeepAnswer(qIndex, text) {
    const all = loadSavedDeepAnswers();
    all[`q_${qIndex}`] = text;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch {
      // Ignore storage quota errors
    }
  }

  function renderSpecialCard(card) {
    questionCard.classList.add("special-card-active");
    questionKicker.textContent = card.badge;
    questionText.setAttribute("dir", "auto");
    questionText.textContent = card.prompt;
    revealPanel.hidden = true;
    optionsList.innerHTML = "";
    optionsList.hidden = true;
    openEndedBox.hidden = false;
    openEndedInput.value = "";
    savedIndicator.hidden = true;
    primaryActionBtn.disabled = true;
    primaryActionBtn.textContent = "Save & Continue to Next Chapter →";
  }

  function renderQuestion() {
    if (state.activeSpecialCard) {
      renderSpecialCard(state.activeSpecialCard);
      return;
    }

    questionCard.classList.remove("special-card-active");
    const chapter = state.currentChapter;
    const total = chapter.questions.length;
    const q = chapter.questions[state.questionIndex];

    state.selectedOption = null;
    state.revealed = false;

    // Progress
    const pct = Math.round(((state.questionIndex + 1) / total) * 100);
    progressLabel.textContent = `Question ${state.questionIndex + 1} of ${total}`;
    progressBar.setAttribute("aria-valuenow", String(pct));
    progressFill.style.width = `${pct}%`;

    if (chapter.mode === "scored") {
      scoreBadge.hidden = false;
      scoreBadge.textContent = `Score: ${state.score}/${total}`;
    } else {
      scoreBadge.hidden = true;
    }

    questionKicker.textContent = chapter.kicker;
    questionText.setAttribute("dir", "auto");
    questionText.textContent = q.prompt;
    revealPanel.hidden = true;

    if (chapter.mode === "open-ended") {
      optionsList.innerHTML = "";
      optionsList.hidden = true;
      openEndedBox.hidden = false;

      const saved = loadSavedDeepAnswers();
      openEndedInput.value = saved[`q_${state.questionIndex}`] || "";
      savedIndicator.hidden = !openEndedInput.value.trim();

      primaryActionBtn.disabled = !openEndedInput.value.trim();
      const isLastChapter = state.currentChapterIndex === QUIZ_CHAPTERS.length - 1;
      primaryActionBtn.textContent =
        state.questionIndex === total - 1
          ? isLastChapter
            ? "Save & See Your Results →"
            : "Save & Go to Next Chapter →"
          : "Save & Next Question →";
    } else {
      openEndedBox.hidden = true;
      optionsList.hidden = false;
      optionsList.className =
        chapter.mode === "would-you-rather" ? "options-list two-col" : "options-list";
      optionsList.innerHTML = "";

      q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.innerHTML = `<span class="option-label" dir="auto">${opt}</span>`;
        btn.addEventListener("click", () => selectOption(idx));
        optionsList.appendChild(btn);
      });

      primaryActionBtn.disabled = true;
      primaryActionBtn.textContent = "Reveal Her Answer";
    }
  }

  function selectOption(index) {
    if (state.revealed) return;
    const q = state.currentChapter.questions[state.questionIndex];
    const buttons = optionsList.querySelectorAll(".option-btn");

    if (q.multiSelect) {
      if (!Array.isArray(state.selectedOption)) {
        state.selectedOption = [];
      }
      const pos = state.selectedOption.indexOf(index);
      if (pos === -1) {
        state.selectedOption.push(index);
      } else {
        state.selectedOption.splice(pos, 1);
      }
      buttons.forEach((btn, idx) => {
        btn.classList.toggle("selected", state.selectedOption.includes(idx));
      });
      primaryActionBtn.disabled = state.selectedOption.length === 0;
    } else {
      state.selectedOption = index;
      buttons.forEach((btn, idx) => {
        btn.classList.toggle("selected", idx === index);
      });
      primaryActionBtn.disabled = false;
    }
  }

  function handlePrimaryAction() {
    if (state.activeSpecialCard) {
      const answerText = openEndedInput.value.trim();
      if (!answerText) return;
      state.discovered.push({
        prompt: `${state.activeSpecialCard.badge}: ${state.activeSpecialCard.prompt}`,
        answer: answerText
      });
      state.activeSpecialCard = null;
      state.currentChapterIndex += 1;
      state.currentChapter = chaptersData[state.currentChapterIndex];
      state.questionIndex = 0;
      quizChapterPill.textContent = `${state.currentChapter.number} · ${state.currentChapter.title.toUpperCase()}`;
      renderQuestion();
      return;
    }

    const chapter = state.currentChapter;
    const total = chapter.questions.length;
    const q = chapter.questions[state.questionIndex];

    if (chapter.mode === "open-ended") {
      const answerText = openEndedInput.value.trim();
      if (!answerText) return;
      saveDeepAnswer(state.questionIndex, answerText);
      state.discovered.push({
        prompt: q.prompt,
        answer: answerText
      });
      advanceOrFinish();
      return;
    }

    if (!state.revealed) {
      // Reveal her answer
      state.revealed = true;
      const buttons = optionsList.querySelectorAll(".option-btn");
      const herIndices = q.multiSelect && Array.isArray(q.herAnswerIndices)
        ? q.herAnswerIndices
        : [q.herAnswerIndex];

      const isMatch = q.multiSelect
        ? Array.isArray(state.selectedOption) &&
          state.selectedOption.length === herIndices.length &&
          herIndices.every((i) => state.selectedOption.includes(i))
        : state.selectedOption === q.herAnswerIndex;

      state.totalGradable += 1;
      if (isMatch) {
        state.score += 1;
        if (chapter.mode === "scored") {
          scoreBadge.textContent = `Score: ${state.score}/${state.totalGradable}`;
        }
      }

      buttons.forEach((btn, idx) => {
        btn.disabled = true;
        if (herIndices.includes(idx)) {
          btn.classList.add(chapter.mode === "scored" && isMatch ? "correct" : "her-pick");
          const tag = document.createElement("span");
          tag.className = "option-tag";
          tag.textContent = "Her pick ♡";
          btn.appendChild(tag);
        }
      });

      revealBadge.textContent =
        chapter.mode === "scored"
          ? isMatch
            ? "YOU NAILED IT! ♡"
            : "HER ACTUAL ANSWER"
          : chapter.mode === "would-you-rather"
          ? isMatch
            ? "SAME WAVELENGTH! ♡"
            : "HER CHOICE"
          : "HER ANSWER";

      const answerText = herIndices.map((i) => q.options[i]).join(" + ");
      revealAnswer.textContent = answerText;
      revealNote.textContent = q.note || "";
      revealPanel.hidden = false;

      state.discovered.push({
        prompt: q.prompt,
        answer: answerText
      });

      const isLastChapter = state.currentChapterIndex === QUIZ_CHAPTERS.length - 1;
      primaryActionBtn.textContent =
        state.questionIndex === total - 1
          ? isLastChapter
            ? "See Your Results →"
            : "Continue to Next Chapter →"
          : "Next Question →";
    } else {
      advanceOrFinish();
    }
  }

  function advanceOrFinish() {
    const total = state.currentChapter.questions.length;
    if (state.questionIndex < total - 1) {
      state.questionIndex += 1;
      renderQuestion();
    } else if (state.currentChapterIndex < chaptersData.length - 1) {
      // Show a Special Random Card between chapters
      const specialCard = SPECIAL_RANDOM_CARDS[state.currentChapterIndex % SPECIAL_RANDOM_CARDS.length];
      if (specialCard) {
        state.activeSpecialCard = specialCard;
        renderQuestion();
      } else {
        state.currentChapterIndex += 1;
        state.currentChapter = chaptersData[state.currentChapterIndex];
        state.questionIndex = 0;
        quizChapterPill.textContent = `${state.currentChapter.number} · ${state.currentChapter.title.toUpperCase()}`;
        renderQuestion();
      }
    } else {
      showResults();
    }
  }

  function computeOverallRanking(score, totalGradable, totalDiscovered) {
    const accuracyPct = totalGradable > 0 ? Math.round((score / totalGradable) * 100) : 100;
    const openEndedCount = Math.max(0, totalDiscovered - totalGradable);
    const totalRank = accuracyPct + openEndedCount;

    let rankTitle = "IN TRAINING (BRIBE SNACK REQUIRED)";
    if (totalRank >= 105) rankTitle = "CERTIFIED SOULMATE ♡";
    else if (totalRank >= 90) rankTitle = "BOYFRIEND OF THE YEAR";
    else if (totalRank >= 75) rankTitle = "ADORABLY CLOSE";

    return {
      scoreText: `${totalRank}/100`,
      rankTitle,
      detail: `${score}/${totalGradable} matched + ${openEndedCount} heart-felt answers`
    };
  }

  function showResults() {
    const bfName = (state.profile && state.profile.name) || "Your Boyfriend";
    const bfSnack = (state.profile && state.profile.snack) || "your favorite snack";
    const { scoreText, rankTitle, detail } = computeOverallRanking(
      state.score,
      state.totalGradable,
      state.discovered.length
    );

    resultsBadge.textContent = "ALL CHAPTERS COMPLETE ♡";
    resultsScoreBox.hidden = false;
    finalScoreNumber.textContent = scoreText;
    finalScoreCaption.textContent = `RANK: ${rankTitle} (${detail})`;

    if (state.totalGradable > 0 && state.score === state.totalGradable) {
      resultsTitle.textContent = `Soulmate status unlocked, ${bfName}.`;
      resultsSubtitle.textContent = "You completed every chapter and know me dangerously well!";
    } else if (state.totalGradable > 0 && state.score >= Math.ceil(state.totalGradable / 2)) {
      resultsTitle.textContent = `Pretty impressive, ${bfName}.`;
      resultsSubtitle.textContent = "You know the big things—and just learned a few cute extras.";
    } else {
      resultsTitle.textContent = `All done, ${bfName}!`;
      resultsSubtitle.textContent = `Send her your results (and maybe ${bfSnack} too) ♡`;
    }
    discoveredHeading.textContent = "Everything you discovered & shared";

    discoveredList.innerHTML = "";
    state.discovered.forEach((item) => {
      const li = document.createElement("li");
      li.className = "discovered-item";
      li.innerHTML = `
        <p class="discovered-q">${item.prompt}</p>
        <p class="discovered-a">${item.answer}</p>
      `;
      discoveredList.appendChild(li);
    });

    // Build shareable text for her
    const lines = [
      `C&S — The Question Club ♡`,
      `Player: ${bfName}`,
      `Overall Ranking: ${scoreText} (${rankTitle})`,
      ``,
      ...state.discovered.map((d, i) => `${i + 1}. ${d.prompt}\n→ ${d.answer}`)
    ];
    state.lastShareText = lines.join("\n");
    copyFeedback.hidden = true;

    // Save to Render Python backend if hosted on Render
    fetch("/api/save-girlfriend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        playerProfile: state.profile || {},
        ranking: `${scoreText} — ${rankTitle}`,
        answers: state.discovered
      })
    }).catch(() => {});

    // Auto-send to Lyna via Web3Forms if configured
    if (typeof WEB3FORMS_ACCESS_KEY === "string" && WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "YOUR_WEB3FORMS_ACCESS_KEY") {
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `C&S Question Club — ${bfName}'s Results (${scoreText})`,
          from_name: bfName,
          message: state.lastShareText
        })
      })
        .then((res) => res.json())
        .then((data) => {
          if (data && data.success) {
            copyFeedback.textContent = "✓ Automatically sent to Lyna's email!";
            copyFeedback.hidden = false;
          }
        })
        .catch(() => {});
    }

    showScreen("results");
  }

  // Event Listeners
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const profile = {
      name: bfNameInput.value.trim(),
      anniversary: bfAnniversaryInput.value.trim(),
      snack: bfSnackInput.value.trim()
    };
    state.profile = profile;
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
    showScreen("home");
  });

  copyResultBtn.addEventListener("click", async () => {
    if (!state.lastShareText) return;
    try {
      await navigator.clipboard.writeText(state.lastShareText);
      copyFeedback.hidden = false;
    } catch {
      copyFeedback.textContent = "Select & copy from WhatsApp button if clipboard is blocked.";
      copyFeedback.hidden = false;
    }
  });

  if (downloadGfAnswersBtn) {
    downloadGfAnswersBtn.addEventListener("click", () => {
      const payload = {
        section: "C&S — The Question Club (The Lyna Edition)",
        savedAt: new Date().toISOString(),
        playerProfile: state.profile || {},
        ranking: finalScoreNumber.textContent + " — " + finalScoreCaption.textContent,
        answers: state.discovered
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "girlfriend-answers.json";
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  brandHomeBtn.addEventListener("click", () => {
    showScreen(state.profile ? "home" : "login");
  });
  backToHomeBtn.addEventListener("click", () => showScreen("home"));

  primaryActionBtn.addEventListener("click", handlePrimaryAction);

  openEndedInput.addEventListener("input", () => {
    const val = openEndedInput.value.trim();
    primaryActionBtn.disabled = !val;
    if (val) {
      saveDeepAnswer(state.questionIndex, val);
      savedIndicator.hidden = false;
    } else {
      savedIndicator.hidden = true;
    }
  });

  // Girlfriend Creator Mode
  function openCreatorModal() {
    creatorModalBody.innerHTML = "";
    chaptersData.forEach((chapter, cIdx) => {
      const section = document.createElement("div");
      section.innerHTML = `<h3 class="creator-chapter-title">${chapter.number} · ${chapter.title}</h3>`;

      chapter.questions.forEach((q, qIdx) => {
        const item = document.createElement("div");
        item.className = "creator-q-item";

        const promptInput = document.createElement("input");
        promptInput.type = "text";
        promptInput.className = "creator-q-prompt";
        promptInput.dir = "auto";
        promptInput.value = q.prompt;
        promptInput.dataset.cIdx = String(cIdx);
        promptInput.dataset.qIdx = String(qIdx);
        item.appendChild(promptInput);

        if (Array.isArray(q.options) && q.options.length > 0) {
          const select = document.createElement("select");
          select.className = "creator-q-select";
          select.dataset.cIdx = String(cIdx);
          select.dataset.qIdx = String(qIdx);
          q.options.forEach((opt, oIdx) => {
            const optionEl = document.createElement("option");
            optionEl.value = String(oIdx);
            optionEl.textContent = `Her answer: ${opt}`;
            if (oIdx === q.herAnswerIndex) optionEl.selected = true;
            select.appendChild(optionEl);
          });
          item.appendChild(select);
        }

        section.appendChild(item);
      });

      creatorModalBody.appendChild(section);
    });

    creatorModal.hidden = false;
  }

  if (openCreatorBtn) openCreatorBtn.addEventListener("click", openCreatorModal);
  closeCreatorBtn.addEventListener("click", () => {
    creatorModal.hidden = true;
  });

  saveCreatorBtn.addEventListener("click", () => {
    creatorModalBody.querySelectorAll(".creator-q-prompt").forEach((input) => {
      const cIdx = Number(input.dataset.cIdx);
      const qIdx = Number(input.dataset.qIdx);
      if (input.value.trim()) {
        chaptersData[cIdx].questions[qIdx].prompt = input.value.trim();
      }
    });
    creatorModalBody.querySelectorAll(".creator-q-select").forEach((select) => {
      const cIdx = Number(select.dataset.cIdx);
      const qIdx = Number(select.dataset.qIdx);
      chaptersData[cIdx].questions[qIdx].herAnswerIndex = Number(select.value);
    });
    try {
      localStorage.setItem(CUSTOM_BANK_KEY, JSON.stringify(chaptersData));
    } catch {
      // Ignore storage errors
    }
    renderHomeChapters();
    creatorModal.hidden = true;
  });

  resetCreatorBtn.addEventListener("click", () => {
    try {
      localStorage.removeItem(CUSTOM_BANK_KEY);
    } catch {
      // Ignore
    }
    chaptersData = JSON.parse(JSON.stringify(QUIZ_CHAPTERS));
    renderHomeChapters();
    openCreatorModal();
  });

  // Init
  renderHomeChapters();
  try {
    const savedProfile = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
    if (savedProfile && savedProfile.name) {
      state.profile = savedProfile;
      showScreen("home");
    } else {
      showScreen("login");
    }
  } catch {
    showScreen("login");
  }
})();
