const concepts = [
  {
    term: "CRM",
    definitionEn: "Software platform used to manage customer interactions, sales activities, and relationship history.",
    definitionRu: "Программная платформа для управления взаимодействиями с клиентами, продажами и историей отношений.",
    useCase: "tracking leads, customer communication, and sales pipeline stages",
    keyword: "customer relationship",
    fact: "It stores communication history and customer records in one place.",
    scenario: "A sales team wants to track every lead from first contact to closed deal."
  },
  {
    term: "ERP",
    definitionEn: "Integrated system that manages core departments like finance, HR, inventory, and operations in one platform.",
    definitionRu: "Интегрированная система, которая в одной платформе управляет финансами, HR, запасами и операциями.",
    useCase: "centralizing company-wide business processes in a unified system",
    keyword: "single source of truth",
    fact: "It connects multiple departments through shared real-time data.",
    scenario: "A company wants finance, HR, and stock operations to run on one connected system."
  },
  {
    term: "KPI",
    definitionEn: "A measurable value used to evaluate how effectively an organization is achieving objectives.",
    definitionRu: "Измеримый показатель, который используется для оценки эффективности достижения целей организации.",
    useCase: "monitoring performance with measurable business indicators",
    keyword: "performance indicator",
    fact: "Managers use it to track target achievement over time.",
    scenario: "A manager wants to measure monthly sales success and retention rates."
  },
  {
    term: "API",
    definitionEn: "A defined interface that allows different software systems to exchange data and functions.",
    definitionRu: "Определенный интерфейс, который позволяет разным системам обмениваться данными и функциями.",
    useCase: "connecting different applications to communicate automatically",
    keyword: "system communication",
    fact: "It enables software-to-software integration.",
    scenario: "An organization needs its CRM to send data into an analytics dashboard automatically."
  },
  {
    term: "Dashboard",
    definitionEn: "A visual interface that displays key metrics and business performance in one view.",
    definitionRu: "Визуальный интерфейс, который показывает ключевые метрики и результаты бизнеса на одном экране.",
    useCase: "viewing KPIs and trends quickly for decision-making",
    keyword: "visual metrics",
    fact: "It helps leaders monitor business status at a glance.",
    scenario: "A director wants one screen showing sales, costs, and productivity in real time."
  },
  {
    term: "Data Integration",
    definitionEn: "The process of combining and synchronizing data from multiple systems into one usable flow.",
    definitionRu: "Процесс объединения и синхронизации данных из нескольких систем в единый рабочий поток.",
    useCase: "merging ERP, CRM, and accounting data for reporting",
    keyword: "data unification",
    fact: "It reduces data silos between departments.",
    scenario: "A company struggles because each department keeps data in isolated tools."
  },
  {
    term: "Digital Transformation",
    definitionEn: "Adoption of digital technologies to redesign how a business operates and delivers value.",
    definitionRu: "Внедрение цифровых технологий для изменения того, как бизнес работает и создает ценность.",
    useCase: "moving manual processes to digital systems",
    keyword: "business modernization",
    fact: "It changes workflows, tools, and decision methods across the organization.",
    scenario: "A company replaces paper approvals with software-based workflows and dashboards."
  },
  {
    term: "Accounting Software",
    definitionEn: "System used to record transactions, track income and expenses, and generate financial reports.",
    definitionRu: "Система для учета транзакций, доходов и расходов, а также для формирования финансовых отчетов.",
    useCase: "managing invoices, payments, and financial statements",
    keyword: "money as data",
    fact: "It supports financial control with structured records.",
    scenario: "A finance team needs accurate automated statements for monthly reporting."
  },
  {
    term: "HRM System",
    definitionEn: "Software that manages employee records, payroll, attendance, and HR workflows.",
    definitionRu: "Программа для управления данными сотрудников, зарплатой, посещаемостью и HR-процессами.",
    useCase: "handling workforce data and HR operations",
    keyword: "employee management",
    fact: "It stores job roles, attendance, and payroll details.",
    scenario: "An HR department wants one system for leave, salaries, and employee profiles."
  },
  {
    term: "Sales Pipeline",
    definitionEn: "Structured view of sales stages from initial lead to final conversion.",
    definitionRu: "Структурированное представление этапов продаж от лида до финальной сделки.",
    useCase: "tracking deal progress from prospect to close",
    keyword: "funnel stages",
    fact: "It helps forecast revenue based on stage movement.",
    scenario: "A sales manager needs to see which deals are stuck before closing."
  },
  {
    term: "Inventory Management",
    definitionEn: "Process and tools for tracking stock levels, movement, and replenishment.",
    definitionRu: "Процесс и инструменты для отслеживания запасов, их движения и пополнения.",
    useCase: "controlling goods availability to avoid shortages or overstock",
    keyword: "stock control",
    fact: "It supports operational planning with accurate quantity data.",
    scenario: "A warehouse team needs alerts when critical items run low."
  },
  {
    term: "Payroll",
    definitionEn: "Business process of calculating and paying employee salaries and deductions.",
    definitionRu: "Бизнес-процесс расчета и выплаты зарплат сотрудников с учетом удержаний.",
    useCase: "distributing salaries accurately and on time",
    keyword: "salary processing",
    fact: "It often integrates with HR and accounting functions.",
    scenario: "A company needs monthly wage calculations with tax deductions."
  },
  {
    term: "Analytics Tools",
    definitionEn: "Platforms that transform raw business data into insights, charts, and trend reports.",
    definitionRu: "Платформы, которые превращают сырые бизнес-данные в инсайты, графики и отчеты по трендам.",
    useCase: "analyzing operational and financial data for better decisions",
    keyword: "business insights",
    fact: "They support data-driven decision making over intuition.",
    scenario: "Management wants trend analysis by combining customer, finance, and operations data."
  },
  {
    term: "ROI",
    definitionEn: "Return on Investment; metric that compares profit gained to the cost of an investment.",
    definitionRu: "Return on Investment; показатель, сравнивающий полученную прибыль со стоимостью инвестиций.",
    useCase: "evaluating whether a software investment creates value",
    keyword: "investment return",
    fact: "It is used to justify business spending decisions.",
    scenario: "A company wants to know if buying a new ERP saved more money than it cost."
  },
  {
    term: "SSOT",
    definitionEn: "Single Source of Truth; one trusted, centralized data source used across departments.",
    definitionRu: "Single Source of Truth; единый надежный централизованный источник данных для всех отделов.",
    useCase: "ensuring everyone works with the same accurate data",
    keyword: "trusted central data",
    fact: "It prevents conflicting versions of information.",
    scenario: "Different departments report different revenue numbers and need one consistent source."
  },
  {
    term: "Workflow Automation",
    definitionEn: "Use of software to execute repeating tasks and approval chains automatically.",
    definitionRu: "Использование программного обеспечения для автоматического выполнения повторяющихся задач и согласований.",
    useCase: "automating repetitive business steps and approvals",
    keyword: "automated process",
    fact: "It reduces manual errors and delays.",
    scenario: "Purchase requests should auto-route for approval without emailing documents manually."
  },
  {
    term: "Cloud-Based Software",
    definitionEn: "Applications hosted online and accessed via internet instead of local servers.",
    definitionRu: "Приложения, размещенные в облаке и доступные через интернет вместо локальных серверов.",
    useCase: "enabling remote access and lower local infrastructure load",
    keyword: "online hosted apps",
    fact: "Users access it through web services from anywhere.",
    scenario: "A distributed team in multiple cities needs the same system without local installation."
  },
  {
    term: "On-Premise Software",
    definitionEn: "Applications installed and operated on a company's own local infrastructure.",
    definitionRu: "Приложения, установленные и работающие на собственной локальной инфраструктуре компании.",
    useCase: "running software internally for strict environment control",
    keyword: "local infrastructure",
    fact: "It requires in-house server management and maintenance.",
    scenario: "A company policy requires all sensitive systems to stay on internal servers."
  },
  {
    term: "Scalability",
    definitionEn: "Ability of a system to handle growth in users, transactions, or data volume effectively.",
    definitionRu: "Способность системы эффективно выдерживать рост числа пользователей, транзакций и объема данных.",
    useCase: "supporting business growth without performance collapse",
    keyword: "growth readiness",
    fact: "It is critical when organizations expand operations.",
    scenario: "A startup expects 10x user growth and needs systems that keep performance stable."
  },
  {
    term: "Compliance",
    definitionEn: "Conforming to legal, regulatory, and policy requirements in business operations.",
    definitionRu: "Соответствие законодательным, нормативным и внутренним требованиям в бизнес-операциях.",
    useCase: "meeting legal and industry standards through proper controls",
    keyword: "regulatory adherence",
    fact: "Software helps track and document required standards.",
    scenario: "A business must prove every payroll and tax process follows legal rules."
  }
];

