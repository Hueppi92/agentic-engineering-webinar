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
    taskBody: document.getElementById("task-body"),
    answerFeedback: document.getElementById("answer-feedback"),
    answerHint: document.getElementById("answer-hint"),
    rewardKicker: document.getElementById("reward-kicker"),
    rewardTitle: document.getElementById("reward-title"),
    rewardText: document.getElementById("reward-text"),
    rewardContinue: document.getElementById("reward-continue"),
    finaleDialog: document.getElementById("finale-dialog"),
    finaleTitle: document.getElementById("finale-title"),
    finaleReplay: document.getElementById("finale-replay"),
    finaleClose: document.getElementById("finale-close"),
  };

  let state = null;
  let activeDay = null;
  let wrongAttempts = 0;
  let sequenceProgress = 0;
  let sequenceHighlightTimer = null;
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
  // Game state and date locking
  // ---------------------------------------------------------------------------

  function getDoorData(day) {
    return DOORS.find((door) => door.day === day) || null;
  }

  function isSolved(day) {
    return state.solvedDays.includes(day);
  }

  function isDateLockEnabled() {
    return CONFIG.DATE_LOCK_ENABLED === true;
  }

  // Doors unlock on their December date. Before December nothing is playable;
  // from December 24 onwards the whole calendar stays available for catch-up.
  function getPlayableThroughDay() {
    if (!isDateLockEnabled()) {
      return TOTAL;
    }
    const now = new Date();
    if (now.getMonth() + 1 !== 12) {
      return 0;
    }
    return Math.min(now.getDate(), TOTAL);
  }

  function getNextUnsolvedDay() {
    for (let day = 1; day <= TOTAL; day += 1) {
      if (!isSolved(day)) {
        return day;
      }
    }
    return null;
  }

  function isCalendarComplete() {
    return state.solvedDays.length === TOTAL;
  }

  function getOpenDay() {
    const next = getNextUnsolvedDay();
    if (next === null) {
      return null;
    }
    return next <= getPlayableThroughDay() ? next : null;
  }

  function getDoorState(day) {
    if (isSolved(day)) {
      return "solved";
    }
    return day === getOpenDay() ? "open" : "locked";
  }

  function getStatusMessage() {
    if (isCalendarComplete()) {
      return "Alle 24 Türchen sind geöffnet.";
    }

    const openDay = getOpenDay();
    if (openDay !== null) {
      return `Türchen ${openDay} ist bereit.`;
    }

    const nextDay = getNextUnsolvedDay();
    if (isDateLockEnabled() && getPlayableThroughDay() === 0) {
      return "Der Kalender öffnet am 1. Dezember.";
    }
    return `Alle Türchen bis heute sind geöffnet. Türchen ${nextDay} ist ab dem ${nextDay}. Dezember spielbar.`;
  }

  function getSolveMessage(day) {
    if (isCalendarComplete()) {
      return "Alle 24 Türchen gelöst — das Finale beginnt!";
    }

    const nextOpenDay = getOpenDay();
    if (nextOpenDay !== null) {
      return `Türchen ${day} gelöst. Türchen ${nextOpenDay} ist jetzt offen.`;
    }

    const nextDay = getNextUnsolvedDay();
    return `Türchen ${day} gelöst. Alle Türchen bis heute sind geöffnet; Türchen ${nextDay} öffnet am ${nextDay}. Dezember.`;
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
    if (isDateLockEnabled() && day > getPlayableThroughDay()) {
      return `${prefix}Türchen ${day}, verriegelt, ab dem ${day}. Dezember spielbar`;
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
  // Task rendering
  // ---------------------------------------------------------------------------

  function getTypeLabel(type) {
    if (type === "text") {
      return "Texteingabe";
    }
    if (type === "speedclick") {
      return "Geschicklichkeit";
    }
    return "Multiple-Choice";
  }

  function renderMultipleChoice(data) {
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
    elements.taskBody.replaceChildren(fragment);
  }

  function renderTextInput(data) {
    const form = createElement("form", "text-form");
    form.id = "text-form";
    form.noValidate = true;

    const label = createElement("label", "field-label", "Deine Antwort");
    label.setAttribute("for", "text-answer");

    const row = createElement("div", "text-row");
    const input = createElement("input", "text-input");
    input.type = "text";
    input.id = "text-answer";
    input.name = "answer";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.placeholder = data.placeholder || "Deine Antwort";
    input.setAttribute("enterkeyhint", "done");

    const submit = createElement("button", "button button-primary", "Antwort prüfen");
    submit.type = "submit";

    row.append(input, submit);
    form.append(label, row);
    form.appendChild(
      createElement(
        "p",
        "task-note",
        "Groß-/Kleinschreibung und Leerzeichen spielen keine Rolle.",
      ),
    );
    elements.taskBody.replaceChildren(form);
  }

  function shuffleDifferent(items) {
    const original = items.map((item) => item.label).join("|");
    let result = items.slice();
    for (let attempt = 0; attempt < 8; attempt += 1) {
      result = shuffle(items);
      if (result.map((item) => item.label).join("|") !== original) {
        return result;
      }
    }
    return result;
  }

  function renderSequence(data) {
    sequenceProgress = 0;
    clearSequenceHighlight();

    const instruction = createElement(
      "p",
      "task-instruction",
      data.instruction || "Klicke die Symbole in der richtigen Reihenfolge an:",
    );

    const target = createElement("ol", "sequence-target");
    data.sequence.forEach((item, index) => {
      const entry = createElement("li", "sequence-target-item");
      entry.appendChild(createElement("span", "sequence-target-number", String(index + 1)));
      entry.appendChild(createElement("span", "sequence-target-emoji", item.emoji));
      entry.appendChild(createElement("span", "sequence-target-label", item.label));
      target.appendChild(entry);
    });

    const grid = createElement("div", "sequence-grid");
    shuffleDifferent(data.sequence).forEach((item) => {
      const order = data.sequence.indexOf(item);
      const button = createElement("button", "sequence-item");
      button.type = "button";
      button.dataset.order = String(order);
      button.setAttribute("aria-label", item.label);
      button.appendChild(createElement("span", "sequence-emoji", item.emoji));
      button.appendChild(createElement("span", "sequence-label", item.label));
      grid.appendChild(button);
    });

    elements.taskBody.replaceChildren(instruction, target, grid);
  }

  function renderTask(data) {
    if (data.type === "text") {
      renderTextInput(data);
    } else if (data.type === "speedclick") {
      renderSequence(data);
    } else {
      renderMultipleChoice(data);
    }
  }

  function focusFirstTask(data) {
    if (data.type === "text") {
      const input = elements.taskBody.querySelector("#text-answer");
      if (input) {
        input.focus();
      }
      return;
    }
    if (data.type === "speedclick") {
      const item = elements.taskBody.querySelector(".sequence-item");
      if (item) {
        item.focus();
      }
      return;
    }
    const firstOption = elements.taskBody.querySelector(".answer-option");
    if (firstOption) {
      firstOption.focus();
    }
  }

  // ---------------------------------------------------------------------------
  // Answer handling
  // ---------------------------------------------------------------------------

  function normalizeAnswer(value) {
    return value
      .toLocaleLowerCase("de-DE")
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/ß/g, "ss")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^(ein|eine|einen|der|die|das)\s+/, "");
  }

  function registerWrongAttempt(data) {
    wrongAttempts += 1;
    if (wrongAttempts >= 3 && data.hint) {
      elements.answerHint.textContent = `Tipp: ${data.hint}`;
      elements.answerHint.hidden = false;
      return true;
    }
    return false;
  }

  function handleWrongAnswer(element, data, message) {
    if (element) {
      const wrongClass =
        element.classList.contains("sequence-item")
          ? "sequence-item--wrong"
          : "answer-option--wrong";
      element.classList.add(wrongClass);
      window.setTimeout(() => {
        element.classList.remove(wrongClass);
      }, 600);
    }

    const showHint = registerWrongAttempt(data);
    elements.answerFeedback.textContent = message;
    if (showHint && data.type === "speedclick") {
      highlightNextSequenceItem();
    }
  }

  function clearSequenceHighlight() {
    if (sequenceHighlightTimer !== null) {
      window.clearTimeout(sequenceHighlightTimer);
      sequenceHighlightTimer = null;
    }
    elements.taskBody.querySelectorAll(".sequence-item--next").forEach((item) => {
      item.classList.remove("sequence-item--next");
    });
  }

  function highlightNextSequenceItem() {
    clearSequenceHighlight();
    const next = elements.taskBody.querySelector(
      `.sequence-item[data-order="${sequenceProgress}"]`,
    );
    if (!next) {
      return;
    }
    next.classList.add("sequence-item--next");
    sequenceHighlightTimer = window.setTimeout(() => {
      next.classList.remove("sequence-item--next");
      sequenceHighlightTimer = null;
    }, 1800);
  }

  function resetSequenceProgress() {
    sequenceProgress = 0;
    clearSequenceHighlight();
    elements.taskBody.querySelectorAll(".sequence-item").forEach((item) => {
      item.classList.remove("sequence-item--done");
      item.disabled = false;
    });
  }

  function handleSequenceClick(button, data) {
    const clickedOrder = Number(button.dataset.order);

    if (clickedOrder !== sequenceProgress) {
      resetSequenceProgress();
      handleWrongAnswer(button, data, "Falsche Reihenfolge — fang noch einmal an!");
      return;
    }

    button.classList.add("sequence-item--done");
    button.disabled = true;
    sequenceProgress += 1;
    elements.answerFeedback.textContent =
      sequenceProgress < data.sequence.length
        ? `Gut! ${sequenceProgress} von ${data.sequence.length} Symbolen.`
        : "";

    if (sequenceProgress === data.sequence.length) {
      handleCorrect(data);
    }
  }

  function handleTextSubmit(form, data) {
    const input = form.querySelector("#text-answer");
    if (!input) {
      return;
    }

    const value = input.value.trim();
    if (!value) {
      elements.answerFeedback.textContent = "Bitte gib eine Antwort ein.";
      input.focus();
      return;
    }

    const accepted = data.answers.map(normalizeAnswer);
    if (accepted.includes(normalizeAnswer(value))) {
      handleCorrect(data);
      return;
    }

    input.classList.add("text-input--wrong");
    window.setTimeout(() => {
      input.classList.remove("text-input--wrong");
    }, 600);
    handleWrongAnswer(null, data, "Nicht ganz — versuch es nochmal!");
    input.select();
  }

  // ---------------------------------------------------------------------------
  // Dialog
  // ---------------------------------------------------------------------------

  function openDialog() {
    if (!elements.dialog.open) {
      elements.dialog.showModal();
    }
  }

  function openDoor(day) {
    const data = getDoorData(day);
    if (!data) {
      return;
    }

    activeDay = day;
    focusDayAfterClose = day;
    wrongAttempts = 0;

    if (isSolved(day)) {
      if (day === TOTAL) {
        activeDay = null;
        focusDayAfterClose = TOTAL;
        showFinale();
        return;
      }
      showReward(data, true);
      return;
    }

    if (day !== getOpenDay()) {
      return;
    }

    elements.quizView.hidden = false;
    elements.rewardView.hidden = true;
    elements.dialogKicker.textContent = `Türchen ${day} · ${getTypeLabel(data.type)}`;
    elements.dialogTitle.textContent = data.question;
    elements.answerFeedback.textContent = "";
    elements.answerHint.hidden = true;
    elements.answerHint.textContent = "";
    renderTask(data);
    elements.dialog.setAttribute("aria-labelledby", "dialog-title");
    openDialog();

    window.requestAnimationFrame(() => {
      focusFirstTask(data);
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
      : isCalendarComplete()
        ? "Alle Türchen geöffnet!"
        : "Geschafft!";
    elements.rewardText.textContent = data.reward;
    elements.dialog.setAttribute("aria-labelledby", "reward-title");
    openDialog();

    window.requestAnimationFrame(() => {
      elements.rewardTitle.focus();
    });
  }

  function showFinale() {
    if (!elements.finaleDialog.open) {
      elements.finaleDialog.showModal();
    }
    window.requestAnimationFrame(() => {
      elements.finaleTitle.focus();
    });
  }

  function disableTask() {
    elements.taskBody.querySelectorAll("button, input").forEach((element) => {
      element.disabled = true;
    });
  }

  function handleCorrect(data) {
    elements.answerFeedback.textContent = "Richtig!";
    disableTask();

    state.solvedDays.push(data.day);
    state.solvedDays.sort((left, right) => left - right);
    saveProgress();
    renderCalendar();

    if (isCalendarComplete()) {
      focusDayAfterClose = TOTAL;
      elements.dialog.close();
      showFinale();
      announce("Alle 24 Türchen gelöst — Frohe Weihnachten!");
      return;
    }

    const nextOpenDay = getOpenDay();
    focusDayAfterClose = nextOpenDay === null ? data.day : nextOpenDay;
    showReward(data, false);
    announce(getSolveMessage(data.day));
  }

  function resetGame() {
    state = createProgress();
    saveProgress();
    renderCalendar();
    focusDayAfterClose = null;
  }

  function focusOpenDoorOrReset() {
    const openDay = getOpenDay();
    if (openDay !== null) {
      focusDoor(openDay);
    } else {
      elements.resetButton.focus();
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

  elements.taskBody.addEventListener("click", (event) => {
    if (activeDay === null) {
      return;
    }
    const data = getDoorData(activeDay);
    if (!data || isSolved(activeDay)) {
      return;
    }

    const sequenceItem = event.target.closest(".sequence-item");
    if (sequenceItem && data.type === "speedclick" && !sequenceItem.disabled) {
      handleSequenceClick(sequenceItem, data);
      return;
    }

    const option = event.target.closest(".answer-option");
    if (option && data.type === "mc" && !option.disabled) {
      if (Number(option.dataset.index) === data.correctIndex) {
        handleCorrect(data);
      } else {
        handleWrongAnswer(option, data, "Nicht ganz — versuch es nochmal!");
      }
    }
  });

  elements.taskBody.addEventListener("submit", (event) => {
    const form = event.target.closest("#text-form");
    if (!form) {
      return;
    }
    event.preventDefault();

    if (activeDay === null) {
      return;
    }
    const data = getDoorData(activeDay);
    if (!data || data.type !== "text" || isSolved(activeDay)) {
      return;
    }
    handleTextSubmit(form, data);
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
    sequenceProgress = 0;
    clearSequenceHighlight();
    renderCalendar();

    const targetDay = focusDayAfterClose;
    focusDayAfterClose = null;
    if (targetDay !== null) {
      focusDoor(targetDay);
    } else {
      elements.resetButton.focus();
    }
  });

  elements.finaleReplay.addEventListener("click", () => {
    resetGame();
    elements.finaleDialog.close();
    announce(`Neues Spiel gestartet. ${getStatusMessage()}`);
    focusOpenDoorOrReset();
  });

  elements.finaleClose.addEventListener("click", () => {
    elements.finaleDialog.close();
  });

  elements.finaleDialog.addEventListener("close", () => {
    focusDoor(TOTAL);
  });

  elements.resetButton.addEventListener("click", () => {
    const confirmed = window.confirm(
      "Fortschritt wirklich zurücksetzen? Alle geöffneten Türchen werden geleert.",
    );
    if (!confirmed) {
      return;
    }

    resetGame();
    announce(`Fortschritt zurückgesetzt. ${getStatusMessage()}`);
    focusOpenDoorOrReset();
  });

  // ---------------------------------------------------------------------------
  // Init
  // ---------------------------------------------------------------------------

  state = loadProgress();
  saveProgress();
  renderCalendar();
  announce(getStatusMessage());
})();
