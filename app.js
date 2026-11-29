(() => {
  const LETTERS = ["A", "B", "C", "D"];
  const STORAGE_KEY = "beaver_quiz_progress_v1";

  const state = {
    view: "quiz", // "guide" or "quiz"
    stage: 1,
    filteredIndices: [],
    currentPos: 0,
    topic: "ALL",
    missedOnly: false,
    progress: loadProgress(),
    streak: 0,
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { 1: {}, 2: {}, 3: {}, 4: {} };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (_) {}
  }

  const els = {
    stageTabs: document.querySelectorAll(".stage-tab"),
    studyGuideView: document.getElementById("studyGuideView"),
    studyGuideContent: document.getElementById("studyGuideContent"),
    startStage1Btn: document.getElementById("startStage1Btn"),
    quizView: document.getElementById("quizView"),
    quizActionStrip: document.getElementById("quizActionStrip"),
    topicFilter: document.getElementById("topicFilter"),
    missedOnlyToggle: document.getElementById("missedOnlyToggle"),
    toggleMapBtn: document.getElementById("toggleMapBtn"),
    resetStageBtn: document.getElementById("resetStageBtn"),
    questionMapPanel: document.getElementById("questionMapPanel"),
    mapGrid: document.getElementById("mapGrid"),
    progressFill: document.getElementById("progressFill"),
    streakCount: document.getElementById("streakCount"),
    stageScore: document.getElementById("stageScore"),
    qNumber: document.getElementById("qNumber"),
    qTopic: document.getElementById("qTopic"),
    qGrade: document.getElementById("qGrade"),
    qStatusBadge: document.getElementById("qStatusBadge"),
    questionBody: document.getElementById("questionBody"),
    questionDiagram: document.getElementById("questionDiagram"),
    optionsList: document.getElementById("optionsList"),
    feedbackBanner: document.getElementById("feedbackBanner"),
    retryBtn: document.getElementById("retryBtn"),
    showAnswerBtn: document.getElementById("showAnswerBtn"),
    showExplanationBtn: document.getElementById("showExplanationBtn"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    explanationBox: document.getElementById("explanationBox"),
    explanationContent: document.getElementById("explanationContent"),
  };

  function renderStudyGuide() {
    const sections = window.BEAVER_STUDY_GUIDE || [];

    // Group by chapter
    const chapters = {};
    const chapterOrder = [];
    sections.forEach(sec => {
      const ch = sec.chapter || 0;
      if (!chapters[ch]) { chapters[ch] = []; chapterOrder.push(ch); }
      chapters[ch].push(sec);
    });

    const chapterNames = {
      1: "Binary & Number Systems",
      2: "Data Structures",
      3: "Algorithms",
      4: "Graphs & Networks",
      5: "Logic & Boolean Algebra",
      6: "Cryptography & Encoding",
      7: "CS Fundamentals",
      8: "Combinatorics & Counting",
      9: "Sequences & Patterns",
      10: "Programming Concepts"
    };

    const levelMeta = {
      beginner:     { label: "Beginner",     cls: "level-beginner" },
      intermediate: { label: "Intermediate", cls: "level-intermediate" },
      advanced:     { label: "Advanced",     cls: "level-advanced" }
    };

    function renderSelfCheck(checks) {
      if (!checks || checks.length === 0) return "";
      return `<div class="self-check">
        <div class="self-check-title">✏️ Quick Self-Check</div>
        ${checks.map((c, i) => `
          <div class="self-check-item">
            <div class="sc-question" onclick="this.nextElementSibling.classList.toggle('visible')">
              <span class="sc-num">${i + 1}.</span> ${c.q}
              <span class="sc-hint">▼ Show Answer</span>
            </div>
            <div class="sc-answer">${c.a}</div>
          </div>`).join("")}
      </div>`;
    }

    els.studyGuideContent.innerHTML = chapterOrder.map(ch => {
      const cards = chapters[ch];
      const name = chapterNames[ch] || `Chapter ${ch}`;
      return `
        <div class="chapter-block">
          <div class="chapter-heading">
            <span class="chapter-num">Chapter ${ch}</span>
            <span class="chapter-name">${name}</span>
          </div>
          <div class="chapter-cards">
            ${cards.map(sec => {
              const lm = levelMeta[sec.level] || { label: sec.level, cls: "" };
              return `
              <article class="guide-card guide-card-new">
                <div class="card-header-row">
                  <h3>${sec.title}</h3>
                  <span class="level-badge ${lm.cls}">${lm.label}</span>
                </div>
                ${sec.body}
                ${sec.tip ? `<div class="guide-tip"><strong>🏆 BCC Contest Tip:</strong> ${sec.tip}</div>` : ""}
                ${renderSelfCheck(sec.selfCheck)}
              </article>`;
            }).join("")}
          </div>
        </div>`;
    }).join("");
  }

  function getStageQuestions(stage = state.stage) {
    return (window.BEAVER_STAGES && window.BEAVER_STAGES[stage]) || [];
  }

  function getQuestionState(qId) {
    if (!state.progress[state.stage]) state.progress[state.stage] = {};
    return state.progress[state.stage][qId] || null;
  }

  function setQuestionState(qId, patch) {
    if (!state.progress[state.stage]) state.progress[state.stage] = {};
    const prev = state.progress[state.stage][qId] || {};
    state.progress[state.stage][qId] = { ...prev, ...patch };
    saveProgress();
  }

  function rebuildFilter() {
    const questions = getStageQuestions();
    const stageProg = state.progress[state.stage] || {};
    state.filteredIndices = [];

    questions.forEach((q, idx) => {
      const topicOk = state.topic === "ALL" || q.topic === state.topic;
      const qState = stageProg[q.id];
      const missedOk = !state.missedOnly || (qState && qState.status === "wrong");
      if (topicOk && missedOk) {
        state.filteredIndices.push(idx);
      }
    });
    state.currentPos = 0;
  }

  function updateStageMiniStats() {
    for (let s = 1; s <= 4; s++) {
      const qs = getStageQuestions(s);
      const prog = state.progress[s] || {};
      const correctCount = qs.filter((q) => prog[q.id]?.status === "correct").length;
      const el = document.getElementById(`miniProg${s}`);
      if (el) el.textContent = `${correctCount}/${qs.length}`;
    }
  }

  function renderMap() {
    const questions = getStageQuestions();
    const prog = state.progress[state.stage] || {};
    const activeOriginalIdx = state.filteredIndices[state.currentPos];
    els.mapGrid.innerHTML = "";

    questions.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.className = "map-cell";
      btn.textContent = idx + 1;
      const st = prog[q.id]?.status;
      if (st === "correct") btn.classList.add("correct");
      else if (st === "wrong") btn.classList.add("wrong");
      else if (st === "revealed") btn.classList.add("revealed");
      if (idx === activeOriginalIdx) btn.classList.add("current");

      btn.addEventListener("click", () => {
        const pos = state.filteredIndices.indexOf(idx);
        if (pos >= 0) {
          state.currentPos = pos;
        } else {
          state.topic = "ALL";
          state.missedOnly = false;
          els.topicFilter.value = "ALL";
          els.missedOnlyToggle.checked = false;
          rebuildFilter();
          state.currentPos = idx;
        }
        render();
      });
      els.mapGrid.appendChild(btn);
    });
  }

  function render() {
    updateStageMiniStats();

    els.stageTabs.forEach((tab) => {
      if (tab.dataset.view === "guide") {
        tab.classList.toggle("active", state.view === "guide");
      } else {
        tab.classList.toggle("active", state.view === "quiz" && Number(tab.dataset.stage) === state.stage);
      }
    });

    if (state.view === "guide") {
      els.studyGuideView.classList.remove("hidden");
      els.quizView.classList.add("hidden");
      els.quizActionStrip.classList.add("hidden");
      return;
    }

    els.studyGuideView.classList.add("hidden");
    els.quizView.classList.remove("hidden");
    els.quizActionStrip.classList.remove("hidden");

    const questions = getStageQuestions();
    const prog = state.progress[state.stage] || {};
    const total = questions.length;
    const correctTotal = questions.filter((q) => prog[q.id]?.status === "correct").length;

    els.stageScore.textContent = `${correctTotal} / ${total}`;
    els.streakCount.textContent = state.streak;
    els.progressFill.style.width = total ? `${(correctTotal / total) * 100}%` : "0%";

    if (state.filteredIndices.length === 0) {
      els.qNumber.textContent = "No matching questions";
      els.qTopic.textContent = state.topic === "ALL" ? "All Topics" : state.topic;
      els.qGrade.textContent = `Stage ${state.stage}`;
      els.qStatusBadge.textContent = "";
      els.questionBody.innerHTML = state.missedOnly
        ? "<p>Great job! You have no missed questions in this filter.</p>"
        : "<p>No questions found for this filter.</p>";
      els.questionDiagram.classList.add("hidden");
      els.optionsList.innerHTML = "";
      els.feedbackBanner.classList.add("hidden");
      els.retryBtn.classList.add("hidden");
      els.explanationBox.classList.add("hidden");
      els.prevBtn.disabled = true;
      els.nextBtn.disabled = true;
      renderMap();
      return;
    }

    const qIdx = state.filteredIndices[state.currentPos];
    const q = questions[qIdx];
    const qState = getQuestionState(q.id) || {};

    els.qNumber.textContent = `Question ${qIdx + 1} of ${total}`;
    els.qTopic.textContent = q.topic;
    els.qGrade.textContent = q.grade || `Stage ${state.stage}`;

    if (qState.status === "correct") {
      els.qStatusBadge.textContent = "✓ Solved";
      els.qStatusBadge.style.color = "var(--success)";
    } else if (qState.status === "wrong") {
      els.qStatusBadge.textContent = "✕ Try Again";
      els.qStatusBadge.style.color = "var(--danger)";
    } else if (qState.status === "revealed") {
      els.qStatusBadge.textContent = "Answer Shown";
      els.qStatusBadge.style.color = "var(--warning)";
    } else {
      els.qStatusBadge.textContent = "";
    }

    els.questionBody.innerHTML = q.question;

    if (q.svg) {
      els.questionDiagram.innerHTML = q.svg;
      els.questionDiagram.classList.remove("hidden");
    } else {
      els.questionDiagram.innerHTML = "";
      els.questionDiagram.classList.add("hidden");
    }

    els.optionsList.innerHTML = "";
    const locked = qState.status === "correct" || qState.status === "revealed" || qState.status === "wrong";
    q.options.forEach((optHtml, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.disabled = locked;

      if (qState.selectedIndex === idx) {
        if (idx === q.answerIndex) btn.classList.add("selected-correct");
        else btn.classList.add("selected-wrong");
      } else if (qState.status === "revealed" && idx === q.answerIndex) {
        btn.classList.add("revealed-answer");
      }

      btn.innerHTML = `<span class="option-letter">${LETTERS[idx]}</span><span>${optHtml}</span>`;
      btn.addEventListener("click", () => handleSelect(q, idx));
      els.optionsList.appendChild(btn);
    });

    els.feedbackBanner.className = "feedback-banner";
    if (qState.status === "correct") {
      els.feedbackBanner.classList.add("correct");
      els.feedbackBanner.textContent = `Correct! (${LETTERS[q.answerIndex]}) — Nice work!`;
      els.retryBtn.classList.add("hidden");
    } else if (qState.status === "wrong") {
      els.feedbackBanner.classList.add("wrong");
      els.feedbackBanner.textContent = `Not quite (${LETTERS[qState.selectedIndex]}). Click "Retry" to try again, or check the answer/explanation.`;
      els.retryBtn.classList.remove("hidden");
    } else if (qState.status === "revealed") {
      els.feedbackBanner.classList.add("info");
      els.feedbackBanner.textContent = `Answer revealed: (${LETTERS[q.answerIndex]}). Read the explanation below or click Retry to solve it yourself.`;
      els.retryBtn.classList.remove("hidden");
    } else {
      els.feedbackBanner.classList.add("hidden");
      els.retryBtn.classList.add("hidden");
    }

    if (qState.showExplanation) {
      els.explanationContent.innerHTML = q.explanation;
      els.explanationBox.classList.remove("hidden");
      els.showExplanationBtn.textContent = "Hide Explanation";
    } else {
      els.explanationBox.classList.add("hidden");
      els.showExplanationBtn.textContent = "Show Explanation";
    }

    els.prevBtn.disabled = state.currentPos <= 0;
    els.nextBtn.disabled = state.currentPos >= state.filteredIndices.length - 1;

    renderMap();
  }

  function handleSelect(q, idx) {
    if (idx === q.answerIndex) {
      state.streak += 1;
      setQuestionState(q.id, { selectedIndex: idx, status: "correct" });
    } else {
      state.streak = 0;
      setQuestionState(q.id, { selectedIndex: idx, status: "wrong" });
    }
    render();
  }

  els.retryBtn.addEventListener("click", () => {
    const qIdx = state.filteredIndices[state.currentPos];
    const q = getStageQuestions()[qIdx];
    if (!q) return;
    setQuestionState(q.id, { selectedIndex: null, status: null });
    render();
  });

  els.showAnswerBtn.addEventListener("click", () => {
    const qIdx = state.filteredIndices[state.currentPos];
    const q = getStageQuestions()[qIdx];
    if (!q) return;
    setQuestionState(q.id, { status: "revealed", selectedIndex: q.answerIndex });
    render();
  });

  els.showExplanationBtn.addEventListener("click", () => {
    const qIdx = state.filteredIndices[state.currentPos];
    const q = getStageQuestions()[qIdx];
    if (!q) return;
    const prev = getQuestionState(q.id);
    setQuestionState(q.id, { showExplanation: !(prev && prev.showExplanation) });
    render();
  });

  els.prevBtn.addEventListener("click", () => {
    if (state.currentPos > 0) { state.currentPos -= 1; render(); }
  });

  els.nextBtn.addEventListener("click", () => {
    if (state.currentPos < state.filteredIndices.length - 1) { state.currentPos += 1; render(); }
  });

  els.stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.dataset.view === "guide") {
        state.view = "guide";
      } else {
        state.view = "quiz";
        state.stage = Number(tab.dataset.stage);
        rebuildFilter();
      }
      render();
    });
  });

  els.startStage1Btn.addEventListener("click", () => {
    state.view = "quiz";
    state.stage = 1;
    rebuildFilter();
    render();
  });

  els.topicFilter.addEventListener("change", (e) => {
    state.topic = e.target.value;
    rebuildFilter();
    render();
  });

  els.missedOnlyToggle.addEventListener("change", (e) => {
    state.missedOnly = e.target.checked;
    rebuildFilter();
    render();
  });

  els.toggleMapBtn.addEventListener("click", () => {
    els.questionMapPanel.classList.toggle("hidden");
  });

  els.resetStageBtn.addEventListener("click", () => {
    if (confirm(`Reset all saved progress for Stage ${state.stage}?`)) {
      state.progress[state.stage] = {};
      state.streak = 0;
      saveProgress();
      rebuildFilter();
      render();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (state.view !== "quiz" || e.target.tagName === "SELECT" || e.target.tagName === "INPUT") return;
    const key = e.key.toUpperCase();
    const letterIdx = LETTERS.indexOf(key);
    if (letterIdx >= 0) {
      const qIdx = state.filteredIndices[state.currentPos];
      const q = getStageQuestions()[qIdx];
      const qState = q ? getQuestionState(q.id) : null;
      const locked = qState && (qState.status === "correct" || qState.status === "revealed" || qState.status === "wrong");
      if (q && !locked) handleSelect(q, letterIdx);
    } else if (key === "N" || e.key === "ArrowRight") {
      if (!els.nextBtn.disabled) els.nextBtn.click();
    } else if (key === "P" || e.key === "ArrowLeft") {
      if (!els.prevBtn.disabled) els.prevBtn.click();
    }
  });

  renderStudyGuide();
  rebuildFilter();
  render();
})();