const sourcePhrases = {
  CRM: {
    en: "Customer Relationship Management (CRM) systems are software platforms used to track, organize, and manage all interactions between a company and its customers.",
    ru: "Системы Customer Relationship Management (CRM) — это программные платформы для отслеживания, организации и управления всеми взаимодействиями между компанией и ее клиентами."
  },
  ERP: {
    en: "Enterprise Resource Planning (ERP) systems are integrated software platforms designed to manage and coordinate all major business processes within a single organization.",
    ru: "Системы Enterprise Resource Planning (ERP) — это интегрированные платформы для управления и координации всех ключевых бизнес-процессов в одной организации."
  },
  KPI: {
    en: "Managers use dashboards and analytical reports to monitor performance, identify trends, and make data-driven decisions based on aggregated system data.",
    ru: "Менеджеры используют дашборды и аналитические отчеты, чтобы контролировать эффективность, выявлять тренды и принимать решения на основе данных."
  },
  API: {
    en: "In the final stage, you will need to analyze how different systems exchange data and form a unified digital business environment.",
    ru: "На финальном этапе необходимо анализировать, как разные системы обмениваются данными и формируют единое цифровое бизнес-окружение."
  },
  Dashboard: {
    en: "Managers use dashboards and analytical reports to monitor performance, identify trends, and make data-driven decisions.",
    ru: "Менеджеры используют дашборды и аналитические отчеты для контроля результатов, выявления трендов и принятия решений на основе данных."
  },
  "Data Integration": {
    en: "ERP, CRM, accounting, project management, and analytics tools form a connected ecosystem.",
    ru: "ERP, CRM, бухгалтерские системы, управление проектами и аналитика образуют связанную экосистему."
  },
  "Digital Transformation": {
    en: "Modern businesses operate through software.",
    ru: "Современный бизнес работает через программное обеспечение."
  },
  "Accounting Software": {
    en: "Tracks income and expenses. Generates financial reports.",
    ru: "Отслеживает доходы и расходы. Формирует финансовую отчетность."
  },
  "HRM System": {
    en: "HR information systems track employee records, roles, access rights, attendance, and payroll.",
    ru: "HR-информационные системы отслеживают данные сотрудников, роли, права доступа, посещаемость и зарплату."
  },
  "Sales Pipeline": {
    en: "Tracks leads and customers. Sales pipelines and funnels.",
    ru: "Отслеживает лидов и клиентов, а также этапы воронки продаж."
  },
  "Inventory Management": {
    en: "ERP platforms integrate finance, HR, inventory, and operations within a single system.",
    ru: "ERP-платформы объединяют финансы, HR, запасы и операции в единой системе."
  },
  Payroll: {
    en: "Financial transactions, invoices, salaries, and budgets are recorded and processed through accounting and ERP systems.",
    ru: "Финансовые транзакции, счета, зарплаты и бюджеты фиксируются и обрабатываются через бухгалтерские и ERP-системы."
  },
  "Analytics Tools": {
    en: "Analytics tools are software systems that collect, process, and visualize business data to support managerial and operational decision-making.",
    ru: "Инструменты аналитики — это системы, которые собирают, обрабатывают и визуализируют бизнес-данные для управленческих и операционных решений."
  },
  ROI: {
    en: "Organizations use analytics tools to transform raw data into meaningful insights.",
    ru: "Организации используют аналитические инструменты, чтобы превращать сырые данные в полезные инсайты."
  },
  SSOT: {
    en: "ERP systems provide a single source of truth, meaning all departments work with the same data in real time.",
    ru: "ERP-системы дают единый источник правды, то есть все отделы работают с одними и теми же данными в реальном времени."
  },
  "Workflow Automation": {
    en: "Learning how these processes are executed, automated, and monitored using software systems.",
    ru: "Изучение того, как процессы выполняются, автоматизируются и контролируются с помощью программных систем."
  },
  "Cloud-Based Software": {
    en: "Decisions, money, customers, employees are all DIGITAL.",
    ru: "Решения, деньги, клиенты и сотрудники — все это DIGITAL."
  },
  "On-Premise Software": {
    en: "Modern IT teams do not work with a single system in isolation.",
    ru: "Современные IT-команды не работают с одной системой в изоляции."
  },
  Scalability: {
    en: "If we have too many leads (>500), the team gets tired and the close rate drops to 10%.",
    ru: "Если лидов слишком много (>500), команда перегружается, и процент закрытия падает до 10%."
  },
  Compliance: {
    en: "You are expected to communicate respectfully, meet deadlines, and follow academic integrity standards.",
    ru: "Ожидается уважительное общение, соблюдение дедлайнов и стандартов академической честности."
  }
};

