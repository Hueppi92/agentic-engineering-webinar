(function () {
  "use strict";

  const TOTAL = CONFIG.TOTAL_DOORS;
  const STORAGE_KEY = CONFIG.STORAGE_KEY;

  // Fixed visual layout for the 6 × 8 calendar grid. Slot 0 is the large
  // finale door and always belongs to day 24. The remaining slots receive the
  // shuffled day numbers.
  const SLOT_LAYOUT = [
    { col: 1, row: 1, width: 3, height: 2 }, // finale
    { col: 4, row: 1, width: 2, height: 2 },
    { col: 6, row: 1, width: 1, height: 1 },
    { col: 6, row: 2, width: 1, height: 1 },
    { col: 1, row: 3, width: 2, height: 2 },
    { col: 3, row: 3, width: 2, height: 2 },
    { col: 5, row: 3, width: 2, height: 1 },
    { col: 5, row: 4, width: 2, height: 1 },
    { col: 1, row: 5, width: 2, height: 2 },
    { col: 3, row: 5, width: 2, height: 2 },
    { col: 5, row: 5, width: 2, height: 1 },
    { col: 5, row: 6, width: 2, height: 1 },
    { col: 1, row: 7, width: 1, height: 1 },
    { col: 2, row: 7, width: 1, height: 1 },
    { col: 3, row: 7, width: 1, height: 1 },
    { col: 4, row: 7, width: 1, height: 1 },
    { col: 5, row: 7, width: 1, height: 1 },
    { col: 6, row: 7, width: 1, height: 1 },
    { col: 1, row: 8, width: 1, height: 1 },
    { col: 2, row: 8, width: 1, height: 1 },
    { col: 3, row: 8, width: 1, height: 1 },
    { col: 4, row: 8, width: 1, height: 1 },
    { col: 5, row: 8, width: 1, height: 1 },
    { col: 6, row: 8, width: 1, height: 1 },
  ];

  const elements = {
    grid: document.getElementById("calendar-grid"),
    progressCount: document.getElementById("progress-count"),
    progressBar: document.querySelector(".progress-bar"),
    progressFill: document.getElementById("progress-fill"),
    statusMessage: document.getElementById("status-message"),
    resetButton: document.getElementById("reset-button"),
    dialog: document.getElementById("door-dialog"),
    dialogClose: document.getElementById("dialog-close"),
    quizView: document.getElementById("quiz-view"),
    rewardView: document.getElementById("reward-view"),
    dialogKicker: document.getElementById("dialog-kicker"),
    dialogTitle: document.getElementById("dialog-title"),
    answerOptions: document.getElementById("answer-options"),
    answerFeedback: document.getElementById("answer-feedback"),
    answerHint: document.getElementById("answer-hint"),
    rewardKicker: document.getElementById("reward-kicker"),
    rewardTitle: document.getElementById("reward-title"),
    rewardText: document.getElementById("reward-text"),
    rewardContinue: document.getElementById("reward-continue"),
  };

  let state = null;
  let activeDay = null;
  let wrongAttempts = 0;
  let focusDayAfterClose = null;

  // ---------------------------------------------------------------------------
  // Persistence
  // ---------------------------------------------------------------------------

  function shuffle(values) {
    const result = values.slice();
    for (let index = result.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
    }
    return result;
  }

  function createShuffledOrder() {
    const days = [];
    for (let day = 1; day < TOTAL; day += 1) {
      days.push(day);
    }
    return [TOTAL, ...shuffle(days)];
  }

  function createProgress() {
    return {
      version: 1,
      order: createShuffledOrder(),
      solvedDays: [],
    };
  }

  function normalizeProgress(raw) {
    if (!raw || raw.version !== 1) {
      return null;
    }

    const order = raw.order;
    if (!Array.isArray(order) || order.length !== TOTAL || order[0] !== TOTAL) {
      return null;
    }

    const uniqueDays = new Set(order);
    if (uniqueDays.size !== TOTAL) {
      return null;
    }

    for (const day of order) {
      if (!Number.isInteger(day) || day < 1 || day > TOTAL) {
        return null;
      }
    }

    // Progress is sequential: only keep the contiguous prefix 1..n. This makes
    // corrupted or hand-edited storage fail safe instead of producing holes.
    const solvedSet = new Set(
      Array.isArray(raw.solvedDays)
        ? raw.solvedDays.filter(
            (day) => Number.isInteger(day) && day >= 1 && day <= TOTAL,
          )
        : [],
    );
    const solvedDays = [];
    for (let day = 1; day <= TOTAL; day += 1) {
      if (!solvedSet.has(day)) {
        break;
      }
      solvedDays.push(day);
    }

    return { version: 1, order, solvedDays };
  }

  function loadProgress() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        return createProgress();
      }
      return normalizeProgress(JSON.parse(stored)) || createProgress();
    } catch (error) {
      console.warn("Der Fortschritt konnte nicht geladen werden.", error);
      return createProgress();
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn("Der Fortschritt konnte nicht gespeichert werden.", error);
    }
  }

  // ---------------------------------------------------------------------------
  // Game state
  // ---------------------------------------------------------------------------

  function getDoorData(day) {
    return DOORS.find((door) => door.day === day) || null;
  }

  function isSolved(day) {
    return state.solvedDays.includes(day);
  }

  function getOpenDay() {
    for (let day = 1; day <= TOTAL; day += 1) {
      if (!isSolved(day)) {
        return day;
      }
    }
    return null;
  }

  function getDoorState(day) {
    if (isSolved(day)) {
      return "solved";
    }
    return day === getOpenDay() ? "open" : "locked";
  }

  // ---------------------------------------------------------------------------
  // Calendar rendering
  // ---------------------------------------------------------------------------

  function createElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) {
      element.className = className;
    }
    if (text !== undefined) {
      element.textContent = text;
    }
    return element;
  }

  function getDoorLabel(day, doorState) {
    const data = getDoorData(day);
    const prefix = day === TOTAL ? "Finale, " : "";
    if (doorState === "solved") {
      return `${prefix}Türchen ${day}, gelöst: ${data ? data.rewardShort : "geschafft"}`;
    }
    if (doorState === "open") {
      return `${prefix}Türchen ${day}, jetzt spielbar`;
    }
    return `${prefix}Türchen ${day}, verriegelt`;
  }

  function renderDoor(day, slotIndex) {
    const layout = SLOT_LAYOUT[slotIndex];
    const doorState = getDoorState(day);
    const data = getDoorData(day);

    const door = createElement("button", `door door--${doorState}`);
    door.type = "button";
    door.dataset.day = String(day);
    door.style.setProperty("--col", `${layout.col} / span ${layout.width}`);
    door.style.setProperty("--row", `${layout.row} / span ${layout.height}`);
    door.setAttribute("aria-label", getDoorLabel(day, doorState));

    if (day === TOTAL) {
      door.classList.add("door--finale");
    }
    if (doorState === "locked") {
      door.disabled = true;
    }

    door.appendChild(createElement("span", "door-number", String(day)));

    if (day === TOTAL) {
      door.appendChild(createElement("span", "door-finale-badge", "Finale"));
    }

    if (doorState === "solved" && data) {
      const reward = createElement("span", "door-reward");
      reward.appendChild(createElement("span", "door-reward-emoji", data.rewardEmoji));
      reward.appendChild(createElement("span", "door-reward-label", data.rewardShort));
      door.appendChild(reward);
      const check = createElement("span", "door-check", "✓");
      check.setAttribute("aria-hidden", "true");
      door.appendChild(check);
    } else if (doorState === "open") {
      door.appendChild(createElement("span", "door-status door-status--open", "Jetzt öffnen"));
    } else {
      const lock = createElement("span", "door-status door-status--locked", "🔒");
      lock.setAttribute("aria-hidden", "true");
      door.appendChild(lock);
    }

    return door;
  }

  function renderCalendar() {
    const fragment = document.createDocumentFragment();
    state.order.forEach((day, slotIndex) => {
      fragment.appendChild(renderDoor(day, slotIndex));
    });
    elements.grid.replaceChildren(fragment);
    updateProgress();
  }

  function updateProgress() {
    const solvedCount = state.solvedDays.length;
    elements.progressCount.textContent = `${solvedCount} von ${TOTAL} Türchen geöffnet`;
    elements.progressFill.style.width = `${(solvedCount / TOTAL) * 100}%`;
    elements.progressBar.setAttribute("aria-valuenow", String(solvedCount));
  }

  function announce(message) {
    elements.statusMessage.textContent = message;
  }

  function focusDoor(day) {
    const door = elements.grid.querySelector(`.door[data-day="${day}"]`);
    if (door) {
      door.focus();
    }
  }

  // ---------------------------------------------------------------------------
  // Dialog
  // ---------------------------------------------------------------------------

  function openDialog() {
    if (!elements.dialog.open) {
      elements.dialog.showModal();
    }
  }

  function renderAnswers(data) {
    const fragment = document.createDocumentFragment();
    data.options.forEach((option, index) => {
      const button = createElement("button", "answer-option");
      button.type = "button";
      button.dataset.index = String(index);
      button.appendChild(
        createElement("span", "answer-letter", String.fromCharCode(65 + index)),
      );
      button.appendChild(createElement("span", "answer-text", option));
      fragment.appendChild(button);
    });
    elements.answerOptions.replaceChildren(fragment);
  }

  function openDoor(day) {
    const data = getDoorData(day);
    if (!data) {
      return;
    }

    activeDay = day;
    focusDayAfterClose = day;

    if (isSolved(day)) {
      showReward(data, true);
      return;
    }

    if (day !== getOpenDay()) {
      return;
    }

    wrongAttempts = 0;
    elements.quizView.hidden = false;
    elements.rewardView.hidden = true;
    elements.dialogKicker.textContent = `Türchen ${day} · Multiple-Choice`;
    elements.dialogTitle.textContent = data.question;
    elements.answerFeedback.textContent = "";
    elements.answerHint.hidden = true;
    elements.answerHint.textContent = "";
    renderAnswers(data);
    elements.dialog.setAttribute("aria-labelledby", "dialog-title");
    openDialog();

    window.requestAnimationFrame(() => {
      const firstOption = elements.answerOptions.querySelector(".answer-option");
      if (firstOption) {
        firstOption.focus();
      }
    });
  }

  function showReward(data, replay) {
    elements.quizView.hidden = true;
    elements.rewardView.hidden = false;
    elements.rewardKicker.textContent = replay
      ? `Türchen ${data.day} · Belohnung`
      : `Türchen ${data.day} gelöst`;
    elements.rewardTitle.textContent = replay
      ? data.rewardShort
      : getOpenDay() === null
        ? "Alle Türchen geöffnet!"
        : "Geschafft!";
    elements.rewardText.textContent = data.reward;
    elements.dialog.setAttribute("aria-labelledby", "reward-title");
    openDialog();

    window.requestAnimationFrame(() => {
      elements.rewardTitle.focus();
    });
  }

  function handleCorrect(data) {
    elements.answerFeedback.textContent = "Richtig!";
    const options = elements.answerOptions.querySelectorAll(".answer-option");
    options.forEach((option) => {
      option.disabled = true;
    });

    state.solvedDays.push(data.day);
    state.solvedDays.sort((left, right) => left - right);
    saveProgress();
    renderCalendar();

    const nextDay = getOpenDay();
    focusDayAfterClose = nextDay === null ? data.day : nextDay;

    showReward(data, false);
    announce(
      nextDay === null
        ? "Alle 24 Türchen sind geöffnet. Frohe Weihnachten!"
        : `Türchen ${data.day} gelöst. Türchen ${nextDay} ist jetzt offen.`,
    );
  }

  function handleWrong(button, data) {
    wrongAttempts += 1;
    button.classList.add("answer-option--wrong");
    window.setTimeout(() => {
      button.classList.remove("answer-option--wrong");
    }, 600);

    elements.answerFeedback.textContent = "Nicht ganz — versuch es nochmal!";

    if (wrongAttempts >= 3 && data.hint) {
      elements.answerHint.textContent = `Tipp: ${data.hint}`;
      elements.answerHint.hidden = false;
    }
  }

  // ---------------------------------------------------------------------------
  // Events
  // ---------------------------------------------------------------------------

  elements.grid.addEventListener("click", (event) => {
    const door = event.target.closest(".door");
    if (!door || door.disabled) {
      return;
    }
    openDoor(Number(door.dataset.day));
  });

  elements.answerOptions.addEventListener("click", (event) => {
    const button = event.target.closest(".answer-option");
    if (!button || activeDay === null || button.disabled) {
      return;
    }

    const data = getDoorData(activeDay);
    if (!data || isSolved(activeDay)) {
      return;
    }

    if (Number(button.dataset.index) === data.correctIndex) {
      handleCorrect(data);
    } else {
      handleWrong(button, data);
    }
  });

  elements.dialogClose.addEventListener("click", () => {
    elements.dialog.close();
  });

  elements.rewardContinue.addEventListener("click", () => {
    elements.dialog.close();
  });

  elements.dialog.addEventListener("close", () => {
    activeDay = null;
    wrongAttempts = 0;
    renderCalendar();

    const targetDay = focusDayAfterClose;
    focusDayAfterClose = null;
    if (targetDay !== null) {
      focusDoor(targetDay);
    } else {
      elements.resetButton.focus();
    }
  });

  elements.resetButton.addEventListener("click", () => {
    const confirmed = window.confirm(
      "Fortschritt wirklich zurücksetzen? Alle geöffneten Türchen werden geleert.",
    );
    if (!confirmed) {
      return;
    }

    state = createProgress();
    saveProgress();
    renderCalendar();
    focusDayAfterClose = null;
    announce("Fortschritt zurückgesetzt. Türchen 1 ist bereit.");
    focusDoor(1);
  });

  // ---------------------------------------------------------------------------
  // Init
  // ---------------------------------------------------------------------------

  state = loadProgress();
  saveProgress();
  renderCalendar();

  const openDay = getOpenDay();
  announce(
    openDay === null
      ? "Alle 24 Türchen sind geöffnet."
      : `Türchen ${openDay} ist bereit.`,
  );
})();
