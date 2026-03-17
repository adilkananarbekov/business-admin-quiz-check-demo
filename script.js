const concepts = [
  {
    term: "CRM",
    definition: "Software platform used to manage customer interactions, sales activities, and relationship history.",
    useCase: "tracking leads, customer communication, and sales pipeline stages",
    keyword: "customer relationship",
    fact: "It stores communication history and customer records in one place.",
    scenario: "A sales team wants to track every lead from first contact to closed deal."
  },
  {
    term: "ERP",
    definition: "Integrated system that manages core departments like finance, HR, inventory, and operations in one platform.",
    useCase: "centralizing company-wide business processes in a unified system",
    keyword: "single source of truth",
    fact: "It connects multiple departments through shared real-time data.",
    scenario: "A company wants finance, HR, and stock operations to run on one connected system."
  },
  {
    term: "KPI",
    definition: "A measurable value used to evaluate how effectively an organization is achieving objectives.",
    useCase: "monitoring performance with measurable business indicators",
    keyword: "performance indicator",
    fact: "Managers use it to track target achievement over time.",
    scenario: "A manager wants to measure monthly sales success and retention rates."
  },
  {
    term: "API",
    definition: "A defined interface that allows different software systems to exchange data and functions.",
    useCase: "connecting different applications to communicate automatically",
    keyword: "system communication",
    fact: "It enables software-to-software integration.",
    scenario: "An organization needs its CRM to send data into an analytics dashboard automatically."
  },
  {
    term: "Dashboard",
    definition: "A visual interface that displays key metrics and business performance in one view.",
    useCase: "viewing KPIs and trends quickly for decision-making",
    keyword: "visual metrics",
    fact: "It helps leaders monitor business status at a glance.",
    scenario: "A director wants one screen showing sales, costs, and productivity in real time."
  },
  {
    term: "Data Integration",
    definition: "The process of combining and synchronizing data from multiple systems into one usable flow.",
    useCase: "merging ERP, CRM, and accounting data for reporting",
    keyword: "data unification",
    fact: "It reduces data silos between departments.",
    scenario: "A company struggles because each department keeps data in isolated tools."
  },
  {
    term: "Digital Transformation",
    definition: "Adoption of digital technologies to redesign how a business operates and delivers value.",
    useCase: "moving manual processes to digital systems",
    keyword: "business modernization",
    fact: "It changes workflows, tools, and decision methods across the organization.",
    scenario: "A company replaces paper approvals with software-based workflows and dashboards."
  },
  {
    term: "Accounting Software",
    definition: "System used to record transactions, track income and expenses, and generate financial reports.",
    useCase: "managing invoices, payments, and financial statements",
    keyword: "money as data",
    fact: "It supports financial control with structured records.",
    scenario: "A finance team needs accurate automated statements for monthly reporting."
  },
  {
    term: "HRM System",
    definition: "Software that manages employee records, payroll, attendance, and HR workflows.",
    useCase: "handling workforce data and HR operations",
    keyword: "employee management",
    fact: "It stores job roles, attendance, and payroll details.",
    scenario: "An HR department wants one system for leave, salaries, and employee profiles."
  },
  {
    term: "Sales Pipeline",
    definition: "Structured view of sales stages from initial lead to final conversion.",
    useCase: "tracking deal progress from prospect to close",
    keyword: "funnel stages",
    fact: "It helps forecast revenue based on stage movement.",
    scenario: "A sales manager needs to see which deals are stuck before closing."
  },
  {
    term: "Inventory Management",
    definition: "Process and tools for tracking stock levels, movement, and replenishment.",
    useCase: "controlling goods availability to avoid shortages or overstock",
    keyword: "stock control",
    fact: "It supports operational planning with accurate quantity data.",
    scenario: "A warehouse team needs alerts when critical items run low."
  },
  {
    term: "Payroll",
    definition: "Business process of calculating and paying employee salaries and deductions.",
    useCase: "distributing salaries accurately and on time",
    keyword: "salary processing",
    fact: "It often integrates with HR and accounting functions.",
    scenario: "A company needs monthly wage calculations with tax deductions."
  },
  {
    term: "Analytics Tools",
    definition: "Platforms that transform raw business data into insights, charts, and trend reports.",
    useCase: "analyzing operational and financial data for better decisions",
    keyword: "business insights",
    fact: "They support data-driven decision making over intuition.",
    scenario: "Management wants trend analysis by combining customer, finance, and operations data."
  },
  {
    term: "ROI",
    definition: "Return on Investment; metric that compares profit gained to the cost of an investment.",
    useCase: "evaluating whether a software investment creates value",
    keyword: "investment return",
    fact: "It is used to justify business spending decisions.",
    scenario: "A company wants to know if buying a new ERP saved more money than it cost."
  },
  {
    term: "SSOT",
    definition: "Single Source of Truth; one trusted, centralized data source used across departments.",
    useCase: "ensuring everyone works with the same accurate data",
    keyword: "trusted central data",
    fact: "It prevents conflicting versions of information.",
    scenario: "Different departments report different revenue numbers and need one consistent source."
  },
  {
    term: "Workflow Automation",
    definition: "Use of software to execute repeating tasks and approval chains automatically.",
    useCase: "automating repetitive business steps and approvals",
    keyword: "automated process",
    fact: "It reduces manual errors and delays.",
    scenario: "Purchase requests should auto-route for approval without emailing documents manually."
  },
  {
    term: "Cloud-Based Software",
    definition: "Applications hosted online and accessed via internet instead of local servers.",
    useCase: "enabling remote access and lower local infrastructure load",
    keyword: "online hosted apps",
    fact: "Users access it through web services from anywhere.",
    scenario: "A distributed team in multiple cities needs the same system without local installation."
  },
  {
    term: "On-Premise Software",
    definition: "Applications installed and operated on a company's own local infrastructure.",
    useCase: "running software internally for strict environment control",
    keyword: "local infrastructure",
    fact: "It requires in-house server management and maintenance.",
    scenario: "A company policy requires all sensitive systems to stay on internal servers."
  },
  {
    term: "Scalability",
    definition: "Ability of a system to handle growth in users, transactions, or data volume effectively.",
    useCase: "supporting business growth without performance collapse",
    keyword: "growth readiness",
    fact: "It is critical when organizations expand operations.",
    scenario: "A startup expects 10x user growth and needs systems that keep performance stable."
  },
  {
    term: "Compliance",
    definition: "Conforming to legal, regulatory, and policy requirements in business operations.",
    useCase: "meeting legal and industry standards through proper controls",
    keyword: "regulatory adherence",
    fact: "Software helps track and document required standards.",
    scenario: "A business must prove every payroll and tax process follows legal rules."
  }
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createOptions(correctTerm) {
  const pool = concepts
    .map((item) => item.term)
    .filter((term) => term !== correctTerm);
  const distractors = shuffle(pool).slice(0, 3);
  const options = shuffle([correctTerm, ...distractors]);
  return {
    options,
    answerIndex: options.indexOf(correctTerm)
  };
}

function generateQuestions() {
  const generated = [];

  concepts.forEach((item) => {
    const q1 = createOptions(item.term);
    generated.push({
      question: `Which term best matches this definition: "${item.definition}"`,
      options: q1.options,
      answerIndex: q1.answerIndex,
      explanation: item.definition
    });

    const q2 = createOptions(item.term);
    generated.push({
      question: `Which term is mainly used for: "${item.useCase}"?`,
      options: q2.options,
      answerIndex: q2.answerIndex,
      explanation: item.definition
    });

    const q3 = createOptions(item.term);
    generated.push({
      question: `In revision notes, the keyword "${item.keyword}" refers to which term?`,
      options: q3.options,
      answerIndex: q3.answerIndex,
      explanation: item.definition
    });

    const q4 = createOptions(item.term);
    generated.push({
      question: `Which term matches this statement: "${item.fact}"`,
      options: q4.options,
      answerIndex: q4.answerIndex,
      explanation: item.definition
    });

    const q5 = createOptions(item.term);
    generated.push({
      question: `Scenario: ${item.scenario} What is the best matching term?`,
      options: q5.options,
      answerIndex: q5.answerIndex,
      explanation: item.definition
    });
  });

  return generated;
}

let questions = shuffle(generateQuestions()).map((q, idx) => ({ ...q, id: idx + 1 }));

function createState() {
  return {
    currentIndex: 0,
    streak: 0,
    bestStreak: 0,
    questionStates: questions.map(() => ({
      selectedIndex: null,
      answered: false,
      isCorrect: false,
      flagged: false
    }))
  };
}

let state = createState();

const quizCard = document.getElementById("quiz-card");
const resultCard = document.getElementById("result-card");
const progressEl = document.getElementById("progress");
const scoreEl = document.getElementById("score");
const streakEl = document.getElementById("streak");
const progressBarEl = document.getElementById("progress-bar");
const questionPanelEl = document.getElementById("question-panel");
const questionTextEl = document.getElementById("question-text");
const optionsFormEl = document.getElementById("options-form");
const feedbackEl = document.getElementById("feedback");
const submitBtn = document.getElementById("submit-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const flagBtn = document.getElementById("flag-btn");
const finishBtn = document.getElementById("finish-btn");
const questionNavEl = document.getElementById("question-nav");
const flaggedListEl = document.getElementById("flagged-list");
const finalScoreEl = document.getElementById("final-score");
const finalDetailsEl = document.getElementById("final-details");
const reviewListEl = document.getElementById("review-list");
const restartBtn = document.getElementById("restart-btn");

function getQuestionState(index = state.currentIndex) {
  return state.questionStates[index];
}

function getScore() {
  return state.questionStates.filter((item) => item.answered && item.isCorrect).length;
}

function getAnsweredCount() {
  return state.questionStates.filter((item) => item.answered).length;
}

function getUnansweredCount() {
  return questions.length - getAnsweredCount();
}

function updateStatus() {
  progressEl.textContent = `Question ${state.currentIndex + 1} / ${questions.length}`;
  scoreEl.textContent = `Score: ${getScore()}`;
  streakEl.textContent = `Streak: ${state.streak}`;
  progressBarEl.style.width = `${((state.currentIndex + 1) / questions.length) * 100}%`;
}

function renderNavigator() {
  questionNavEl.innerHTML = "";
  state.questionStates.forEach((qState, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "qnav-btn";
    btn.textContent = String(index + 1);
    if (index === state.currentIndex) {
      btn.classList.add("current");
    }
    if (qState.answered) {
      btn.classList.add(qState.isCorrect ? "answered-correct" : "answered-wrong");
    }
    if (qState.flagged) {
      btn.classList.add("flagged");
    }
    btn.addEventListener("click", () => {
      state.currentIndex = index;
      renderQuestion();
    });
    questionNavEl.appendChild(btn);
  });
}

function renderFlaggedList() {
  const flagged = state.questionStates
    .map((item, idx) => ({ ...item, idx }))
    .filter((item) => item.flagged);

  flaggedListEl.innerHTML = "";
  if (!flagged.length) {
    flaggedListEl.textContent = "None";
    return;
  }

  flagged.forEach((item) => {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "flag-pill";
    pill.textContent = `Q${item.idx + 1}`;
    pill.addEventListener("click", () => {
      state.currentIndex = item.idx;
      renderQuestion();
    });
    flaggedListEl.appendChild(pill);
  });
}

function updateActionButtons() {
  const qState = getQuestionState();
  prevBtn.disabled = state.currentIndex === 0;
  nextBtn.disabled = state.currentIndex === questions.length - 1;
  submitBtn.classList.toggle("hidden", qState.answered);
  flagBtn.textContent = qState.flagged ? "Unflag" : "Flag";
}

function renderQuestion() {
  const currentQuestion = questions[state.currentIndex];
  const qState = getQuestionState();

  updateStatus();
  questionTextEl.textContent = currentQuestion.question;
  optionsFormEl.innerHTML = "";

  currentQuestion.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "option";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = String(index);
    input.checked = qState.selectedIndex === index;
    input.disabled = qState.answered;

    const text = document.createElement("span");
    text.textContent = option;

    label.appendChild(input);
    label.appendChild(text);
    optionsFormEl.appendChild(label);
  });

  optionsFormEl.querySelectorAll(".option").forEach((optionEl, index) => {
    optionEl.classList.remove("selected", "correct-option", "wrong-option");
    if (qState.selectedIndex === index) {
      optionEl.classList.add("selected");
    }
    if (qState.answered && index === currentQuestion.answerIndex) {
      optionEl.classList.add("correct-option");
    }
    if (qState.answered && qState.selectedIndex !== null && index === qState.selectedIndex && !qState.isCorrect) {
      optionEl.classList.add("wrong-option");
    }
  });

  if (qState.answered) {
    feedbackEl.className = `feedback ${qState.isCorrect ? "correct" : "wrong"}`;
    feedbackEl.innerHTML = `
      <strong>${qState.isCorrect ? "Correct!" : "Not correct."}</strong><br>
      Correct answer: <strong>${currentQuestion.options[currentQuestion.answerIndex]}</strong><br>
      Why: ${currentQuestion.explanation}
    `;
  } else {
    feedbackEl.className = "feedback hidden";
    feedbackEl.innerHTML = "";
  }

  questionPanelEl.style.animation = "none";
  void questionPanelEl.offsetWidth;
  questionPanelEl.style.animation = "";

  renderNavigator();
  renderFlaggedList();
  updateActionButtons();
}

