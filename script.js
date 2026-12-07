// =====================================
// PERSPECTIVE
// Choose-Your-Own-Adventure
// Conflict Learning App
// =====================================

// Current scenario: Type 9
const type9ScenarioSteps = [
  {
    title: "Jordan hasn't finished their part of the project.",
    description:
      "The presentation is tomorrow. You've completed almost everything, but Jordan's section is still blank. You see Jordan sitting across the classroom.",
    question: "What do you do?",
    answers: [
      {
        text: "Jordan, you need to get your part done. I'm tired of carrying this group.",
        quality: "poor",
        points: 0,
        feedbackTitle: "You reacted before understanding.",
        feedback:
          "As a Type 8, being direct may feel natural. But Jordan is a Type 9 and may withdraw when they feel pressured. You tried to solve the problem before learning what was happening.",
        nextStep: 1
      },
      {
        text: "Don't say anything. Just finish Jordan's section yourself.",
        quality: "poor",
        points: 0,
        feedbackTitle: "The conflict disappeared — but the problem didn't.",
        feedback:
          "Avoiding the conversation may feel easier, but it prevents both people from understanding each other and can create resentment.",
        nextStep: 1
      },
      {
        text: "Hey Jordan, I noticed your section isn't finished. Is everything okay? What's going on?",
        quality: "good",
        points: 25,
        feedbackTitle: "You became curious before becoming critical.",
        feedback:
          "Instead of assuming Jordan didn't care, you opened the door to understanding their perspective.",
        nextStep: 1
      },
      {
        text: "Tell the teacher Jordan isn't doing anything.",
        quality: "poor",
        points: 0,
        feedbackTitle: "You skipped the conversation.",
        feedback:
          "Going directly to the teacher doesn't give Jordan an opportunity to explain what is happening.",
        nextStep: 1
      }
    ]
  },
  {
    title: "Jordan finally explains what happened.",
    description:
      "\"Honestly, I don't understand what I'm supposed to do. Everyone seemed like they knew what was happening, so I didn't want to say anything.\"",
    question: "How do you respond?",
    answers: [
      {
        text: "Why didn't you just say that earlier?",
        quality: "okay",
        points: 5,
        feedbackTitle: "Understandable — but still focused on Jordan's mistake.",
        feedback:
          "You learned something important, but your response could make Jordan feel defensive instead of understood.",
        nextStep: 2
      },
      {
        text: "Okay. Show me what you're confused about and we'll figure it out.",
        quality: "good",
        points: 25,
        feedbackTitle: "You chose understanding.",
        feedback:
          "You acknowledged the problem without attacking Jordan. You're solving the real issue instead of reacting to the behavior.",
        nextStep: 2
      },
      {
        text: "That's not really an excuse.",
        quality: "poor",
        points: 0,
        feedbackTitle: "The conflict is rising again.",
        feedback:
          "Jordan shared their perspective, but this response dismisses it instead of trying to understand it.",
        nextStep: 2
      },
      {
        text: "Fine. I'll just do your part.",
        quality: "poor",
        points: 0,
        feedbackTitle: "Problem solved temporarily.",
        feedback:
          "The assignment may get finished, but Jordan still hasn't been heard or helped.",
        nextStep: 2
      }
    ]
  },
  {
    title: "Jordan starts working, but you still feel frustrated.",
    description:
      "Jordan now understands the assignment and begins completing their part. You still feel like you carried most of the project.",
    question: "How do you communicate your perspective?",
    answers: [
      {
        text: "I want you to know I was frustrated because I felt like I was doing the project alone.",
        quality: "good",
        points: 25,
        feedbackTitle: "You expressed yourself without attacking.",
        feedback:
          "You used an “I” statement. You explained your experience without claiming you knew Jordan's intentions.",
        nextStep: 3
      },
      {
        text: "You made me do basically this entire project.",
        quality: "poor",
        points: 0,
        feedbackTitle: "Your frustration became an accusation.",
        feedback:
          "Accusations often make the other person defend themselves rather than listen.",
        nextStep: 3
      },
      {
        text: "Say nothing because the problem is fixed.",
        quality: "okay",
        points: 5,
        feedbackTitle: "The assignment may be fixed, but the relationship isn't.",
        feedback:
          "Healthy conflict also means respectfully communicating your own perspective.",
        nextStep: 3
      }
    ]
  },
  {
    title: "Jordan understands your perspective too.",
    description:
      "\"I get why you were frustrated. Next time I'll tell the group if I'm confused instead of staying quiet.\"",
    question: "What helped resolve the conflict?",
    answers: [
      {
        text: "I proved that I was right.",
        quality: "poor",
        points: 0,
        feedbackTitle: "Conflict isn't about winning.",
        feedback:
          "The goal isn't proving who was right. The breakthrough happened when both people understood each other's perspective.",
        nextStep: "complete"
      },
      {
        text: "We understood each other's perspective before trying to solve the problem.",
        quality: "good",
        points: 25,
        feedbackTitle: "Exactly.",
        feedback:
          "You practiced a strong conflict skill: seek first to understand, then communicate so you can also be understood.",
        nextStep: "complete"
      }
    ]
  }
];