const LABELS = {
  title: "Business Administration Revision Quiz",
  subtitle: "Test mode: 100 questions, one-by-one, with instant correct-answer feedback.",
  controlsHint: "Keyboard: ↑/↓ choose option, Enter submit/next, ←/→ navigate, F flag.",
  progress: "Question",
  score: "Score:",
  streak: "Streak:",
  prev: "Previous",
  next: "Next Question",
  submit: "Submit Answer",
  finish: "Finish Quiz",
  flag: "Flag",
  unflag: "Unflag",
  none: "None",
  correct: "Correct!",
  incorrect: "Not correct.",
  chooseAlert: "Please choose an option before submitting.",
  unansweredAlert: "You still have {count} unanswered question(s). Please answer them before finishing.",
  finalScore: "Final score:",
  finalDetails: "Best streak: {streak} | Flagged: {flagged}",
  reviewCorrect: "Correct",
  reviewWrong: "Wrong",
  flaggedTag: "(Flagged)"
};

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatText(template, vars) {
  let out = template;
  Object.keys(vars).forEach((key) => {
    out = out.replace(`{${key}}`, String(vars[key]));
  });
  return out;
}

function createOptions(correctTerm) {
  const pool = concepts.map((item) => item.term).filter((term) => term !== correctTerm);
  const distractors = shuffle(pool).slice(0, 3);
  const options = shuffle([correctTerm, ...distractors]);
  return {
    options,
    answerIndex: options.indexOf(correctTerm)
  };
}