function markSelectedOption() {
  const selected = optionsFormEl.querySelector('input[name="answer"]:checked');
  const qState = getQuestionState();
  qState.selectedIndex = selected ? Number(selected.value) : null;

  optionsFormEl.querySelectorAll(".option").forEach((label) => {
    label.classList.remove("selected");
  });
  if (selected) {
    selected.closest(".option").classList.add("selected");
  }
}

function finalizeAnswer(selectedIndex) {
  const qState = getQuestionState();
  if (qState.answered) {
    return false;
  }

  if (selectedIndex === null) {
    window.alert("Please choose an option before submitting.");
    return false;
  }

  const currentQuestion = questions[state.currentIndex];
  qState.selectedIndex = selectedIndex;
  qState.answered = true;
  qState.isCorrect = selectedIndex === currentQuestion.answerIndex;

  if (qState.isCorrect) {
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
  } else {
    state.streak = 0;
  }

  renderQuestion();
  return true;
}

function submitAnswer() {
  const selected = optionsFormEl.querySelector('input[name="answer"]:checked');
  const selectedIndex = selected ? Number(selected.value) : null;
  finalizeAnswer(selectedIndex);
}

function nextQuestion() {
  if (state.currentIndex >= questions.length - 1) {
    return;
  }
  state.currentIndex += 1;
  renderQuestion();
}