const perspectiveScenarios = [
  {
    enneagramType: 1,
    characterName: "Casey",
    avatar: "🧑🏻",
    category: "GROUP POSTER",
    title: "Casey keeps revising the group's poster.",
    description: "The poster is nearly finished, but Casey keeps changing small details to match the assignment rubric. You feel your contribution is being rewritten.",
    quote: "I changed the layout because the instructions are specific. When you changed it back, it felt like getting the details right didn't matter.",
    topic: "the final poster",
    need: "confidence that the details meet the requirements",
    ownNeed: "my contribution to stay part of the final design",
    plan: "check the rubric together and agree on one final review"
  },
  {
    enneagramType: 2,
    characterName: "Maya",
    avatar: "🧑🏽",
    category: "VOLUNTEER EVENT",
    title: "Maya has taken on more than her share.",
    description: "Maya organized supplies and reminders for the volunteer event. When the group makes another plan without asking her, she goes quiet and says it is fine.",
    quote: "I wanted to help, but I also felt hurt when everyone made the plan without checking in with me.",
    topic: "planning the volunteer event",
    need: "to feel included and appreciated, not just relied on",
    ownNeed: "tasks to be shared clearly instead of assumed",
    plan: "ask who wants each task and check that the workload feels fair"
  },
  {
    enneagramType: 3,
    characterName: "Avery",
    avatar: "👩🏾",
    category: "PRESENTATION",
    title: "Avery wants to polish the presentation before the deadline.",
    description: "The presentation is due tomorrow. Avery wants to keep rehearsing and refining it, while you think the team needs to stop editing and submit the finished version.",
    quote: "I want us to do well, and I'm worried the presentation isn't ready yet. I didn't realize the extra edits were making the deadline feel uncertain for you.",
    topic: "the presentation deadline",
    need: "confidence that the team's work is ready to be seen",
    ownNeed: "a clear stopping point so we can submit on time",
    plan: "choose the essential edits and set a firm time to submit"
  },
  {
    enneagramType: 4,
    characterName: "Sam",
    avatar: "🧑🏼",
    category: "CREATIVE PROJECT",
    title: "Sam feels their idea disappeared from the project.",
    description: "The group revised its creative project, and several of Sam's ideas were removed. Sam says the new version feels generic; you thought the changes made the project easier to understand.",
    quote: "I put a lot of thought into that idea. When it was removed without a conversation, I felt like what I brought to the project didn't count.",
    topic: "the creative direction",
    need: "their contribution to feel personal and recognized",
    ownNeed: "the final project to communicate clearly to the audience",
    plan: "keep one of Sam's ideas and explain together how it supports the main message"
  },
  {
    enneagramType: 5,
    characterName: "Quinn",
    avatar: "👨🏻",
    category: "LAB PARTNERS",
    title: "Quinn hasn't replied about dividing the lab work.",
    description: "You have sent a few messages about splitting the lab report, but Quinn has not answered. The deadline is close, and you are unsure whether to assign the remaining sections yourself.",
    quote: "I saw the messages. I needed time to understand the work before promising what I could finish, and the repeated follow-ups made me shut down a bit.",
    topic: "dividing the lab report",
    need: "time and enough information to make a realistic commitment",
    ownNeed: "a timely answer so I can plan my part",
    plan: "list the remaining tasks and agree on a response time and check-in"
  },
  {
    enneagramType: 6,
    characterName: "Riley",
    avatar: "👩🏻",
    category: "FIELD TRIP",
    title: "Riley is uneasy about a last-minute field trip change.",
    description: "The group chat changes the meeting place for tomorrow's field trip. Riley keeps asking what happens if the new plan falls through; others are ready to go with it.",
    quote: "I wasn't trying to block the change. I wanted to know the details and have a backup plan before we all committed.",
    topic: "the new field trip plan",
    need: "clear details and a backup if something changes",
    ownNeed: "to keep the plan simple enough for everyone to follow",
    plan: "confirm the meeting place, contact person, and one backup option"
  },
  {
    enneagramType: 7,
    characterName: "Leo",
    avatar: "👨🏽",
    category: "CLUB FUNDRAISER",
    title: "Leo keeps adding ideas to the fundraiser plan.",
    description: "Your club needs to settle a simple fundraiser plan today. Leo suggests new activities each time the group gets close to deciding, and you worry the event will never get organized.",
    quote: "I had lots of ideas and thought we could make the event more fun. I didn't notice that keeping every option open was making it hard to get started.",
    topic: "the fundraiser plan",
    need: "room for creativity and energy in the event",
    ownNeed: "a short, agreed plan with clear owners",
    plan: "pick one fun idea, assign an owner, and leave other ideas for later"
  },
  {
    enneagramType: 8,
    characterName: "Morgan",
    avatar: "🧑🏿",
    category: "CLASS EVENT",
    title: "Morgan made the class event decision without the group.",
    description: "The class needed to choose a venue, and Morgan booked one quickly. You had wanted the group to compare options first, while Morgan thought a fast decision would keep the event moving.",
    quote: "I wanted to make sure someone took responsibility and we didn't lose the venue. I can see how booking it before asking made it feel like your opinions didn't matter.",
    topic: "choosing the event venue",
    need: "direct communication and confidence that someone will act",
    ownNeed: "a real chance for the group to weigh in before a decision is final",
    plan: "review whether the booking can change and agree who needs input on the next decision"
  }
];

