(function () {
  "use strict";

  const TOTAL = STAGES.length;
  const STORAGE_KEY = CONFIG.STORAGE_KEY;

  const STAGE_LABELS = {
    locked: { status: "Verriegelt", mark: "🔒", aria: "verriegelt" },
    ready: { status: "Bereit zum Zünden", mark: "✨", aria: "bereit zum Zünden" },
  };

  const elements = {
    stageList: document.getElementById("battery-stages"),
    progressCount: document.getElementById("progress-count"),
    progressBar: document.querySelector(".progress-bar"),
    progressFill: document.getElementById("progress-fill"),
    statusMessage: document.getElementById("status-message"),
    resetButton: document.getElementById("reset-button"),
    dialog: document.getElementById("stage-dialog"),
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
    finaleDialog: document.getElementById("finale-dialog"),
    finaleTitle: document.getElementById("finale-title"),
    finaleReplay: document.getElementById("finale-replay"),
    finaleClose: document.getElementById("finale-close"),
    finaleDismiss: document.getElementById("finale-dismiss"),
  };

  let state = null;
  let activeStage = null;
  let wrongAttempts = 0;

  // ---------------------------------------------------------------------------
  // Persistence
  // ---------------------------------------------------------------------------

  function createProgress() {
    return {
      version: 1,
      ignitedStages: [],
    };
  }

  function normalizeProgress(raw) {
    if (!raw || raw.version !== 1) {
      return null;
    }

    const ignitedSet = new Set(
      Array.isArray(raw.ignitedStages)
        ? raw.ignitedStages.filter(
            (stage) => Number.isInteger(stage) && stage >= 1 && stage <= TOTAL,
          )
        : [],
    );

    // Ignition is sequential: keep only the contiguous prefix 1..n.
    const ignitedStages = [];
    for (let stage = 1; stage <= TOTAL; stage += 1) {
      if (!ignitedSet.has(stage)) {
        break;
      }
      ignitedStages.push(stage);
    }

    return { version: 1, ignitedStages };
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

  function getStageData(stage) {
    return STAGES.find((entry) => entry.stage === stage) || null;
  }

  function isIgnited(stage) {
    return state.ignitedStages.includes(stage);
  }

  function getNextStage() {
    for (let stage = 1; stage <= TOTAL; stage += 1) {
      if (!isIgnited(stage)) {
        return stage;
      }
    }
    return null;
  }

  function isComplete() {
    return state.ignitedStages.length === TOTAL;
  }

  function getStageState(stage) {
    if (isIgnited(stage)) {
      return "ignited";
    }
    return stage === getNextStage() ? "ready" : "locked";
  }

  function getStatusMessage() {
    if (isComplete()) {
      return `Alle ${TOTAL} Stufen sind gezündet.`;
    }
    return `Stufe ${getNextStage()} ist bereit.`;
  }

  // ---------------------------------------------------------------------------
  // Battery rendering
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

  function getStageLabel(stage, stageState, data) {
    const prefix = stage === TOTAL ? "Finale, " : "";
    if (stageState === "ignited") {
      return `${prefix}Stufe ${stage}, gezündet: ${data.rewardShort}`;
    }
    return `${prefix}Stufe ${stage}, ${STAGE_LABELS[stageState].aria}`;
  }

  function renderStage(stage, data) {
    const stageState = getStageState(stage);
    const stageElement = createElement("button", `stage stage--${stageState}`);
    stageElement.type = "button";
    stageElement.dataset.stage = String(stage);
    stageElement.setAttribute("aria-label", getStageLabel(stage, stageState, data));

    if (stage === TOTAL) {
      stageElement.classList.add("stage--finale");
    }
    if (stageState === "locked") {
      stageElement.disabled = true;
    }

    stageElement.appendChild(
      createElement("span", "stage-index", String(stage).padStart(2, "0")),
    );

    const main = createElement("span", "stage-main");
    const nameRow = createElement("span", "stage-name-row");
    nameRow.appendChild(createElement("span", "stage-name", `Lunte ${stage}`));
    if (stage === TOTAL) {
      nameRow.appendChild(createElement("span", "stage-finale-badge", "Finale"));
    }
    main.appendChild(nameRow);

    if (stageState === "ignited") {
      main.appendChild(
        createElement("span", "stage-status stage-status--ignited", `${data.rewardEmoji} ${data.rewardShort}`),
      );
    } else {
      main.appendChild(
        createElement(
          "span",
          `stage-status stage-status--${stageState}`,
          STAGE_LABELS[stageState].status,
        ),
      );
    }
    stageElement.appendChild(main);

    const mark = createElement(
      "span",
      "stage-mark",
      stageState === "ignited" ? "✓" : STAGE_LABELS[stageState].mark,
    );
    mark.setAttribute("aria-hidden", "true");
    stageElement.appendChild(mark);

    return stageElement;
  }

  // Stages are rendered in game order 1..n; CSS column-reverse places stage 12
  // at the top and stage 1 at the bottom of the battery.
  function renderBattery() {
    const fragment = document.createDocumentFragment();
    for (let stage = 1; stage <= TOTAL; stage += 1) {
      fragment.appendChild(renderStage(stage, getStageData(stage)));
    }
    elements.stageList.replaceChildren(fragment);
    updateProgress();
  }

  function updateProgress() {
    const ignitedCount = state.ignitedStages.length;
    elements.progressCount.textContent = `${ignitedCount} von ${TOTAL} Stufen gezündet`;
    elements.progressFill.style.width = `${(ignitedCount / TOTAL) * 100}%`;
    elements.progressBar.setAttribute("aria-valuemax", String(TOTAL));
    elements.progressBar.setAttribute("aria-valuenow", String(ignitedCount));
  }

  function announce(message) {
    elements.statusMessage.textContent = message;
  }

  function focusStage(stage) {
    const stageElement = elements.stageList.querySelector(`.stage[data-stage="${stage}"]`);
    if (stageElement) {
      stageElement.focus();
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

  function showDialogView(view, labelledBy, focusTarget) {
    elements.quizView.hidden = view !== "quiz";
    elements.rewardView.hidden = view !== "reward";
    elements.dialog.setAttribute("aria-labelledby", labelledBy);
    openDialog();
    window.requestAnimationFrame(() => {
      if (elements.dialog.open && focusTarget) {
        focusTarget.focus();
      }
    });
  }

  function renderOptions(data) {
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

  function openStage(stage) {
    const data = getStageData(stage);
    if (!data || (!isIgnited(stage) && stage !== getNextStage())) {
      return;
    }

    if (isIgnited(stage)) {
      activeStage = null;
      if (stage === TOTAL) {
        showFinale();
      } else {
        showReward(data, true);
      }
      return;
    }

    activeStage = stage;
    wrongAttempts = 0;
    elements.dialogKicker.textContent = `Stufe ${stage} · Multiple-Choice`;
    elements.dialogTitle.textContent = data.question;
    elements.answerFeedback.textContent = "";
    elements.answerHint.hidden = true;
    elements.answerHint.textContent = "";
    renderOptions(data);
    showDialogView(
      "quiz",
      "dialog-title",
      elements.answerOptions.querySelector(".answer-option"),
    );
  }

  function showReward(data, replay) {
    elements.rewardKicker.textContent = replay
      ? `Stufe ${data.stage} · Belohnung`
      : `Stufe ${data.stage} gezündet`;
    elements.rewardTitle.textContent = replay ? data.rewardShort : "Gezündet!";
    elements.rewardText.textContent = data.reward;
    showDialogView("reward", "reward-title", elements.rewardTitle);
  }

  function showFinale() {
    if (!elements.finaleDialog.open) {
      elements.finaleDialog.showModal();
    }
    window.requestAnimationFrame(() => {
      if (elements.finaleDialog.open) {
        elements.finaleTitle.focus();
      }
    });
  }

  function handleCorrect(data) {
    state.ignitedStages.push(data.stage);
    saveProgress();
    renderBattery();

    if (isComplete()) {
      elements.dialog.close();
      showFinale();
      announce(`Alle ${TOTAL} Stufen gezündet — das Finale beginnt!`);
      return;
    }

    const nextStage = getNextStage();
    showReward(data, false);
    announce(`Stufe ${data.stage} gezündet. Stufe ${nextStage} ist jetzt bereit.`);
  }

  function handleWrong(button, data) {
    wrongAttempts += 1;
    button.classList.add("answer-option--wrong");
    window.setTimeout(() => {
      button.classList.remove("answer-option--wrong");
    }, 600);

    elements.answerFeedback.textContent = "Blindgänger — versuch es nochmal!";

    if (wrongAttempts >= 3 && data.hint) {
      elements.answerHint.textContent = `Tipp: ${data.hint}`;
      elements.answerHint.hidden = false;
    }
  }

  function resetGame() {
    state = createProgress();
    saveProgress();
    renderBattery();
  }

  function focusStageOrReset(stage) {
    if (stage !== null) {
      focusStage(stage);
    } else {
      elements.resetButton.focus();
    }
  }

  function focusNextStageOrComplete() {
    const nextStage = getNextStage();
    focusStageOrReset(nextStage === null ? TOTAL : nextStage);
  }

  // ---------------------------------------------------------------------------
  // Events
  // ---------------------------------------------------------------------------

  elements.stageList.addEventListener("click", (event) => {
    const stageElement = event.target.closest(".stage");
    if (!stageElement || stageElement.disabled) {
      return;
    }
    openStage(Number(stageElement.dataset.stage));
  });

  elements.answerOptions.addEventListener("click", (event) => {
    const option = event.target.closest(".answer-option");
    if (!option || activeStage === null || option.disabled) {
      return;
    }

    const data = getStageData(activeStage);
    if (!data || isIgnited(activeStage)) {
      return;
    }

    if (Number(option.dataset.index) === data.correctIndex) {
      handleCorrect(data);
    } else {
      handleWrong(option, data);
    }
  });

  [elements.dialogClose, elements.rewardContinue].forEach((button) => {
    button.addEventListener("click", () => elements.dialog.close());
  });

  elements.dialog.addEventListener("close", () => {
    activeStage = null;
    wrongAttempts = 0;
    focusNextStageOrComplete();
  });

  elements.finaleReplay.addEventListener("click", () => {
    resetGame();
    elements.finaleDialog.close();
    announce("Neues Spiel gestartet. Stufe 1 ist bereit.");
  });

  [elements.finaleClose, elements.finaleDismiss].forEach((button) => {
    button.addEventListener("click", () => elements.finaleDialog.close());
  });

  elements.finaleDialog.addEventListener("close", focusNextStageOrComplete);

  elements.resetButton.addEventListener("click", () => {
    const confirmed = window.confirm(
      "Fortschritt wirklich zurücksetzen? Alle gezündeten Stufen werden geleert.",
    );
    if (!confirmed) {
      return;
    }

    resetGame();
    announce(`Fortschritt zurückgesetzt. ${getStatusMessage()}`);
    focusStageOrReset(getNextStage());
  });

  // ---------------------------------------------------------------------------
  // Init
  // ---------------------------------------------------------------------------

  state = loadProgress();
  saveProgress();
  renderBattery();
  announce(getStatusMessage());
})();