function prevQuestion() {
  if (state.currentIndex <= 0) {
    return;
  }
  state.currentIndex -= 1;
  renderQuestion();
}

function toggleFlag() {
  const qState = getQuestionState();
  qState.flagged = !qState.flagged;
  renderNavigator();
  renderFlaggedList();
  flagBtn.textContent = qState.flagged ? "Unflag" : "Flag";
}

function finishQuiz() {
  const unanswered = getUnansweredCount();
  if (unanswered > 0) {
    const firstUnanswered = state.questionStates.findIndex((item) => !item.answered);
    state.currentIndex = firstUnanswered === -1 ? state.currentIndex : firstUnanswered;
    renderQuestion();
    window.alert(`You still have ${unanswered} unanswered question(s). Please answer them before finishing.`);
    return;
  }
  showResults();
}

function showResults() {
  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");

  const score = getScore();
  const accuracy = Math.round((score / questions.length) * 100);
  const flaggedCount = state.questionStates.filter((item) => item.flagged).length;
  finalScoreEl.textContent = `Final score: ${score} / ${questions.length} (${accuracy}%)`;
  finalDetailsEl.textContent = `Best streak: ${state.bestStreak} | Flagged: ${flaggedCount}`;
  reviewListEl.innerHTML = "";

  questions.forEach((question, index) => {
    const item = state.questionStates[index];
    const block = document.createElement("article");
    block.className = `review-item ${item.isCorrect ? "correct" : "wrong"}`;
    block.innerHTML = `
      <strong>Q${index + 1}: ${item.isCorrect ? "Correct" : "Wrong"} ${item.flagged ? "(Flagged)" : ""}</strong>
      <div>${question.question}</div>
      <div>Your answer: ${question.options[item.selectedIndex]}</div>
      <div>Right answer: ${question.options[question.answerIndex]}</div>
    `;
    reviewListEl.appendChild(block);
  });

  if (accuracy >= 70) {
    launchConfetti();
  }
}

