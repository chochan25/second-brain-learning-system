(() => {
  "use strict";

  const STORAGE_KEY = "second-brain-case-study-v1";
  const ACTIVITY_IDS = [
    "artifact-choice",
    "golden-set",
    "failure-diagnosis",
    "frontier-response",
    "reflection",
    "final-quiz",
  ];

  const defaultState = {
    completed: [],
    answers: {},
    reflection: "",
    confidence: 3,
    quizScore: null,
  };

  const loadState = () => {
    try {
      return { ...defaultState, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
    } catch {
      return { ...defaultState };
    }
  };

  let state = loadState();

  const saveState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // The lesson remains usable when storage is unavailable.
    }
  };

  const markComplete = (id) => {
    if (!state.completed.includes(id)) {
      state.completed.push(id);
      saveState();
      updateProgress();
    }
  };

  const updateProgress = () => {
    const completedCount = ACTIVITY_IDS.filter((id) => state.completed.includes(id)).length;
    const percent = Math.round((completedCount / ACTIVITY_IDS.length) * 100);
    document.querySelector("#progressBar").style.width = `${percent}%`;
    document.querySelector("#progressText").textContent = `${percent}%`;

    const hint = document.querySelector("#progressHint");
    if (completedCount === 0) hint.textContent = "Complete the first decision to begin.";
    else if (completedCount < ACTIVITY_IDS.length) hint.textContent = `${ACTIVITY_IDS.length - completedCount} activities remaining.`;
    else hint.textContent = "Case complete. Your reflection is saved here.";
  };

  const setFeedback = (activity, isCorrect) => {
    activity.querySelector(".correct-feedback").hidden = !isCorrect;
    activity.querySelector(".incorrect-feedback").hidden = isCorrect;
    const status = activity.querySelector(".activity-feedback");
    if (status) status.textContent = isCorrect ? "Decision checked" : "Try again or continue reading";
  };

  document.querySelectorAll("[data-activity]:not([data-multi]) .option-button").forEach((button) => {
    button.addEventListener("click", () => {
      const activity = button.closest("[data-activity]");
      const activityId = activity.dataset.activity;

      activity.querySelectorAll(".option-button").forEach((option) => {
        option.classList.remove("is-selected", "is-correct", "is-incorrect");
        option.setAttribute("aria-pressed", "false");
      });

      button.classList.add("is-selected");
      button.setAttribute("aria-pressed", "true");
      state.answers[activityId] = button.dataset.value;
      saveState();
      activity.querySelector(".check-answer").disabled = false;
      activity.querySelectorAll(".feedback-panel").forEach((panel) => (panel.hidden = true));
    });
  });

  document.querySelectorAll(".check-answer").forEach((button) => {
    button.addEventListener("click", () => {
      const activity = button.closest("[data-activity]");
      const selected = activity.querySelector(".option-button.is-selected");
      if (!selected) return;

      const isCorrect = selected.dataset.correct === "true";
      selected.classList.add(isCorrect ? "is-correct" : "is-incorrect");
      setFeedback(activity, isCorrect);
      if (isCorrect) markComplete(activity.dataset.activity);
    });
  });

  const multiActivity = document.querySelector('[data-activity="golden-set"]');
  const multiInputs = [...multiActivity.querySelectorAll('input[type="checkbox"]')];

  multiInputs.forEach((input) => {
    input.addEventListener("change", () => {
      state.answers["golden-set"] = multiInputs.filter((item) => item.checked).map((item) => item.value);
      saveState();
      multiActivity.querySelectorAll(".feedback-panel").forEach((panel) => (panel.hidden = true));
      multiActivity.querySelector(".activity-feedback").textContent = `${multiInputs.filter((item) => item.checked).length} of 3 selected`;
    });
  });

  multiActivity.querySelector(".check-multi").addEventListener("click", () => {
    const selected = multiInputs.filter((item) => item.checked);
    const isCorrect = selected.length === 3 && selected.every((item) => item.dataset.correct === "true");
    setFeedback(multiActivity, isCorrect);
    if (isCorrect) markComplete("golden-set");
  });

  document.querySelectorAll("[data-reveal]").forEach((button) => {
    button.addEventListener("click", () => {
      const content = document.querySelector(`#${button.dataset.reveal}`);
      const willOpen = content.hidden;
      content.hidden = !willOpen;
      button.setAttribute("aria-expanded", String(willOpen));
      button.textContent = willOpen ? "Hide answer" : "Reveal a strong answer";
    });
  });

  const reflectionInput = document.querySelector("#reflectionInput");
  const reflectionCount = document.querySelector("#reflectionCount");
  const reflectionStatus = document.querySelector("#reflectionStatus");
  let reflectionTimer;

  const updateReflection = () => {
    const length = reflectionInput.value.trim().length;
    reflectionCount.textContent = `${length} character${length === 1 ? "" : "s"}`;
    reflectionStatus.textContent = length >= 40 ? "Saved · reflection complete" : "Write at least 40 characters";
    if (length >= 40) markComplete("reflection");
  };

  reflectionInput.addEventListener("input", () => {
    clearTimeout(reflectionTimer);
    reflectionStatus.textContent = "Saving…";
    reflectionCount.textContent = `${reflectionInput.value.trim().length} characters`;
    reflectionTimer = window.setTimeout(() => {
      state.reflection = reflectionInput.value;
      saveState();
      updateReflection();
    }, 350);
  });

  const confidenceRange = document.querySelector("#confidenceRange");
  const confidenceValue = document.querySelector("#confidenceValue");

  confidenceRange.addEventListener("input", () => {
    state.confidence = Number(confidenceRange.value);
    confidenceValue.textContent = `${state.confidence} / 5`;
    saveState();
  });

  const finalQuiz = document.querySelector("#finalQuiz");
  const completionCard = document.querySelector("#completionCard");
  const quizQuestions = [...finalQuiz.querySelectorAll(".quiz-question")];

  const renderQuizResults = () => {
    let score = 0;

    quizQuestions.forEach((question) => {
      const selected = question.querySelector("input:checked");
      if (!selected) return;
      const correct = selected.value === question.dataset.correct;
      question.classList.toggle("is-correct", correct);
      question.classList.toggle("is-incorrect", !correct);
      question.querySelector(".question-feedback").textContent = correct
        ? "Correct — this choice follows the operating principle from the case."
        : "Revisit the section above and look for the choice that creates evidence or preserves accountable judgment.";
      if (correct) score += 1;
    });

    return score;
  };

  const scoreQuiz = () => {
    const unanswered = quizQuestions.filter((question) => !question.querySelector("input:checked"));
    const incomplete = document.querySelector("#quizIncomplete");

    if (unanswered.length) {
      incomplete.textContent = `Answer ${unanswered.length} remaining question${unanswered.length === 1 ? "" : "s"}.`;
      unanswered[0].scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    incomplete.textContent = "";
    state.answers.quiz = {};

    quizQuestions.forEach((question) => {
      const selected = question.querySelector("input:checked");
      state.answers.quiz[question.dataset.question] = selected.value;
    });

    const score = renderQuizResults();
    state.quizScore = score;
    markComplete("final-quiz");
    saveState();
    showCompletion(score);
  };

  const showCompletion = (score, shouldScroll = true) => {
    document.querySelector("#scoreNumber").textContent = score;
    const title = document.querySelector("#completionTitle");
    const message = document.querySelector("#completionMessage");

    if (score === 4) {
      title.textContent = "Strong transfer.";
      message.textContent = "You identified the evidence, diagnostic, exploration, and judgment principles across new situations.";
    } else if (score >= 2) {
      title.textContent = "The model is forming.";
      message.textContent = "Review the marked questions, then explain why the stronger answer creates better evidence or accountability.";
    } else {
      title.textContent = "One more deliberate pass.";
      message.textContent = "Return to the core artifact and transcript sections. Focus on what each practice makes observable.";
    }

    completionCard.hidden = false;
    if (shouldScroll) completionCard.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  finalQuiz.addEventListener("submit", (event) => {
    event.preventDefault();
    scoreQuiz();
  });

  document.querySelector("#reviewAnswers").addEventListener("click", () => {
    finalQuiz.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.querySelector("#retryQuiz").addEventListener("click", () => {
    finalQuiz.reset();
    quizQuestions.forEach((question) => {
      question.classList.remove("is-correct", "is-incorrect");
      question.querySelector(".question-feedback").textContent = "";
    });
    completionCard.hidden = true;
    state.answers.quiz = {};
    state.quizScore = null;
    state.completed = state.completed.filter((id) => id !== "final-quiz");
    saveState();
    updateProgress();
    finalQuiz.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.querySelector("#resetProgress").addEventListener("click", () => {
    if (!window.confirm("Reset all answers, reflection, and completion progress for this lesson?")) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Reset still works for this session when storage is blocked.
    }
    window.location.reload();
  });

  const restoreState = () => {
    document.querySelectorAll("[data-activity]:not([data-multi])").forEach((activity) => {
      const savedValue = state.answers[activity.dataset.activity];
      if (!savedValue) return;
      const savedButton = activity.querySelector(`[data-value="${savedValue}"]`);
      if (!savedButton) return;
      savedButton.classList.add("is-selected");
      savedButton.setAttribute("aria-pressed", "true");
      const checkButton = activity.querySelector(".check-answer");
      if (checkButton) checkButton.disabled = false;
    });

    const savedMulti = state.answers["golden-set"] || [];
    multiInputs.forEach((input) => (input.checked = savedMulti.includes(input.value)));

    reflectionInput.value = state.reflection || "";
    updateReflection();

    confidenceRange.value = String(state.confidence || 3);
    confidenceValue.textContent = `${confidenceRange.value} / 5`;

    const savedQuiz = state.answers.quiz || {};
    Object.entries(savedQuiz).forEach(([name, value]) => {
      const input = finalQuiz.querySelector(`input[name="${name}"][value="${value}"]`);
      if (input) input.checked = true;
    });

    if (state.quizScore !== null) {
      renderQuizResults();
      showCompletion(state.quizScore, false);
    }
    updateProgress();
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll("[data-section-link]").forEach((link) => {
          link.classList.toggle("is-active", link.dataset.sectionLink === entry.target.id);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
  );

  document.querySelectorAll("[data-observe-section]").forEach((section) => observer.observe(section));
  restoreState();
})();
