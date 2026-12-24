/* ==========================================================================
   ContextCheck — Guided Digital Navigation (Interactive Prototype)
   Pure front-end JavaScript · No backend, tracking, or live scanning
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.CONTEXTCHECK_DATA;
  const VALID_SCREENS = ["home", "warning", "alternatives", "help", "false-flag"];
  const RING_CIRCUMFERENCE = 2 * Math.PI * 52; // 326.726
  const PAUSE_SECONDS = 5;

  const state = {
    currentScreen: "home",
    previousScreen: "home",
    pauseTimerId: null,
    selectedAlternativeId: null,
    selectedHelpCategory: null,
    selectedAdult: "Parent or Guardian",
    selectedNotes: new Set(),
    selectedFalseFlagReasons: new Set(),
    falseFlagResolved: false,
    falseFlagTicketId: null
  };

  /* DOM Cache */
  const els = {
    liveAnnouncer: document.getElementById("live-announcer"),
    backBar: document.getElementById("back-bar"),
    backButton: document.getElementById("back-button"),
    backButtonLabel: document.getElementById("back-button-label"),
    navItems: document.querySelectorAll("[data-nav-item]"),
    screens: document.querySelectorAll(".screen"),

    // Home
    heroExploreBtn: document.getElementById("hero-explore-btn"),
    scenarioGrid: document.getElementById("scenario-grid"),
    homeEduGrid: document.getElementById("home-edu-grid"),
    homeVideoFeedback: document.getElementById("home-video-feedback"),

    // Warning (5-second pause)
    pausePanel: document.getElementById("pause-panel"),
    countdownNumber: document.getElementById("countdown-number"),
    countdownProgress: document.getElementById("countdown-ring-progress"),
    pauseTitle: document.getElementById("pause-title"),
    pauseStatus: document.getElementById("pause-status"),
    warningDetail: document.getElementById("warning-detail"),
    warningItemTitle: document.getElementById("warning-item-title"),
    warningItemMeta: document.getElementById("warning-item-meta"),
    warningClues: document.getElementById("warning-clues"),
    warningReflection: document.getElementById("warning-reflection"),
    warningHelpBtn: document.getElementById("warning-help-btn"),
    replayPauseBtn: document.getElementById("replay-pause-btn"),

    // Alternatives
    alternativesGrid: document.getElementById("alternatives-grid"),
    alternativeConfirmation: document.getElementById("alternative-confirmation"),
    altConfirmTitle: document.getElementById("alt-confirm-title"),
    altConfirmDesc: document.getElementById("alt-confirm-desc"),
    altConfirmThumb: document.getElementById("alt-confirm-thumb"),
    altConfirmMeta: document.getElementById("alt-confirm-meta"),
    clearAltBtn: document.getElementById("clear-alt-btn"),

    // Ask a Trusted Adult
    helpForm: document.getElementById("help-form"),
    helpCategories: document.getElementById("help-categories"),
    helpAdults: document.getElementById("help-adults"),
    helpNotes: document.getElementById("help-notes"),
    helpError: document.getElementById("help-error"),
    helpConfirmation: document.getElementById("help-confirmation"),
    helpSummary: document.getElementById("help-summary"),
    newHelpBtn: document.getElementById("new-help-btn"),

    // False Flag Recovery
    falseFlagActive: document.getElementById("false-flag-active"),
    falseFlagResolvedPanel: document.getElementById("false-flag-resolved"),
    ffResourceTitle: document.getElementById("ff-resource-title"),
    ffResourceSource: document.getElementById("ff-resource-source"),
    ffWarningReason: document.getElementById("ff-warning-reason"),
    ffTerms: document.getElementById("ff-terms"),
    ffReasons: document.getElementById("ff-reasons"),
    reportFalseFlagBtn: document.getElementById("report-false-flag-btn"),
    ffHelpBtn: document.getElementById("ff-help-btn"),
    ffResolvedDesc: document.getElementById("ff-resolved-desc"),
    ffTicketSummary: document.getElementById("ff-ticket-summary"),
    ffLessonSource: document.getElementById("ff-lesson-source"),
    ffLessonArt: document.getElementById("ff-lesson-art"),
    ffLessonTitle: document.getElementById("ff-lesson-title"),
    ffLessonBody: document.getElementById("ff-lesson-body"),
    ffLessonPoints: document.getElementById("ff-lesson-points"),
    resetFalseFlagBtn: document.getElementById("reset-false-flag-btn")
  };

  /* Helpers */
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function announce(message) {
    if (!els.liveAnnouncer) return;
    els.liveAnnouncer.textContent = "";
    window.setTimeout(() => {
      els.liveAnnouncer.textContent = message;
    }, 30);
  }

  function screenLabel(screenName) {
    const labels = {
      home: "Home Dashboard",
      warning: "Safety Warning",
      alternatives: "Safer Alternatives",
      help: "Ask a Trusted Adult",
      "false-flag": "False Flag Recovery"
    };
    return labels[screenName] || "Home Dashboard";
  }

  function formatLocalTime() {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  /* Navigation */
  function navigateTo(screenName, options = {}) {
    const target = VALID_SCREENS.includes(screenName) ? screenName : "home";
    const { pushHash = true, preselectHelpCategory = null } = options;

    if (state.currentScreen !== target) {
      state.previousScreen = state.currentScreen;
    }

    // Stop active countdown if leaving the warning screen
    if (target !== "warning") {
      stopPauseTimer();
    }

    state.currentScreen = target;

    els.screens.forEach((section) => {
      const isActive = section.dataset.screen === target;
      section.hidden = !isActive;
    });

    // Update header nav highlight
    els.navItems.forEach((item) => {
      const isActive = item.dataset.navItem === target;
      item.classList.toggle("is-active", isActive);
      if (isActive) {
        item.setAttribute("aria-current", "page");
      } else {
        item.removeAttribute("aria-current");
      }
    });

    // Show back/home bar on non-home screens
    if (target === "home") {
      els.backBar.hidden = true;
    } else {
      els.backBar.hidden = false;
      const backTarget = state.previousScreen && state.previousScreen !== target
        ? state.previousScreen
        : "home";
      els.backButton.dataset.backTarget = backTarget;
      els.backButtonLabel.textContent = `Back to ${screenLabel(backTarget)}`;
    }

    if (preselectHelpCategory) {
      preselectCategory(preselectHelpCategory);
      resetHelpConfirmationView();
    }

    if (target === "warning") {
      startPauseCountdown();
    }

    if (target === "false-flag") {
      renderFalseFlagState();
    }

    if (pushHash && window.location.hash !== `#${target}`) {
      window.location.hash = target;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    announce(`Opened ${screenLabel(target)} screen.`);
  }

  /* ========================================================================
     SCREEN 1: HOME DASHBOARD
     ======================================================================== */
  function renderHome() {
    const sus = DATA.suspiciousRecommendation;
    const ff = DATA.falseFlagResource;

    els.scenarioGrid.innerHTML = `
      <article class="scenario-card scenario-card--suspicious">
        <div class="scenario-card__thumb">
          ${sus.artSvg}
          <span class="thumb-badge thumb-badge--caution">Suspicious Sample</span>
          <span class="thumb-duration">${escapeHtml(sus.duration)}</span>
        </div>
        <div class="scenario-card__body">
          <div class="scenario-card__meta">
            <span>${escapeHtml(sus.category)}</span>
            <span>·</span>
            <span>Unverified channel</span>
          </div>
          <h3 class="scenario-card__title">${escapeHtml(sus.title)}</h3>
          <p class="scenario-card__desc">${escapeHtml(sus.summary)}</p>
          <div class="scenario-card__cue scenario-card__cue--yellow">
            ${escapeHtml(sus.cueLabel)}
          </div>
          <div class="scenario-card__actions">
            <button type="button" class="btn btn--yellow btn--full" id="explore-suspicious-btn">
              Explore Recommendation
            </button>
          </div>
        </div>
      </article>

      <article class="scenario-card scenario-card--biology">
        <div class="scenario-card__thumb">
          ${ff.artSvg}
          <span class="thumb-badge thumb-badge--school">School Biology Demo</span>
          <span class="thumb-duration">${escapeHtml(ff.duration)}</span>
        </div>
        <div class="scenario-card__body">
          <div class="scenario-card__meta">
            <span>${escapeHtml(ff.category)}</span>
            <span>·</span>
            <span>Trusted portal (demo)</span>
          </div>
          <h3 class="scenario-card__title">${escapeHtml(ff.title)}</h3>
          <p class="scenario-card__desc">${escapeHtml(ff.summary)}</p>
          <div class="scenario-card__cue scenario-card__cue--green">
            ${escapeHtml(ff.cueLabel)}
          </div>
          <div class="scenario-card__actions">
            <button type="button" class="btn btn--primary btn--full" id="explore-biology-btn">
              Open School Resource Demo
            </button>
          </div>
        </div>
      </article>
    `;

    document.getElementById("explore-suspicious-btn").addEventListener("click", () => {
      navigateTo("warning");
    });

    document.getElementById("explore-biology-btn").addEventListener("click", () => {
      navigateTo("false-flag");
    });

    els.homeEduGrid.innerHTML = DATA.homeEducationalVideos
      .map(
        (video) => `
        <article class="video-card">
          <div class="video-card__thumb">
            ${video.artSvg}
            <span class="thumb-duration">${escapeHtml(video.duration)}</span>
          </div>
          <div class="video-card__body">
            <div class="video-card__top">
              <span>${escapeHtml(video.topic)}</span>
              <span>${escapeHtml(video.ageTag)}</span>
            </div>
            <h3 class="video-card__title">${escapeHtml(video.title)}</h3>
            <p class="video-card__channel">${escapeHtml(video.channel)}</p>
            <p class="video-card__desc">${escapeHtml(video.summary)}</p>
            <div class="video-card__actions">
              <button type="button" class="btn btn--secondary btn--full" data-edu-id="${escapeHtml(video.id)}">
                Preview Educational Video
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    els.homeEduGrid.querySelectorAll("[data-edu-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const video = DATA.homeEducationalVideos.find((v) => v.id === btn.dataset.eduId);
        if (!video) return;
        showHomeVideoFeedback(video);
      });
    });
  }

  function showHomeVideoFeedback(video) {
    els.homeVideoFeedback.hidden = false;
    els.homeVideoFeedback.innerHTML = `
      <div>
        <div class="inline-feedback__title">Simulated Video Opened: ${escapeHtml(video.title)}</div>
        <p class="inline-feedback__text">
          From <strong>${escapeHtml(video.channel)}</strong> (${escapeHtml(video.duration)}). No warnings found in this sample educational clip. No external video is streamed in this prototype.
        </p>
      </div>
      <button type="button" class="btn btn--ghost btn--sm" id="dismiss-home-feedback">Close</button>
    `;

    document.getElementById("dismiss-home-feedback").addEventListener("click", () => {
      els.homeVideoFeedback.hidden = true;
    });

    els.homeVideoFeedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
    announce(`Opened simulated preview for ${video.title}.`);
  }

  /* ========================================================================
     SCREEN 2: SAFETY WARNING (5-SECOND PAUSE)
     ======================================================================== */
  function renderWarningDetails() {
    const sus = DATA.suspiciousRecommendation;
    els.warningItemTitle.textContent = sus.title;
    els.warningItemMeta.textContent = sus.metaLine;
    els.warningReflection.textContent = `“${sus.reflectionQuestion}”`;
    els.warningClues.innerHTML = sus.clues
      .map(
        (clue) => `
        <div class="clue-item">
          <div class="clue-item__title">
            <span class="clue-dot" aria-hidden="true"></span>
            <span>${escapeHtml(clue.title)}</span>
          </div>
          <p class="clue-item__text">${escapeHtml(clue.text)}</p>
        </div>
      `
      )
      .join("");
  }

  function stopPauseTimer() {
    if (state.pauseTimerId !== null) {
      window.clearInterval(state.pauseTimerId);
      state.pauseTimerId = null;
    }
  }

  function startPauseCountdown() {
    stopPauseTimer();

    let remaining = PAUSE_SECONDS;

    // Reset UI to calm 5-second pause state
    els.pausePanel.classList.remove("is-complete");
    els.warningDetail.hidden = true;
    els.countdownNumber.textContent = String(remaining);
    els.pauseTitle.textContent = "Breathe in… let’s check the clues together";
    els.pauseStatus.textContent =
      "Waiting 5 seconds gives you space to think before clicking. Your safety guide will open automatically when the timer finishes.";

    els.countdownProgress.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    els.countdownProgress.style.strokeDashoffset = "0";

    announce("Starting simulated five-second pause before showing the warning card.");

    state.pauseTimerId = window.setInterval(() => {
      remaining -= 1;

      if (remaining > 0) {
        const elapsedFraction = (PAUSE_SECONDS - remaining) / PAUSE_SECONDS;
        els.countdownNumber.textContent = String(remaining);
        els.countdownProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE * elapsedFraction);
        return;
      }

      // Countdown complete
      stopPauseTimer();
      els.countdownNumber.textContent = "✓";
      els.countdownProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
      els.pausePanel.classList.add("is-complete");
      els.pauseTitle.textContent = "Pause complete — ready to review!";
      els.pauseStatus.textContent =
        "Take a look at the clues below and decide whether to pick a safer video or ask a trusted adult.";
      els.warningDetail.hidden = false;

      announce("Five-second pause complete. Explanatory warning card is now visible.");
    }, 1000);
  }

  /* ========================================================================
     SCREEN 3: SAFER ALTERNATIVES
     ======================================================================== */
  function renderAlternatives() {
    els.alternativesGrid.innerHTML = DATA.saferAlternatives
      .map((alt) => {
        const isSelected = state.selectedAlternativeId === alt.id;
        return `
          <article class="video-card ${isSelected ? "is-selected" : ""}">
            <div class="video-card__thumb">
              ${alt.artSvg}
              <span class="thumb-duration">${escapeHtml(alt.duration)}</span>
            </div>
            <div class="video-card__body">
              <div class="video-card__top">
                <span>${escapeHtml(alt.topic)}</span>
                <span>Ages 9–12</span>
              </div>
              <h3 class="video-card__title">${escapeHtml(alt.title)}</h3>
              <p class="video-card__channel">${escapeHtml(alt.channel)}</p>
              <p class="video-card__desc">${escapeHtml(alt.summary)}</p>
              <ul class="trust-list">
                ${alt.trustPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
              </ul>
              <div class="video-card__actions">
                <button type="button" class="btn ${isSelected ? "btn--secondary" : "btn--primary"} btn--full" data-alt-id="${escapeHtml(alt.id)}">
                  ${isSelected ? "Selected ✓" : "Choose This Video"}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    els.alternativesGrid.querySelectorAll("[data-alt-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectAlternative(btn.dataset.altId);
      });
    });
  }

  function selectAlternative(id) {
    const selected = DATA.saferAlternatives.find((item) => item.id === id);
    if (!selected) return;

    state.selectedAlternativeId = id;
    renderAlternatives();

    els.altConfirmTitle.textContent = `You selected: ${selected.title}`;
    els.altConfirmDesc.textContent =
      `Nice pick! ${selected.summary} This choice avoids pop-ups and mystery downloads.`;
    els.altConfirmThumb.innerHTML = selected.artSvg;
    els.altConfirmMeta.textContent = `${selected.channel} · ${selected.duration}`;
    els.alternativeConfirmation.hidden = false;

    els.alternativeConfirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
    announce(`Confirmed safer alternative: ${selected.title}.`);
  }

  /* ========================================================================
     SCREEN 4: ASK A TRUSTED ADULT
     ======================================================================== */
  function renderHelpForm() {
    els.helpCategories.innerHTML = DATA.helpCategories
      .map(
        (cat) => `
        <label class="category-option ${state.selectedHelpCategory === cat.id ? "is-selected" : ""}">
          <input
            type="radio"
            name="concernCategory"
            value="${escapeHtml(cat.id)}"
            ${state.selectedHelpCategory === cat.id ? "checked" : ""}
          />
          <span>
            <span class="category-option__title">${escapeHtml(cat.title)}</span>
            <span class="category-option__desc">${escapeHtml(cat.desc)}</span>
          </span>
        </label>
      `
      )
      .join("");

    els.helpCategories.querySelectorAll('input[name="concernCategory"]').forEach((input) => {
      input.addEventListener("change", () => {
        state.selectedHelpCategory = input.value;
        els.helpError.hidden = true;
        updateHelpCategoryStyles();
      });
    });

    els.helpAdults.innerHTML = DATA.helpAdults
      .map(
        (adult) => `
        <button
          type="button"
          class="chip-btn"
          data-adult="${escapeHtml(adult)}"
          aria-pressed="${state.selectedAdult === adult ? "true" : "false"}"
        >${escapeHtml(adult)}</button>
      `
      )
      .join("");

    els.helpAdults.querySelectorAll("[data-adult]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedAdult = btn.dataset.adult;
        els.helpAdults.querySelectorAll("[data-adult]").forEach((other) => {
          other.setAttribute("aria-pressed", other === btn ? "true" : "false");
        });
      });
    });

    els.helpNotes.innerHTML = DATA.helpQuickNotes
      .map(
        (note) => `
        <button
          type="button"
          class="chip-btn"
          data-note="${escapeHtml(note)}"
          aria-pressed="${state.selectedNotes.has(note) ? "true" : "false"}"
        >${escapeHtml(note)}</button>
      `
      )
      .join("");

    els.helpNotes.querySelectorAll("[data-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.dataset.note;
        if (state.selectedNotes.has(value)) {
          state.selectedNotes.delete(value);
          btn.setAttribute("aria-pressed", "false");
        } else {
          state.selectedNotes.add(value);
          btn.setAttribute("aria-pressed", "true");
        }
      });
    });
  }

  function updateHelpCategoryStyles() {
    els.helpCategories.querySelectorAll(".category-option").forEach((label) => {
      const radio = label.querySelector('input[type="radio"]');
      label.classList.toggle("is-selected", radio.checked);
    });
  }

  function preselectCategory(categoryId) {
    state.selectedHelpCategory = categoryId;
    const radio = els.helpCategories.querySelector(`input[value="${categoryId}"]`);
    if (radio) {
      radio.checked = true;
      updateHelpCategoryStyles();
      els.helpError.hidden = true;
    }
  }

  function resetHelpConfirmationView() {
    els.helpForm.hidden = false;
    els.helpConfirmation.hidden = true;
    els.helpError.hidden = true;
  }

  function handleHelpSubmit(event) {
    event.preventDefault();

    if (!state.selectedHelpCategory) {
      els.helpError.hidden = false;
      const firstRadio = els.helpCategories.querySelector('input[type="radio"]');
      if (firstRadio) firstRadio.focus();
      announce("Please choose a concern category before submitting.");
      return;
    }

    const categoryObj = DATA.helpCategories.find((c) => c.id === state.selectedHelpCategory);
    const notesText = state.selectedNotes.size > 0
      ? Array.from(state.selectedNotes).join(" · ")
      : "No extra note added";

    els.helpSummary.innerHTML = `
      <div>
        <span class="summary-item__label">Concern Category</span>
        <span class="summary-item__value">${escapeHtml(categoryObj ? categoryObj.title : "General check-in")}</span>
      </div>
      <div>
        <span class="summary-item__label">Simulated Recipient</span>
        <span class="summary-item__value">${escapeHtml(state.selectedAdult)}</span>
      </div>
      <div>
        <span class="summary-item__label">Quick Notes</span>
        <span class="summary-item__value">${escapeHtml(notesText)}</span>
      </div>
      <div>
        <span class="summary-item__label">Status (Local Demo)</span>
        <span class="summary-item__value">Simulated at ${escapeHtml(formatLocalTime())} · Not sent</span>
      </div>
    `;

    els.helpForm.hidden = true;
    els.helpConfirmation.hidden = false;
    els.helpConfirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
    announce("Simulated help request ready. No real message was sent.");
  }

  /* ========================================================================
     SCREEN 5: FALSE FLAG RECOVERY
     ======================================================================== */
  function renderFalseFlagStatic() {
    const ff = DATA.falseFlagResource;
    els.ffResourceTitle.textContent = ff.title;
    els.ffResourceSource.textContent = `${ff.source} · ${ff.duration}`;
    els.ffWarningReason.textContent = ff.warningReason;

    els.ffTerms.innerHTML = ff.flaggedTerms
      .map((term) => `<span class="term-pill">${escapeHtml(term)}</span>`)
      .join("");

    els.ffReasons.innerHTML = ff.reasonOptions
      .map(
        (reason) => `
        <button
          type="button"
          class="chip-btn"
          data-ff-reason="${escapeHtml(reason)}"
          aria-pressed="${state.selectedFalseFlagReasons.has(reason) ? "true" : "false"}"
        >${escapeHtml(reason)}</button>
      `
      )
      .join("");

    els.ffReasons.querySelectorAll("[data-ff-reason]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.dataset.ffReason;
        if (state.selectedFalseFlagReasons.has(value)) {
          state.selectedFalseFlagReasons.delete(value);
          btn.setAttribute("aria-pressed", "false");
        } else {
          state.selectedFalseFlagReasons.add(value);
          btn.setAttribute("aria-pressed", "true");
        }
      });
    });

    // Restored lesson preview
    els.ffLessonSource.textContent = ff.restoredLesson.source;
    els.ffLessonArt.innerHTML = ff.artSvg;
    els.ffLessonTitle.textContent = ff.restoredLesson.title;
    els.ffLessonBody.textContent = ff.restoredLesson.body;
    els.ffLessonPoints.innerHTML = ff.restoredLesson.points
      .map((pt) => `<li>${escapeHtml(pt)}</li>`)
      .join("");
  }

  function renderFalseFlagState() {
    els.falseFlagActive.hidden = state.falseFlagResolved;
    els.falseFlagResolvedPanel.hidden = !state.falseFlagResolved;
  }

  function handleReportFalseFlag() {
    const randomNum = 100 + Math.floor(Math.random() * 899);
    state.falseFlagTicketId = `DEMO-FF-${randomNum}`;
    state.falseFlagResolved = true;

    const reasons = state.selectedFalseFlagReasons.size > 0
      ? Array.from(state.selectedFalseFlagReasons).join(" · ")
      : "Reported as legitimate school content";

    els.ffResolvedDesc.textContent =
      "Thank you for speaking up! In this prototype, access to your Grade 6 biology lesson has been restored and the mistake has been marked for review (no real report was sent).";

    els.ffTicketSummary.innerHTML = `
      <div>
        <span class="summary-item__label">Resource</span>
        <span class="summary-item__value">${escapeHtml(DATA.falseFlagResource.title)}</span>
      </div>
      <div>
        <span class="summary-item__label">Demo Review Reference</span>
        <span class="summary-item__value">${escapeHtml(state.falseFlagTicketId)}</span>
      </div>
      <div>
        <span class="summary-item__label">Selected Reason</span>
        <span class="summary-item__value">${escapeHtml(reasons)}</span>
      </div>
      <div>
        <span class="summary-item__label">Prototype Status</span>
        <span class="summary-item__value">Access restored · Marked for review (${escapeHtml(formatLocalTime())})</span>
      </div>
    `;

    renderFalseFlagState();
    els.falseFlagResolvedPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    announce("False flag reported. Access has been restored in this prototype and the issue is marked for review.");
  }

  function handleResetFalseFlag() {
    state.falseFlagResolved = false;
    state.falseFlagTicketId = null;
    state.selectedFalseFlagReasons.clear();
    els.ffReasons.querySelectorAll("[data-ff-reason]").forEach((btn) => {
      btn.setAttribute("aria-pressed", "false");
    });
    renderFalseFlagState();
    window.scrollTo({ top: 0, behavior: "smooth" });
    announce("False flag demo reset.");
  }

  /* ========================================================================
     EVENT BINDINGS & INIT
     ======================================================================== */
  function bindEvents() {
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateTo(btn.dataset.nav);
      });
    });

    els.backButton.addEventListener("click", () => {
      const target = els.backButton.dataset.backTarget || "home";
      navigateTo(target);
    });

    els.heroExploreBtn.addEventListener("click", () => {
      navigateTo("warning");
    });

    els.replayPauseBtn.addEventListener("click", () => {
      startPauseCountdown();
    });

    els.warningHelpBtn.addEventListener("click", () => {
      navigateTo("help", { preselectHelpCategory: "suspicious-link" });
    });

    els.clearAltBtn.addEventListener("click", () => {
      state.selectedAlternativeId = null;
      els.alternativeConfirmation.hidden = true;
      renderAlternatives();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    els.helpForm.addEventListener("submit", handleHelpSubmit);

    els.newHelpBtn.addEventListener("click", () => {
      state.selectedHelpCategory = null;
      state.selectedNotes.clear();
      renderHelpForm();
      resetHelpConfirmationView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    els.reportFalseFlagBtn.addEventListener("click", handleReportFalseFlag);

    els.ffHelpBtn.addEventListener("click", () => {
      navigateTo("help", { preselectHelpCategory: "school-mistake" });
    });

    els.resetFalseFlagBtn.addEventListener("click", handleResetFalseFlag);

    window.addEventListener("hashchange", () => {
      const hashScreen = window.location.hash.replace("#", "").trim();
      if (VALID_SCREENS.includes(hashScreen) && hashScreen !== state.currentScreen) {
        navigateTo(hashScreen, { pushHash: false });
      }
    });
  }

  function init() {
    renderHome();
    renderWarningDetails();
    renderAlternatives();
    renderHelpForm();
    renderFalseFlagStatic();
    bindEvents();

    const initialHash = window.location.hash.replace("#", "").trim();
    const initialScreen = VALID_SCREENS.includes(initialHash) ? initialHash : "home";
    navigateTo(initialScreen, { pushHash: false });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