function createPerspectiveScenario(scenario) {
  const makeAnswer = (text, quality, points, feedbackTitle, feedback, nextStep) => ({
    text,
    quality,
    points,
    feedbackTitle,
    feedback,
    nextStep
  });

  return {
    enneagramType: scenario.enneagramType,
    characterName: scenario.characterName,
    avatar: scenario.avatar,
    category: scenario.category,
    steps: [
      {
        title: scenario.title,
        description: scenario.description,
        question: "How do you begin the conversation?",
        answers: [
          makeAnswer(
            `Before we decide about ${scenario.topic}, can you tell me what matters most to you?`,
            "good",
            25,
            "You started with curiosity.",
            "You asked for this person's perspective instead of assuming you already knew their reason.",
            1
          ),
          makeAnswer(
            `You're making a big deal out of ${scenario.topic}.`,
            "poor",
            0,
            "Your judgment got there first.",
            "Calling the concern a problem makes it harder for the other person to explain what is going on.",
            1
          ),
          makeAnswer(
            "I'll make the decision so we can move on.",
            "poor",
            0,
            "You solved it without them.",
            "Taking over may move things along, but it leaves the disagreement and the other person's perspective untouched.",
            1
          )
        ]
      },
      {
        title: `${scenario.characterName} explains what matters to them.`,
        description: `"${scenario.quote}"`,
        question: "How do you respond?",
        answers: [
          makeAnswer(
            `It sounds like you need ${scenario.need}. Did I understand that?`,
            "good",
            25,
            "You checked your understanding.",
            "You reflected what you heard and left room for the other person to correct you. A type is a lens, not a guarantee about what someone feels.",
            2
          ),
          makeAnswer(
            "That isn't a good reason. We need to focus on what I asked.",
            "poor",
            0,
            "Their perspective didn't get a chance.",
            "You moved back to your preferred solution before checking whether you understood their concern.",
            2
          ),
          makeAnswer(
            "Fine, I'll take care of it myself.",
            "okay",
            5,
            "You lowered the tension, but not the burden.",
            "Doing the task alone may avoid an argument now, but it does not make a shared plan.",
            2
          )
        ]
      },
      {
        title: "You both get a chance to move forward.",
        description: "Now you can name what you need too, without deciding what the other person intended.",
        question: "What is a constructive next step?",
        answers: [
          makeAnswer(
            `I also need ${scenario.ownNeed}. Could we ${scenario.plan}?`,
            "good",
            25,
            "You made room for both perspectives.",
            "You were direct about your own need and suggested a practical agreement you can work on together.",
            "complete"
          ),
          makeAnswer(
            "You caused this problem, so you need to fix it.",
            "poor",
            0,
            "The conversation turned into blame.",
            "Blame makes cooperation less likely. Describe the impact and ask for a specific next step instead.",
            "complete"
          ),
          makeAnswer(
            "Let's forget it and not talk about it again.",
            "okay",
            5,
            "The tension may fade, but the issue is still there.",
            "A small agreement can help prevent the same misunderstanding from coming back.",
            "complete"
          )
        ]
      }
    ]
  };
}