function launchConfetti() {
  const colors = ["#16a34a", "#22c55e", "#f59e0b", "#2563eb", "#ef4444"];
  const layer = document.createElement("div");
  layer.className = "celebration";
  for (let i = 0; i < 70; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 0.6}s`;
    layer.appendChild(piece);
  }
  document.body.appendChild(layer);
  window.setTimeout(() => {
    layer.remove();
  }, 2300);
}

function restartQuiz() {
  questions = shuffle(generateQuestions()).map((q, idx) => ({ ...q, id: idx + 1 }));
  state = createState();
  resultCard.classList.add("hidden");
  quizCard.classList.remove("hidden");
  renderQuestion();
}

function moveOptionSelection(step) {
  const qState = getQuestionState();
  if (qState.answered) {
    return;
  }

  const radios = Array.from(optionsFormEl.querySelectorAll('input[name="answer"]'));
  if (!radios.length) {
    return;
  }

  let current = qState.selectedIndex;
  if (current === null) {
    current = step > 0 ? -1 : 0;
  }
  const next = current === -1
    ? 0
    : (current + step + radios.length) % radios.length;

  radios[next].checked = true;
  radios[next].dispatchEvent(new Event("change", { bubbles: true }));
}

function handleKeyboardControls(event) {
  if (!resultCard.classList.contains("hidden")) {
    return;
  }

  const key = event.key;
  if (key === "ArrowDown" || key === "ArrowUp" || key === "ArrowLeft" || key === "ArrowRight" || key === "Enter" || key.toLowerCase() === "f") {
    event.preventDefault();
  } else {
    return;
  }

  if (key === "ArrowDown") {
    moveOptionSelection(1);
    return;
  }
  if (key === "ArrowUp") {
    moveOptionSelection(-1);
    return;
  }
  if (key === "ArrowLeft") {
    prevQuestion();
    return;
  }
  if (key === "ArrowRight") {
    nextQuestion();
    return;
  }
  if (key.toLowerCase() === "f") {
    toggleFlag();
    return;
  }

  const qState = getQuestionState();
  if (!qState.answered) {
    submitAnswer();
  } else if (state.currentIndex < questions.length - 1) {
    nextQuestion();
  } else {
    finishQuiz();
  }
}

optionsFormEl.addEventListener("change", markSelectedOption);
submitBtn.addEventListener("click", submitAnswer);
prevBtn.addEventListener("click", prevQuestion);
nextBtn.addEventListener("click", nextQuestion);
flagBtn.addEventListener("click", toggleFlag);
finishBtn.addEventListener("click", finishQuiz);
restartBtn.addEventListener("click", restartQuiz);
document.addEventListener("keydown", handleKeyboardControls);

renderQuestion();