function buildQuestionText(item, index) {
  if (index === 1) return `Which term best matches this definition: "${item.definitionEn}"`;
  if (index === 2) return `Which term is mainly used for: "${item.useCase}"?`;
  if (index === 3) return `In revision notes, the keyword "${item.keyword}" refers to which term?`;
  if (index === 4) return `Which term matches this statement: "${item.fact}"`;
  return `Scenario: ${item.scenario} What is the best matching term?`;
}

function generateQuestions() {
  const generated = [];
  concepts.forEach((item) => {
    for (let i = 1; i <= 5; i += 1) {
      const choice = createOptions(item.term);
      const phrase = sourcePhrases[item.term] || { en: item.definitionEn, ru: item.definitionRu };
      generated.push({
        question: buildQuestionText(item, i),
        options: choice.options,
        answerIndex: choice.answerIndex,
        explanationEn: item.definitionEn,
        explanationRu: item.definitionRu,
        sourcePhraseEn: phrase.en,
        sourcePhraseRu: phrase.ru
      });
    }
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
  progressEl.textContent = `${LABELS.progress} ${state.currentIndex + 1} / ${questions.length}`;
  scoreEl.textContent = `${LABELS.score} ${getScore()}`;
  streakEl.textContent = `${LABELS.streak} ${state.streak}`;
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
    flaggedListEl.textContent = LABELS.none;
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
  prevBtn.textContent = LABELS.prev;
  nextBtn.textContent = LABELS.next;
  submitBtn.textContent = LABELS.submit;
  finishBtn.textContent = LABELS.finish;
  flagBtn.textContent = qState.flagged ? LABELS.unflag : LABELS.flag;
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
      <strong>${qState.isCorrect ? LABELS.correct : LABELS.incorrect}</strong><br>
      Correct answer: <strong>${currentQuestion.options[currentQuestion.answerIndex]}</strong><br>
      Slide phrase (EN): <em class="source-phrase">"${currentQuestion.sourcePhraseEn}"</em><br>
      Фраза из слайдов (RU): <em class="source-phrase">"${currentQuestion.sourcePhraseRu}"</em><br>
      Why (EN): ${currentQuestion.explanationEn}<br>
      Почему (RU): ${currentQuestion.explanationRu}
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
    window.alert(LABELS.chooseAlert);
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
  finalizeAnswer(selected ? Number(selected.value) : null);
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
  flagBtn.textContent = qState.flagged ? LABELS.unflag : LABELS.flag;
}

function finishQuiz() {
  const unanswered = getUnansweredCount();
  if (unanswered > 0) {
    const firstUnanswered = state.questionStates.findIndex((item) => !item.answered);
    state.currentIndex = firstUnanswered === -1 ? state.currentIndex : firstUnanswered;
    renderQuestion();
    window.alert(formatText(LABELS.unansweredAlert, { count: unanswered }));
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
  finalScoreEl.textContent = `${LABELS.finalScore} ${score} / ${questions.length} (${accuracy}%)`;
  finalDetailsEl.textContent = formatText(LABELS.finalDetails, {
    streak: state.bestStreak,
    flagged: flaggedCount
  });
  reviewListEl.innerHTML = "";

  questions.forEach((question, index) => {
    const item = state.questionStates[index];
    const block = document.createElement("article");
    block.className = `review-item ${item.isCorrect ? "correct" : "wrong"}`;
    block.innerHTML = `
      <strong>Q${index + 1}: ${item.isCorrect ? LABELS.reviewCorrect : LABELS.reviewWrong} ${item.flagged ? LABELS.flaggedTag : ""}</strong>
      <div>${question.question}</div>
      <div>Your answer: ${question.options[item.selectedIndex]}</div>
      <div>Right answer: ${question.options[question.answerIndex]}</div>
      <div>Why (EN): ${question.explanationEn}</div>
      <div>Почему (RU): ${question.explanationRu}</div>
      <div>Slide phrase (EN): "${question.sourcePhraseEn}"</div>
      <div>Фраза из слайдов (RU): "${question.sourcePhraseRu}"</div>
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
  const next = current === -1 ? 0 : (current + step + radios.length) % radios.length;
  radios[next].checked = true;
  radios[next].dispatchEvent(new Event("change", { bubbles: true }));
}

function handleKeyboardControls(event) {
  if (!resultCard.classList.contains("hidden")) {
    return;
  }
  const key = event.key;
  const lowered = key.toLowerCase();
  if (key === "ArrowDown" || key === "ArrowUp" || key === "ArrowLeft" || key === "ArrowRight" || key === "Enter" || lowered === "f") {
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
  if (lowered === "f") {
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

document.title = LABELS.title;
optionsFormEl.addEventListener("change", markSelectedOption);
submitBtn.addEventListener("click", submitAnswer);
prevBtn.addEventListener("click", prevQuestion);
nextBtn.addEventListener("click", nextQuestion);
flagBtn.addEventListener("click", toggleFlag);
finishBtn.addEventListener("click", finishQuiz);
restartBtn.addEventListener("click", restartQuiz);
document.addEventListener("keydown", handleKeyboardControls);

renderQuestion();