const scenarioLibrary = [
  ...perspectiveScenarios.map(createPerspectiveScenario),
  {
    enneagramType: 9,
    characterName: "Jordan",
    avatar: "🧑🏽‍💻",
    category: "GROUP PROJECT",
    steps: type9ScenarioSteps
  }
].sort((first, second) => first.enneagramType - second.enneagramType);

// =====================================
// SCENARIO SELECTION
// Each registered scenario is selected once per round.
// =====================================

let remainingScenarios = [];
let lastScenarioType = null;

function selectRandomScenario() {
  if (scenarioLibrary.length === 0) {
    throw new Error("Add at least one scenario to scenarioLibrary.");
  }

  if (remainingScenarios.length === 0) {
    remainingScenarios = [...scenarioLibrary];

    for (let i = remainingScenarios.length - 1; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      [remainingScenarios[i], remainingScenarios[randomIndex]] = [
        remainingScenarios[randomIndex],
        remainingScenarios[i]
      ];
    }

    // Avoid repeating the previous type across rounds when possible.
    const nextScenario = remainingScenarios[remainingScenarios.length - 1];

    if (
      remainingScenarios.length > 1 &&
      nextScenario.enneagramType === lastScenarioType
    ) {
      const lastIndex = remainingScenarios.length - 1;
      [remainingScenarios[0], remainingScenarios[lastIndex]] = [
        remainingScenarios[lastIndex],
        remainingScenarios[0]
      ];
    }
  }

  const scenario = remainingScenarios.pop();
  lastScenarioType = scenario.enneagramType;
  return scenario;
}

// =====================================
// STATE
// =====================================

let currentScenario = selectRandomScenario();
let gameSteps = currentScenario.steps;
let currentStep = 0;
let score = 0;
let scenarioCount = 1;

// =====================================
// ELEMENTS
// =====================================

