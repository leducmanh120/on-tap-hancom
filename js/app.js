// App logic
(function () {
  "use strict";

  const QUESTIONS = window.HANCOM_QUESTIONS || [];
  const STORAGE_KEY = "hancom_2010_flat_v2";

  const TYPE_NAMES = {
    mc: "Trắc nghiệm (객관식)",
    ox: "Đúng / Sai (O / X)",
    fill: "Điền khuyết (빈칸 채우기)",
    essay: "Tự luận (주관식)",
  };

  // Icons
  const ICONS = {
    hancomLogo:
      '<img src="assets/hancom-2010-logo.png" alt="Hancom Office 2010" width="30" height="30" />',
    home: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>',
    grid: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    prev: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    next: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    check:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    xCircle:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
    x: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    eye: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    shuffle:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/></svg>',
    rotate:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  };

  const state = {
    view: "home",
    mode: "practice",
    shuffle: false,
    activeSet: null,
    sessionIds: [],
    currentIndex: 0,
    examSubmitted: false,
    showNavDrawer: false,
    resultFilter: "all",
    answers: {},
  };

  // STORAGE & HELPERS
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.answers === "object")
        state.answers = parsed.answers;
      if (parsed && (parsed.mode === "practice" || parsed.mode === "exam"))
        state.mode = parsed.mode;
      if (parsed && typeof parsed.shuffle === "boolean")
        state.shuffle = parsed.shuffle;
    } catch (e) {
      /* ignore */
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          answers: state.answers,
          mode: state.mode,
          shuffle: state.shuffle,
        }),
      );
    } catch (e) {
      /* ignore */
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeKorean(str) {
    return (str || "").replace(/\s+/g, "").trim().toLowerCase();
  }

  function getQuestion(id) {
    return QUESTIONS.find((q) => q.id === id);
  }

  function getRecord(id) {
    if (!state.answers[id]) {
      const q = getQuestion(id);
      state.answers[id] = {
        selected: null,
        blanks: q && q.blanks ? q.blanks.map(() => "") : [],
        essayText: "",
        revealed: false,
        status: null,
      };
    }
    return state.answers[id];
  }

  function getStats(setNum) {
    const list =
      setNum === "all" ? QUESTIONS : QUESTIONS.filter((q) => q.set === setNum);
    let answered = 0,
      correct = 0,
      wrong = 0;
    list.forEach((q) => {
      const r = state.answers[q.id];
      if (r && r.status) {
        answered++;
        if (r.status === "correct") correct++;
        else if (r.status === "wrong") wrong++;
      }
    });
    return { total: list.length, answered, correct, wrong };
  }

  function getWrongIds() {
    return QUESTIONS.filter(
      (q) => state.answers[q.id] && state.answers[q.id].status === "wrong",
    ).map((q) => q.id);
  }

  function shuffleList(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showToast(message, type) {
    const stack = document.getElementById("toast-stack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className =
      "toast fade-in" + (type === "warning" ? " toast--warning" : "");
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2200);
  }

  // ACTIONS
  function startSession(setChoice, resetAnswers) {
    let ids = [];
    if (setChoice === 1)
      ids = QUESTIONS.filter((q) => q.set === 1).map((q) => q.id);
    else if (setChoice === 2)
      ids = QUESTIONS.filter((q) => q.set === 2).map((q) => q.id);
    else if (setChoice === "all") ids = QUESTIONS.map((q) => q.id);
    else if (setChoice === "wrong") ids = getWrongIds();

    if (ids.length === 0) {
      showToast("Chưa có câu làm sai nào để ôn lại.", "warning");
      return;
    }

    if (resetAnswers) {
      ids.forEach((id) => {
        delete state.answers[id];
      });
      saveState();
    }

    state.activeSet = setChoice;
    state.sessionIds = state.shuffle ? shuffleList(ids) : ids;
    state.currentIndex = 0;
    state.examSubmitted = false;
    state.showNavDrawer = false;
    state.view = "quiz";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goHome() {
    state.view = "home";
    state.showNavDrawer = false;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function selectOption(qId, key) {
    const q = getQuestion(qId);
    const rec = getRecord(qId);

    if (state.mode === "exam" && !state.examSubmitted) {
      rec.selected = key;
      rec.status = null;
      saveState();
      render();
      return;
    }

    if (state.mode === "practice") {
      rec.selected = key;
      const isCorrect = key === q.answer;
      rec.status = isCorrect ? "correct" : "wrong";
      rec.revealed = isCorrect;
      saveState();
      render();
    }
  }

  function checkFill(qId) {
    const q = getQuestion(qId);
    const rec = getRecord(qId);
    const allCorrect = q.blanks.every(
      (b, idx) =>
        normalizeKorean(rec.blanks[idx]) === normalizeKorean(b.answer),
    );
    rec.status = allCorrect ? "correct" : "wrong";
    rec.revealed = allCorrect;
    saveState();
    render();
  }

  function revealAnswer(qId) {
    const rec = getRecord(qId);
    rec.revealed = true;
    saveState();
    render();
  }

  function retryQuestion(qId) {
    delete state.answers[qId];
    saveState();
    render();
  }

  function selfGrade(qId, isCorrect) {
    const rec = getRecord(qId);
    rec.revealed = true;
    rec.status = isCorrect ? "correct" : "wrong";
    saveState();
    render();
  }

  function submitExam() {
    state.sessionIds.forEach((id) => {
      const q = getQuestion(id);
      const rec = getRecord(id);
      rec.revealed = true;
      if (q.type === "mc" || q.type === "ox") {
        rec.status = rec.selected === q.answer ? "correct" : "wrong";
      } else if (q.type === "fill") {
        const ok = q.blanks.every(
          (b, idx) =>
            normalizeKorean(rec.blanks[idx]) === normalizeKorean(b.answer),
        );
        rec.status = ok ? "correct" : "wrong";
      } else if (q.type === "essay" && !rec.status) {
        rec.status =
          rec.essayText && rec.essayText.trim() ? "correct" : "wrong";
      }
    });
    state.examSubmitted = true;
    state.view = "result";
    state.resultFilter = "all";
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpTo(idx) {
    if (idx < 0 || idx >= state.sessionIds.length) return;
    state.currentIndex = idx;
    state.showNavDrawer = false;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // RENDER: HOME
  function renderHome() {
    const s1 = getStats(1);
    const s2 = getStats(2);
    const sAll = getStats("all");
    const wrongCount = getWrongIds().length;

    return `
      <header class="topbar">
        <div class="container topbar__inner">
          <div class="topbar__brand">
            <span class="brand-logo">${ICONS.hancomLogo}</span>
            <span>Hancom Office 2010</span>
          </div>
          <div class="topbar__right">
            ${
              wrongCount > 0
                ? `
              <button class="btn btn--sm btn--danger-soft" data-action="start-wrong">
                ${ICONS.rotate}
                <span>Ôn ${wrongCount} câu sai</span>
              </button>
            `
                : ""
            }
            ${
              sAll.answered > 0
                ? `
              <button class="btn btn--sm btn--ghost" data-action="reset-all">Đặt lại</button>
            `
                : ""
            }
          </div>
        </div>
      </header>

      <main class="home-main">
        <div class="container">
          <div class="page-header">
            <div>
              <p class="page-header__eyebrow">Ôn tập kỹ năng tin học · 39 câu</p>
              <h1 class="page-header__title">Đề ôn tập Hancom Office 2010</h1>
              <p class="page-header__subtitle kr">한컴오피스 2010 복습 문제 — Bộ 1 &amp; Bộ 2</p>
            </div>
          </div>

          <section class="stats-strip" aria-label="Tiến độ tổng">
            <div class="stat-cell">
              <div class="stat-cell__label">Đã hoàn thành</div>
              <div class="stat-cell__value">${sAll.answered} / ${sAll.total}</div>
            </div>
            <div class="stat-cell">
              <div class="stat-cell__label">Trả lời đúng</div>
              <div class="stat-cell__value stat-cell__value--success">${sAll.correct}</div>
            </div>
            <div class="stat-cell">
              <div class="stat-cell__label">Cần ôn lại</div>
              <div class="stat-cell__value stat-cell__value--danger">${sAll.wrong}</div>
            </div>
          </section>

          <section class="toolbar" aria-label="Tùy chọn làm bài">
            <div class="toolbar__group">
              <span class="toolbar__label">Chế độ:</span>
              <div class="segmented" role="group">
                <button class="segmented__btn ${state.mode === "practice" ? "is-active" : ""}" data-action="mode-practice">
                  Luyện tập
                </button>
                <button class="segmented__btn ${state.mode === "exam" ? "is-active" : ""}" data-action="mode-exam">
                  Thi thử
                </button>
              </div>
            </div>
            <button class="toggle-chip ${state.shuffle ? "is-active" : ""}" data-action="toggle-shuffle">
              ${ICONS.shuffle}
              <span>Xáo trộn: ${state.shuffle ? "Bật" : "Tắt"}</span>
            </button>
          </section>

          <section class="sets-grid" aria-label="Danh sách bộ đề">
            ${renderSetCard(1, "Bộ 1", "복습 문제 1", "20 Trắc nghiệm · 5 Đúng/Sai · 2 Điền khuyết", s1)}
            ${renderSetCard(2, "Bộ 2", "복습 문제 2", "10 Trắc nghiệm · 2 Tự luận kèm thang điểm", s2)}
          </section>

          <section class="card combined-card">
            <div class="combined-card__info">
              <h3>Làm gộp cả 2 bộ đề (39 câu)</h3>
              <p>Ôn liền mạch toàn bộ Bộ 1 và Bộ 2 trong cùng một phiên.</p>
            </div>
            <button class="btn btn--secondary" data-action="start-all">
              <span>Bắt đầu 39 câu</span>
              ${ICONS.next}
            </button>
          </section>
        </div>
      </main>
    `;
  }

  function renderSetCard(setNum, title, krTitle, meta, stats) {
    const pct =
      stats.total > 0 ? Math.round((stats.answered / stats.total) * 100) : 0;
    return `
      <article class="card set-card">
        <div>
          <div class="set-card__top">
            <span class="badge badge--accent">${stats.total} câu hỏi</span>
            ${stats.answered > 0 ? `<span class="badge badge--success">Đúng ${stats.correct}/${stats.answered}</span>` : ""}
          </div>
          <h2 class="set-card__title">${title}</h2>
          <p class="set-card__kr kr">${krTitle}</p>
          <p class="set-card__meta">${meta}</p>

          <div class="set-card__progress">
            <div class="progress-row">
              <span>Tiến độ</span>
              <strong>${stats.answered}/${stats.total} (${pct}%)</strong>
            </div>
            <div class="bar"><div class="bar__fill" style="width:${pct}%"></div></div>
          </div>
        </div>

        <div class="set-card__actions">
          <button class="btn btn--primary" data-action="start-set" data-set="${setNum}">
            <span>${stats.answered > 0 && stats.answered < stats.total ? "Tiếp tục làm" : "Bắt đầu làm"}</span>
            ${ICONS.next}
          </button>
          ${
            stats.answered > 0
              ? `
            <button class="btn btn--secondary" data-action="restart-set" data-set="${setNum}">Làm lại</button>
          `
              : ""
          }
        </div>
      </article>
    `;
  }

  // RENDER: QUIZ
  function renderQuiz() {
    const qId = state.sessionIds[state.currentIndex];
    const q = getQuestion(qId);
    const rec = getRecord(qId);
    const total = state.sessionIds.length;
    const progressPct = Math.round(((state.currentIndex + 1) / total) * 100);
    const isLast = state.currentIndex === total - 1;
    const showFeedback =
      (state.mode === "practice" && rec.revealed) || state.examSubmitted;

    let answeredCount = 0;
    let correctCount = 0;
    state.sessionIds.forEach((id) => {
      const r = state.answers[id];
      if (!r) return;
      if (state.mode === "exam" && !state.examSubmitted) {
        const item = getQuestion(id);
        if (item.type === "mc" || item.type === "ox") {
          if (r.selected) answeredCount++;
        } else if (item.type === "fill") {
          if (r.blanks && r.blanks.some((b) => b.trim())) answeredCount++;
        } else if (item.type === "essay") {
          if (r.essayText && r.essayText.trim()) answeredCount++;
        }
      } else {
        if (r.status) answeredCount++;
        if (r.status === "correct") correctCount++;
      }
    });

    return `
      <header class="topbar">
        <div class="container container--quiz topbar__inner">
          <div class="topbar__left">
            <button class="btn btn--icon" data-action="go-home" title="Trang chủ" aria-label="Trang chủ">
              ${ICONS.home}
            </button>
            <strong style="font-size:15px;">BỘ ${q.set}</strong>
            <span class="badge badge--neutral kr">${q.sectionLabel}</span>
          </div>
          <div class="topbar__right">
            ${
              state.mode === "practice"
                ? `
              <span class="badge badge--success hide-mobile">Đúng ${correctCount}/${answeredCount}</span>
            `
                : `
              <span class="badge badge--accent hide-mobile">Đã làm ${answeredCount}/${total}</span>
            `
            }
            <button class="btn btn--sm btn--secondary" data-action="toggle-nav">
              <span>${String(state.currentIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span>
              ${ICONS.grid}
            </button>
          </div>
        </div>
        <div class="progress-track">
          <div class="progress-track__fill" style="width:${progressPct}%"></div>
        </div>
      </header>

      ${state.showNavDrawer ? renderNavDrawer() : ""}

      <main class="quiz-main">
        <div class="container container--quiz quiz-stack fade-in">
          <section class="question-card">
            <div class="question-card__meta">
              <span class="badge badge--accent">${TYPE_NAMES[q.type]} · Câu ${q.numLabel}</span>
              ${state.mode === "exam" && !state.examSubmitted ? '<span class="badge badge--warning">Chế độ Thi thử</span>' : ""}
            </div>
            <h2 class="question-card__text kr">${escapeHtml(q.question)}</h2>
          </section>

          ${q.type === "mc" || q.type === "ox" ? renderChoiceBody(q, rec, showFeedback) : ""}
          ${q.type === "fill" ? renderFillBody(q, rec, showFeedback) : ""}
          ${q.type === "essay" ? renderEssayBody(q, rec, showFeedback) : ""}
        </div>

        <div class="container container--quiz">
          <footer class="quiz-footer">
            <div class="quiz-footer__group">
              <button class="btn btn--secondary" data-action="prev-q" ${state.currentIndex === 0 ? "disabled" : ""}>
                ${ICONS.prev}
                <span>Câu trước</span>
              </button>
            </div>
            <div class="quiz-footer__group">
              ${
                state.mode === "exam" && !state.examSubmitted
                  ? `
                <button class="btn btn--teal" data-action="submit-exam">Nộp bài (${answeredCount}/${total})</button>
              `
                  : ""
              }
              ${
                !isLast
                  ? `
                <button class="btn btn--primary" data-action="next-q">
                  <span>Câu tiếp theo</span>
                  ${ICONS.next}
                </button>
              `
                  : `
                <button class="btn btn--primary" data-action="${state.mode === "exam" && !state.examSubmitted ? "submit-exam" : "finish-practice"}">
                  <span>Xem kết quả</span>
                  ${ICONS.next}
                </button>
              `
              }
            </div>
          </footer>
        </div>
      </main>
    `;
  }

  function renderChoiceBody(q, rec, showFeedback) {
    const isWrongAttempt =
      state.mode === "practice" &&
      !showFeedback &&
      rec.selected &&
      rec.selected !== q.answer;
    const isWrongRevealed =
      showFeedback && rec.selected && rec.selected !== q.answer;
    const correctOpt = q.options.find((o) => o.key === q.answer);

    return `
      <div class="options-grid">
        ${q.options
          .map((opt) => {
            const isSelected = rec.selected === opt.key;
            const isCorrectOpt = opt.key === q.answer;
            let cls = "option-btn";

            if (showFeedback) {
              if (isCorrectOpt) cls += " is-correct";
              else if (isSelected) cls += " is-wrong";
              else cls += " is-muted";
            } else if (isWrongAttempt && isSelected) {
              cls += " is-wrong shake";
            } else if (!isWrongAttempt && isSelected) {
              cls += " is-selected";
            }

            return `
            <button
              class="${cls}"
              data-action="select-option"
              data-qid="${q.id}"
              data-key="${opt.key}"
              ${showFeedback && state.mode === "practice" ? "disabled" : ""}>
              <span class="option-btn__key">${opt.key}</span>
              <span class="option-btn__text kr">${escapeHtml(opt.text)}</span>
              ${showFeedback && isCorrectOpt ? `<span class="option-btn__icon">${ICONS.check}</span>` : ""}
              ${(showFeedback || isWrongAttempt) && isSelected && !isCorrectOpt ? `<span class="option-btn__icon">${ICONS.xCircle}</span>` : ""}
            </button>
          `;
          })
          .join("")}
      </div>

      ${
        isWrongAttempt
          ? `
        <div class="feedback-box feedback-box--danger fade-in">
          <div class="feedback-box__row">
            <div>
              <p class="feedback-box__title kr">다시 생각해 보세요! Chưa chính xác.</p>
              <p class="feedback-box__desc">Chọn lại đáp án khác hoặc bấm Xem đáp án nếu muốn xem lời giải.</p>
            </div>
            <button class="btn btn--sm btn--teal" data-action="reveal-answer" data-qid="${q.id}">
              ${ICONS.eye}
              <span>Xem đáp án / 정답 보기</span>
            </button>
          </div>
        </div>
      `
          : !showFeedback
            ? `
        <p class="helper-hint">Chọn đáp án đúng / <span class="kr">알맞은 답을 고르세요</span> · Phím tắt: ${q.type === "ox" ? "O, X" : "A–D"}, ← →</p>
      `
            : `
        <div class="feedback-box ${isWrongRevealed ? "feedback-box--danger" : "feedback-box--success"} fade-in">
          <div class="feedback-box__row">
            <p class="feedback-box__title kr">
              ${isWrongRevealed ? "Đáp án đúng: " : "정답입니다! "}${q.answer}. ${escapeHtml(correctOpt.text)}
            </p>
            ${
              state.mode === "practice"
                ? `
              <button class="btn btn--sm btn--secondary" data-action="retry-q" data-qid="${q.id}">Làm lại câu này</button>
            `
                : ""
            }
          </div>
          <p class="feedback-box__desc kr">${escapeHtml(q.explanation)}</p>
        </div>
      `
      }
    `;
  }

  function renderFillBody(q, rec, showFeedback) {
    const isCheckedWrong =
      state.mode === "practice" && !showFeedback && rec.status === "wrong";

    return `
      <div class="card">
        <div class="inputs-grid">
          ${q.blanks
            .map((b, idx) => {
              const val = rec.blanks[idx] || "";
              const isRight =
                normalizeKorean(val) === normalizeKorean(b.answer);
              let cls = "input-control kr";
              if (showFeedback || isCheckedWrong) {
                cls += isRight ? " is-correct" : " is-wrong";
              }
              return `
              <div>
                <label class="field-label" for="fill_${q.id}_${idx}">Ô trống ${b.label}</label>
                <input
                  id="fill_${q.id}_${idx}"
                  type="text"
                  class="${cls}"
                  data-fill-input="true"
                  data-qid="${q.id}"
                  data-idx="${idx}"
                  value="${escapeHtml(val)}"
                  placeholder="Nhập đáp án tiếng Hàn..."
                />
              </div>
            `;
            })
            .join("")}
        </div>

        <div class="actions-row">
          ${
            state.mode === "practice"
              ? `
            <button class="btn btn--primary" data-action="check-fill" data-qid="${q.id}">Kiểm tra / 정답 확인</button>
            <button class="btn btn--secondary" data-action="reveal-answer" data-qid="${q.id}">
              ${ICONS.eye}
              <span>Hiện đáp án / 정답 보기</span>
            </button>
          `
              : `
            <p class="helper-hint">Hệ thống sẽ tự động chấm khi bạn bấm Nộp bài.</p>
          `
          }
        </div>
      </div>

      ${
        isCheckedWrong
          ? `
        <div class="feedback-box feedback-box--danger fade-in">
          <p class="feedback-box__title kr">다시 생각해 보세요! Chưa chính xác.</p>
          <p class="feedback-box__desc">Sửa lại ô màu đỏ rồi bấm <strong>Kiểm tra</strong>, hoặc bấm <strong>Hiện đáp án</strong> nếu muốn xem đáp án.</p>
        </div>
      `
          : ""
      }

      ${
        showFeedback
          ? `
        <div class="feedback-box feedback-box--success fade-in">
          <p class="feedback-box__title kr">ĐÁP ÁN / 모범 답안: ${escapeHtml(q.modelAnswer)}</p>
          <p class="feedback-box__desc kr">${escapeHtml(q.explanation)}</p>
        </div>
      `
          : ""
      }
    `;
  }

  function renderEssayBody(q, rec, showFeedback) {
    return `
      <div class="card">
        <label class="field-label" for="essay_${q.id}">Câu trả lời của bạn (ghi nháp trước khi đối chiếu đáp án mẫu):</label>
        <textarea
          id="essay_${q.id}"
          class="textarea-control kr"
          data-essay-input="true"
          data-qid="${q.id}"
          placeholder="Suy nghĩ và viết câu trả lời trước khi xem đáp án..."
        >${escapeHtml(rec.essayText)}</textarea>

        ${
          !showFeedback && state.mode === "practice"
            ? `
          <div class="actions-row">
            <button class="btn btn--teal" data-action="reveal-answer" data-qid="${q.id}">
              ${ICONS.eye}
              <span>Hiện đáp án / 정답 보기</span>
            </button>
          </div>
        `
            : ""
        }
      </div>

      ${
        showFeedback
          ? `
        <div class="feedback-box feedback-box--success fade-in">
          <p class="feedback-box__title">ĐÁP ÁN / 모범 답안</p>
          <p class="feedback-box__desc kr" style="font-size:16px;font-weight:600;opacity:1;">${escapeHtml(q.modelAnswer)}</p>
          <div class="rubric-box"><strong>Thang điểm:</strong> ${escapeHtml(q.rubric)}</div>
          <div class="self-grade-row">
            <span class="self-grade-row__label">Tự đánh giá:</span>
            <button class="btn btn--sm ${rec.status === "correct" ? "btn--primary" : "btn--secondary"}" data-action="self-grade" data-qid="${q.id}" data-result="correct">
              Đã nắm vững
            </button>
            <button class="btn btn--sm ${rec.status === "wrong" ? "btn--danger-soft" : "btn--secondary"}" data-action="self-grade" data-qid="${q.id}" data-result="wrong">
              Cần ôn lại
            </button>
          </div>
        </div>
      `
          : ""
      }
    `;
  }

  function renderNavDrawer() {
    return `
      <div class="drawer-backdrop" data-action="close-nav">
        <aside class="drawer-panel fade-in" data-stop-prop="true">
          <div class="drawer-panel__head">
            <h3 class="drawer-panel__title">Danh sách câu hỏi (${state.sessionIds.length})</h3>
            <button class="btn btn--icon" data-action="toggle-nav" aria-label="Đóng">${ICONS.x}</button>
          </div>
          <div class="drawer-panel__body">
            <div class="nav-grid">
              ${state.sessionIds
                .map((id, idx) => {
                  const r = state.answers[id];
                  let cls = "nav-cell";
                  if (state.mode === "exam" && !state.examSubmitted) {
                    const q = getQuestion(id);
                    const hasAns =
                      r &&
                      (q.type === "mc" || q.type === "ox"
                        ? !!r.selected
                        : q.type === "fill"
                          ? r.blanks.some((b) => b.trim())
                          : !!r.essayText.trim());
                    if (hasAns) cls += " is-answered";
                  } else if (r && r.status === "correct") {
                    cls += " is-correct";
                  } else if (r && r.status === "wrong") {
                    cls += " is-wrong";
                  }
                  if (idx === state.currentIndex) cls += " is-current";
                  return `<button class="${cls}" data-action="jump-q" data-idx="${idx}">${idx + 1}</button>`;
                })
                .join("")}
            </div>

            <div class="nav-legend">
              <span><i class="legend-dot" style="background:#6ee7b7"></i>Đúng</span>
              <span><i class="legend-dot" style="background:#fda4af"></i>Sai / Ôn lại</span>
              <span><i class="legend-dot" style="background:#e2e6ec"></i>Chưa làm</span>
            </div>
          </div>
        </aside>
      </div>
    `;
  }

  // RENDER: RESULT
  function renderResult() {
    const total = state.sessionIds.length;
    let correct = 0,
      wrong = 0,
      unanswered = 0;
    state.sessionIds.forEach((id) => {
      const r = state.answers[id];
      if (r && r.status === "correct") correct++;
      else if (r && r.status === "wrong") wrong++;
      else unanswered++;
    });
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const ringCls =
      pct >= 80
        ? "score-ring--high"
        : pct >= 50
          ? "score-ring--mid"
          : "score-ring--low";

    const filteredIds = state.sessionIds.filter((id) => {
      const r = state.answers[id];
      if (state.resultFilter === "correct") return r && r.status === "correct";
      if (state.resultFilter === "wrong") return !r || r.status !== "correct";
      return true;
    });

    const setTitle =
      state.activeSet === 1
        ? "Bộ 1 (복습 문제 1)"
        : state.activeSet === 2
          ? "Bộ 2 (복습 문제 2)"
          : state.activeSet === "wrong"
            ? "Ôn lại câu sai"
            : "Cả 2 bộ đề (39 câu)";

    return `
      <header class="topbar">
        <div class="container container--quiz topbar__inner">
          <div class="topbar__brand">
            <span class="brand-logo">${ICONS.hancomLogo}</span>
            <span>Kết quả · ${setTitle}</span>
          </div>
          <button class="btn btn--sm btn--secondary" data-action="go-home">Trang chủ</button>
        </div>
      </header>

      <main class="result-main">
        <div class="container container--quiz">
          <section class="card score-card">
            <div class="score-card__left">
              <div class="score-ring ${ringCls}">${pct}%</div>
              <div>
                <h2 style="margin:0;font-size:20px;font-weight:800;">
                  ${pct >= 90 ? "Rất vững kiến thức!" : pct >= 70 ? "Kết quả tốt!" : "Cần ôn thêm các câu sai nhé."}
                </h2>
                <div class="score-meta">
                  <span style="color:var(--success)">Đúng: ${correct}</span>
                  <span style="color:var(--danger)">Sai / Ôn lại: ${wrong}</span>
                  ${unanswered > 0 ? `<span style="color:var(--text-muted)">Chưa làm: ${unanswered}</span>` : ""}
                </div>
              </div>
            </div>
            <div class="actions-row">
              ${wrong > 0 ? `<button class="btn btn--danger-soft" data-action="start-wrong">Ôn lại ${wrong} câu sai</button>` : ""}
              <button class="btn btn--primary" data-action="restart-current">Làm lại bộ này</button>
            </div>
          </section>

          <div class="review-head">
            <h3>Chi tiết từng câu</h3>
            <div class="segmented">
              <button class="segmented__btn ${state.resultFilter === "all" ? "is-active" : ""}" data-action="filter-res" data-filter="all">Tất cả (${total})</button>
              <button class="segmented__btn ${state.resultFilter === "wrong" ? "is-active" : ""}" data-action="filter-res" data-filter="wrong">Sai / Chưa làm (${wrong + unanswered})</button>
              <button class="segmented__btn ${state.resultFilter === "correct" ? "is-active" : ""}" data-action="filter-res" data-filter="correct">Đúng (${correct})</button>
            </div>
          </div>

          <div class="review-list">
            ${
              filteredIds.length === 0
                ? `
              <div class="card" style="text-align:center;color:var(--text-muted);">Không có câu hỏi nào trong mục lọc này.</div>
            `
                : filteredIds
                    .map((id) => {
                      const q = getQuestion(id);
                      const r = state.answers[id] || {};
                      const isOk = r.status === "correct";
                      const correctText =
                        q.type === "mc" || q.type === "ox"
                          ? `${q.answer}. ${q.options.find((o) => o.key === q.answer).text}`
                          : q.modelAnswer;
                      const userText =
                        q.type === "mc" || q.type === "ox"
                          ? r.selected
                            ? `${r.selected}. ${q.options.find((o) => o.key === r.selected).text}`
                            : "Chưa chọn"
                          : q.type === "fill"
                            ? r.blanks && r.blanks.some((b) => b.trim())
                              ? q.blanks
                                  .map(
                                    (b, i) =>
                                      `${b.label} ${r.blanks[i] || "—"}`,
                                  )
                                  .join(", ")
                              : "Chưa điền"
                            : r.essayText && r.essayText.trim()
                              ? r.essayText
                              : "Chưa nhập";

                      return `
                <article class="review-item ${isOk ? "review-item--ok" : "review-item--wrong"}">
                  <span class="badge ${isOk ? "badge--success" : "badge--danger"}">
                    BỘ ${q.set} · ${q.sectionLabel} · ${isOk ? "Đúng" : "Cần ôn lại"}
                  </span>
                  <p class="review-item__q kr">${escapeHtml(q.question)}</p>
                  <div class="review-item__grid">
                    <div>
                      <span class="review-item__label">Bạn trả lời</span>
                      <strong class="kr" style="color:${isOk ? "var(--success)" : "var(--danger)"}">${escapeHtml(userText)}</strong>
                    </div>
                    <div>
                      <span class="review-item__label">Đáp án chuẩn</span>
                      <strong class="kr" style="color:var(--success)">${escapeHtml(correctText)}</strong>
                    </div>
                  </div>
                  ${q.explanation || q.rubric ? `<p class="review-item__exp kr">${escapeHtml(q.explanation || q.rubric)}</p>` : ""}
                </article>
              `;
                    })
                    .join("")
            }
          </div>
        </div>
      </main>
    `;
  }

  function render() {
    const app = document.getElementById("app");
    if (!app) return;
    if (state.view === "home") app.innerHTML = renderHome();
    else if (state.view === "quiz") app.innerHTML = renderQuiz();
    else if (state.view === "result") app.innerHTML = renderResult();
  }

  // EVENTS & KEYBOARD
  document.addEventListener("click", (e) => {
    if (
      e.target.closest("[data-stop-prop]") &&
      !e.target.closest("[data-action]")
    )
      return;
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === "mode-practice") {
      state.mode = "practice";
      saveState();
      render();
    } else if (action === "mode-exam") {
      state.mode = "exam";
      saveState();
      render();
    } else if (action === "toggle-shuffle") {
      state.shuffle = !state.shuffle;
      saveState();
      render();
    } else if (action === "reset-all") {
      state.answers = {};
      saveState();
      showToast("Đã đặt lại tiến độ ôn tập.");
      render();
    } else if (action === "start-set")
      startSession(Number(btn.dataset.set), false);
    else if (action === "restart-set")
      startSession(Number(btn.dataset.set), true);
    else if (action === "start-all") startSession("all", false);
    else if (action === "start-wrong") startSession("wrong", false);
    else if (action === "restart-current") startSession(state.activeSet, true);
    else if (action === "go-home") goHome();
    else if (action === "toggle-nav") {
      state.showNavDrawer = !state.showNavDrawer;
      render();
    } else if (action === "close-nav") {
      if (e.target === btn) {
        state.showNavDrawer = false;
        render();
      }
    } else if (action === "jump-q") jumpTo(Number(btn.dataset.idx));
    else if (action === "prev-q") jumpTo(state.currentIndex - 1);
    else if (action === "next-q") jumpTo(state.currentIndex + 1);
    else if (action === "select-option")
      selectOption(btn.dataset.qid, btn.dataset.key);
    else if (action === "check-fill") checkFill(btn.dataset.qid);
    else if (action === "reveal-answer") revealAnswer(btn.dataset.qid);
    else if (action === "retry-q") retryQuestion(btn.dataset.qid);
    else if (action === "self-grade")
      selfGrade(btn.dataset.qid, btn.dataset.result === "correct");
    else if (action === "submit-exam") submitExam();
    else if (action === "finish-practice") {
      state.view = "result";
      state.resultFilter = "all";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (action === "filter-res") {
      state.resultFilter = btn.dataset.filter;
      render();
    }
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.dataset.fillInput === "true") {
      const rec = getRecord(t.dataset.qid);
      rec.blanks[Number(t.dataset.idx)] = t.value;
      saveState();
    } else if (t.dataset.essayInput === "true") {
      const rec = getRecord(t.dataset.qid);
      rec.essayText = t.value;
      saveState();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (state.view !== "quiz") return;
    const tag =
      e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea") return;

    if (e.key === "ArrowRight") {
      if (state.currentIndex < state.sessionIds.length - 1)
        jumpTo(state.currentIndex + 1);
    } else if (e.key === "ArrowLeft") {
      if (state.currentIndex > 0) jumpTo(state.currentIndex - 1);
    } else {
      const q = getQuestion(state.sessionIds[state.currentIndex]);
      if (!q) return;
      const rec = getRecord(q.id);
      if (state.mode === "practice" && rec.revealed) return;
      const upper = e.key.toUpperCase();
      if (q.type === "mc" && ["A", "B", "C", "D"].includes(upper))
        selectOption(q.id, upper);
      else if (q.type === "ox" && ["O", "X"].includes(upper))
        selectOption(q.id, upper);
    }
  });

  loadState();
  render();
})();