const scenarioTitle = document.getElementById("scenarioTitle");
const scenarioDescription = document.getElementById("scenarioDescription");
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answersContainer");
const feedbackCard = document.getElementById("feedbackCard");
const feedbackTitle = document.getElementById("feedbackTitle");
const feedbackText = document.getElementById("feedbackText");
const feedbackIcon = document.getElementById("feedbackIcon");
const feedbackLabel = document.getElementById("feedbackLabel");
const continueButton = document.getElementById("continueButton");
const scoreNumber = document.getElementById("scoreNumber");
const progressFill = document.getElementById("progressFill");
const progressLabel = document.getElementById("progressLabel");

const characterAvatar = document.getElementById("characterAvatar");
const characterName = document.getElementById("characterName");
const characterType = document.getElementById("characterType");
const scenarioNumber = document.getElementById("scenarioNumber");
const scenarioCategory = document.getElementById("scenarioCategory");
const typeProgress = document.getElementById("typeProgress");
const resetProgressButton = document.getElementById("resetProgressButton");

// =====================================
// TYPE PRACTICE PROGRESS
// =====================================

const PRACTICED_TYPES_KEY = "perspectivePracticedTypes";

function getPracticedTypes() {
  try {
    const savedTypes = JSON.parse(
      localStorage.getItem(PRACTICED_TYPES_KEY) || "[]"
    );

    return new Set(
      savedTypes.filter(type => Number.isInteger(type) && type >= 1 && type <= 9)
    );
  } catch {
    return new Set();
  }
}

let practicedTypes = getPracticedTypes();

function savePracticedTypes() {
  try {
    localStorage.setItem(
      PRACTICED_TYPES_KEY,
      JSON.stringify([...practicedTypes])
    );
  } catch {
    // The game still works if browser storage is unavailable.
  }
}

function renderTypeProgress() {
  const practicedCount = practicedTypes.size;

  progressLabel.textContent = `${practicedCount} of 9 types practiced`;
  progressFill.style.width = `${(practicedCount / 9) * 100}%`;

  if (typeProgress) {
    typeProgress.innerHTML = "";

    for (let type = 1; type <= 9; type++) {
      const typeIndicator = document.createElement("button");
      typeIndicator.type = "button";
      typeIndicator.classList.add("type-indicator", "type-button");
      typeIndicator.textContent = String(type);
      typeIndicator.setAttribute(
        "aria-label",
        `Practice Type ${type}${practicedTypes.has(type) ? ", already practiced" : ""}`
      );
      typeIndicator.setAttribute(
        "aria-pressed",
        String(currentScenario.enneagramType === type)
      );
      typeIndicator.addEventListener("click", () => startScenarioByType(type));

      if (practicedTypes.has(type)) {
        typeIndicator.classList.add("practiced");
      }

      typeProgress.appendChild(typeIndicator);
    }
  }
}

function markCurrentTypePracticed() {
  practicedTypes.add(currentScenario.enneagramType);
  savePracticedTypes();
  renderTypeProgress();
}

// =====================================
// LOAD STEP
// =====================================

function loadStep() {
  const step = gameSteps[currentStep];

  scenarioTitle.textContent = step.title;
  scenarioDescription.textContent = step.description;
  questionText.textContent = step.question;
  answersContainer.innerHTML = "";
  feedbackCard.classList.add("hidden");

  if (characterAvatar) {
    characterAvatar.textContent = currentScenario.avatar;
    characterAvatar.setAttribute(
      "aria-label",
      `${currentScenario.characterName}, Enneagram Type ` +
      currentScenario.enneagramType
    );
  }

  if (characterName) {
    characterName.textContent = currentScenario.characterName;
  }

  if (characterType) {
    characterType.textContent = `Type ${currentScenario.enneagramType}`;
  }

  if (scenarioNumber) {
    scenarioNumber.textContent =
      `SCENARIO ${String(scenarioCount).padStart(2, "0")}`;
  }

  if (scenarioCategory) {
    scenarioCategory.textContent = currentScenario.category;
  }

  step.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.classList.add("answer-button");
    button.type = "button";

    const letter = document.createElement("span");
    letter.classList.add("answer-letter");
    letter.textContent = String.fromCharCode(65 + index);

    const answerText = document.createElement("span");
    answerText.textContent = answer.text;

    button.append(letter, answerText);
    button.addEventListener("click", () => selectAnswer(answer));
    answersContainer.appendChild(button);
  });
}

// =====================================
// SELECT ANSWER
// =====================================

function selectAnswer(answer) {
  score += answer.points;
  scoreNumber.textContent = score;
  feedbackTitle.textContent = answer.feedbackTitle;
  feedbackText.textContent = answer.feedback;

  if (answer.quality === "good") {
    feedbackLabel.textContent = "PERSPECTIVE GAINED";
    feedbackIcon.textContent = "✓";
    feedbackIcon.style.background = "#dff8e6";
    feedbackIcon.style.color = "#198c3c";
  } else if (answer.quality === "okay") {
    feedbackLabel.textContent = "THINK DEEPER";
    feedbackIcon.textContent = "→";
    feedbackIcon.style.background = "#fff3d6";
    feedbackIcon.style.color = "#a26700";
  } else {
    feedbackLabel.textContent = "CONFLICT ESCALATED";
    feedbackIcon.textContent = "!";
    feedbackIcon.style.background = "#ffe3e3";
    feedbackIcon.style.color = "#c62828";
  }

  feedbackCard.dataset.next = answer.nextStep;
  feedbackCard.classList.remove("hidden");

  document.querySelectorAll("#answersContainer .answer-button").forEach(button => {
    button.disabled = true;
    button.style.opacity = ".55";
    button.style.cursor = "default";
  });

  feedbackCard.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}

// =====================================
// CONTINUE
// =====================================

continueButton.addEventListener("click", () => {
  const next = feedbackCard.dataset.next;

  if (next === "complete") {
    showCompletion();
    return;
  }

  currentStep = Number(next);
  loadStep();
});

// =====================================
// COMPLETE
// =====================================

function showCompletion() {
  markCurrentTypePracticed();

  scenarioTitle.textContent = "Conflict Resolved 🤝";
  scenarioDescription.textContent =
    "You moved from reacting to understanding. Both people were able to explain their perspective and solve the actual problem.";
  questionText.textContent = "Skill Unlocked";

  answersContainer.innerHTML = `
    <div class="answer-button">
      <span class="answer-letter">🏆</span>
      <span>
        <strong>Seek to Understand</strong>
        <br>
        Understand their perspective before defending your own.
      </span>
    </div>
    <button id="newGameButton" class="answer-button" type="button">
      Play another scenario
    </button>
  `;

  document
    .getElementById("newGameButton")
    .addEventListener("click", startNewGame);

  feedbackCard.classList.add("hidden");
}

// =====================================
// START A NEW GAME
// =====================================

function startNewGame() {
  beginScenario(selectRandomScenario());
}

function startScenarioByType(type) {
  const scenario = scenarioLibrary.find(item => item.enneagramType === type);

  if (!scenario) {
    return;
  }

  remainingScenarios = remainingScenarios.filter(
    item => item.enneagramType !== type
  );
  lastScenarioType = type;
  beginScenario(scenario);
}

function beginScenario(scenario) {
  currentScenario = scenario;
  gameSteps = scenario.steps;
  currentStep = 0;
  score = 0;
  scenarioCount += 1;

  scoreNumber.textContent = score;
  renderTypeProgress();
  loadStep();
}

// =====================================
// RESET PRACTICE PROGRESS
// =====================================

if (resetProgressButton) {
  resetProgressButton.addEventListener("click", () => {
    practicedTypes.clear();

    try {
      localStorage.removeItem(PRACTICED_TYPES_KEY);
    } catch {
      // The in-memory progress is still reset if storage is unavailable.
    }

    renderTypeProgress();
  });
}

// Start the first scenario.
renderTypeProgress();
loadStep();