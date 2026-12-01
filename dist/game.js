"use strict";
(() => {
  // ts/data/questions.ts
  var CATEGORY_META = [
    {
      key: "fundamentals",
      title: "QA Fundamentals",
      emoji: "\u{1F575}\uFE0F",
      blurb: "The basics every tester needs to know."
    },
    {
      key: "banking",
      title: "Banking QA",
      emoji: "\u{1F3E6}",
      blurb: "Test money apps: balances, transfers and security."
    },
    {
      key: "healthcare",
      title: "Healthcare QA",
      emoji: "\u{1F3E5}",
      blurb: "Test health apps where accuracy and safety matter."
    }
  ];
  var QUESTIONS = [
    // ================= QA FUNDAMENTALS (1-10) =================
    {
      id: 1,
      category: "fundamentals",
      text: "What does QA stand for?",
      options: ["Quick Answer", "Quality Assurance", "Question Analysis", "Quantitative Audit"],
      correctIndex: 1,
      explanation: "QA (Quality Assurance) is the process of making sure software works correctly before people use it."
    },
    {
      id: 2,
      category: "fundamentals",
      text: "What is a 'bug' in software?",
      options: ["A feature users love", "A small insect in the computer", "A mistake that causes wrong behavior", "A type of keyboard"],
      correctIndex: 2,
      explanation: "A bug (or defect) is an error in the software that makes it behave differently than expected."
    },
    {
      id: 3,
      category: "fundamentals",
      text: "What is a test case?",
      options: [
        "A folder for test files",
        "A step-by-step instruction for checking one thing",
        "A bug report",
        "The list of features to build"
      ],
      correctIndex: 1,
      explanation: "A test case is a set of steps, inputs and the expected result, used to verify one specific behavior."
    },
    {
      id: 4,
      category: "fundamentals",
      text: "What is the main difference between manual and automated testing?",
      options: [
        "Automated needs humans, manual uses robots",
        "Manual is done by a person, automated uses software",
        "They are exactly the same",
        "Manual is faster than automated"
      ],
      correctIndex: 1,
      explanation: "Manual testing is done by a person clicking through the app. Automated testing uses scripts/software to run checks."
    },
    {
      id: 5,
      category: "fundamentals",
      text: "What is regression testing?",
      options: [
        "Testing the same thing forever",
        "Testing a brand new feature for the first time",
        "Re-checking that changes didn't break existing features",
        "Testing the login screen"
      ],
      correctIndex: 2,
      explanation: "Regression testing re-runs existing checks to make sure new changes didn't break things that already worked."
    },
    {
      id: 6,
      category: "fundamentals",
      text: "What does 'expected result' mean in a test case?",
      options: [
        "What the user hopes happens",
        "The correct outcome the software should produce",
        "The bug you find",
        "The time the test takes"
      ],
      correctIndex: 1,
      explanation: "The expected result is the correct outcome. A test fails when the actual result doesn't match it."
    },
    {
      id: 7,
      category: "fundamentals",
      text: "Severity and priority are two different things. What does 'severity' measure?",
      options: [
        "How badly the bug affects the software",
        "How fast the bug should be fixed",
        "Who found the bug",
        "How many users complained"
      ],
      correctIndex: 0,
      explanation: "Severity = how serious the impact is. Priority = how quickly it must be fixed. They are not the same."
    },
    {
      id: 8,
      category: "fundamentals",
      text: "What is smoke testing?",
      options: [
        "Testing in a smoky room",
        "A quick check that the main features basically work",
        "Testing the fire alarm",
        "The final test before release"
      ],
      correctIndex: 1,
      explanation: "Smoke testing is a fast, shallow check that the critical parts of the app work, before deeper testing begins."
    },
    {
      id: 9,
      category: "fundamentals",
      text: "Boundary value analysis is a technique that focuses on...",
      options: [
        "Testing at the edges of allowed input values",
        "Testing only the middle values",
        "Random guessing",
        "Testing the user interface colors"
      ],
      correctIndex: 0,
      explanation: "Many bugs happen at boundaries. This technique tests values just above and below the allowed limits."
    },
    {
      id: 10,
      category: "fundamentals",
      text: "When you find a bug, what should you record in a bug report?",
      options: [
        "Only the title",
        "Steps to reproduce, expected result, actual result, and severity",
        "Your personal opinion of the developer",
        "A screenshot of your desktop"
      ],
      correctIndex: 1,
      explanation: "A good bug report tells developers exactly how to see the bug and what should have happened instead."
    },
    // ================= BANKING QA (11-20) =================
    {
      id: 11,
      category: "banking",
      text: "You are testing a bank transfer. Which is the MOST important thing to verify?",
      options: [
        "The button color is blue",
        "The correct amount moves between the right accounts",
        "The page loads quickly",
        "There is a logo on the screen"
      ],
      correctIndex: 1,
      explanation: "For money apps, correctness is critical. Wrong amounts or wrong accounts would be a serious bug."
    },
    {
      id: 12,
      category: "banking",
      text: "What is a key security concern when testing a banking app?",
      options: [
        "That it uses the brand color",
        "That only the right user can see their own account",
        "That it has many buttons",
        "That the logo is animated"
      ],
      correctIndex: 1,
      explanation: "A banking app must protect each user's data. One user must never be able to see another user's balance."
    },
    {
      id: 13,
      category: "banking",
      text: "A savings account pays 2% interest per year on a balance of $1,000. What is the interest for one year?",
      options: ["$2", "$20", "$200", "$1,000"],
      correctIndex: 1,
      explanation: "2% of $1,000 = $20. Testing math like this catches calculation bugs."
    },
    {
      id: 14,
      category: "banking",
      text: "What does PCI DSS relate to in banking?",
      options: [
        "The color scheme of the app",
        "The security standard for handling card payments",
        "The font used in the app",
        "The speed of transfers"
      ],
      correctIndex: 1,
      explanation: "PCI DSS is a security standard that protects credit/debit card data during payments."
    },
    {
      id: 15,
      category: "banking",
      text: "A user enters $0.00 as a transfer amount. What should the app do?",
      options: [
        "Accept it silently",
        "Reject it with a clear error message",
        "Convert it to $1.00",
        "Send the transfer anyway"
      ],
      correctIndex: 1,
      explanation: "Zero or negative amounts should be rejected with a helpful message - not silently accepted or changed."
    },
    {
      id: 16,
      category: "banking",
      text: "What is the purpose of two-factor authentication (2FA)?",
      options: [
        "To make login slower",
        "To add a second proof of identity for extra security",
        "To show a second logo",
        "To duplicate the password"
      ],
      correctIndex: 1,
      explanation: "2FA asks for a second factor (like a code from your phone) in addition to the password, making accounts safer."
    },
    {
      id: 17,
      category: "banking",
      text: "You deposit $500 and then withdraw $200. What should your balance be?",
      options: ["$200", "$300", "$500", "$700"],
      correctIndex: 1,
      explanation: "$500 - $200 = $300. Simple math bugs like this are common and important to catch."
    },
    {
      id: 18,
      category: "banking",
      text: "When testing currency conversion, which is MOST important?",
      options: [
        "The currency symbol is pretty",
        "The converted amount is calculated correctly",
        "The app has many colors",
        "The rates are the same every day"
      ],
      correctIndex: 1,
      explanation: "Conversion math must be correct. Wrong conversions could cost users real money."
    },
    {
      id: 19,
      category: "banking",
      text: "What is an 'overdraft'?",
      options: [
        "A free gift from the bank",
        "When you spend more money than you have",
        "A type of password",
        "A reward points system"
      ],
      correctIndex: 1,
      explanation: "An overdraft happens when an account goes below zero. Tests should check how the app handles this."
    },
    {
      id: 20,
      category: "banking",
      text: "A user refreshes the transaction history page. What should happen?",
      options: [
        "The history disappears",
        "The same, correct transactions are shown again",
        "A new random balance appears",
        "The app closes"
      ],
      correctIndex: 1,
      explanation: "Data should be consistent. Refreshing should show the same correct records, not lose or change them."
    },
    // ================= HEALTHCARE QA (21-30) =================
    {
      id: 21,
      category: "healthcare",
      text: "What does HIPAA relate to in healthcare software?",
      options: [
        "The app's color scheme",
        "The privacy and security of patient health information",
        "The speed of the app",
        "The font size"
      ],
      correctIndex: 1,
      explanation: "HIPAA protects patients' private health information. Health apps must keep it confidential."
    },
    {
      id: 22,
      category: "healthcare",
      text: "When testing patient records, what is MOST important?",
      options: [
        "The records are accurate and match the real patient",
        "The page background is dark",
        "There are many buttons",
        "The logo is animated"
      ],
      correctIndex: 0,
      explanation: "In healthcare, accuracy is critical. Showing the wrong record for a patient is a serious safety bug."
    },
    {
      id: 23,
      category: "healthcare",
      text: "A medication should be given at a dose of 5 mg. The system shows 50 mg. This is a bug of...",
      options: ["Low importance", "High severity - it could harm a patient", "No importance", "Only cosmetic"],
      correctIndex: 1,
      explanation: "Wrong medication doses can be dangerous. This is a high-severity, safety-critical bug."
    },
    {
      id: 24,
      category: "healthcare",
      text: "Why is patient safety the #1 focus in healthcare QA?",
      options: [
        "So the app looks good",
        "Because mistakes can hurt or harm people",
        "To save battery",
        "To make the app faster"
      ],
      correctIndex: 1,
      explanation: "Unlike many apps, a healthcare bug can have real, serious consequences for a person's health."
    },
    {
      id: 25,
      category: "healthcare",
      text: "You book a doctor's appointment for 3:00 PM. The system shows 3:00 AM. What type of bug is this?",
      options: [
        "Not a bug",
        "A bug - the time was entered incorrectly (AM vs PM)",
        "A color bug",
        "A font bug"
      ],
      correctIndex: 1,
      explanation: "Wrong times can cause missed appointments. AM/PM mix-ups are a real bug that should be caught."
    },
    {
      id: 26,
      category: "healthcare",
      text: "What does 'validation' mean when testing a medical device or health feature?",
      options: [
        "Making sure the colors are correct",
        "Proving the software does what it is supposed to do",
        "Deleting old data",
        "Increasing the font size"
      ],
      correctIndex: 1,
      explanation: "Validation confirms the software actually meets its requirements and works safely as intended."
    },
    {
      id: 27,
      category: "healthcare",
      text: "A lab result shows a patient's blood pressure as 180/120. What should a well-built health app do?",
      options: [
        "Ignore it",
        "Flag it as out of range so a clinician can check it",
        "Change it to a normal value",
        "Hide it from the doctor"
      ],
      correctIndex: 1,
      explanation: "Unusual results should be flagged for review, not ignored or changed by the system."
    },
    {
      id: 28,
      category: "healthcare",
      text: "Why is testing insurance claims in healthcare apps important?",
      options: [
        "To make the claims page colorful",
        "Because wrong claims affect payments and can delay patient care",
        "To add more buttons",
        "It is not important"
      ],
      correctIndex: 1,
      explanation: "Claim errors can mean a patient's treatment isn't covered or paid for, so accuracy matters a lot."
    },
    {
      id: 29,
      category: "healthcare",
      text: "When patient data is shared between systems, what should QA verify FIRST?",
      options: [
        "The data is transferred securely and only to the right place",
        "The screens have nice graphics",
        "The loading spinner is purple",
        "The app has sound effects"
      ],
      correctIndex: 0,
      explanation: "Privacy and security come first. Data must be protected and sent only where it's allowed."
    },
    {
      id: 30,
      category: "healthcare",
      text: "A patient's allergy information is updated from 'none' to 'peanuts'. What should happen next?",
      options: [
        "The old information stays forever",
        "The new allergy shows correctly and any related alerts update",
        "The record is deleted",
        "Nothing changes"
      ],
      correctIndex: 1,
      explanation: "Updated medical info must display correctly and trigger related alerts, like a warning before food is ordered."
    }
  ];
  function questionsForCategory(category) {
    return QUESTIONS.filter((q) => q.category === category);
  }

  // ts/xp.ts
  var XP = {
    FIRST_TRY: 10,
    // correct answer, no wrong guess before it
    RETRY: 5,
    // correct answer, but after a wrong guess
    NONE: 0
    // no XP (already learned this question)
  };
  var LEVELS = [
    { xp: 0, title: "Trainee Detective" },
    { xp: 100, title: "Junior Detective" },
    { xp: 250, title: "Detective" },
    { xp: 450, title: "Senior Detective" },
    { xp: 700, title: "Chief Inspector" },
    { xp: 1e3, title: "Deputy Director" },
    { xp: 1400, title: "Director of QA" },
    { xp: 1900, title: "Grand Master Detective" },
    { xp: 2500, title: "Legendary Detective" }
  ];
  function getLevelInfo(totalXp) {
    let number = 1;
    for (let i = 0; i < LEVELS.length; i++) {
      if (totalXp >= LEVELS[i].xp) {
        number = i + 1;
      } else {
        break;
      }
    }
    const current = LEVELS[number - 1];
    const next = LEVELS[number];
    let progress = 1;
    let xpForNext = 0;
    if (next) {
      xpForNext = next.xp;
      const span = next.xp - current.xp;
      const have = totalXp - current.xp;
      progress = Math.min(1, Math.max(0, have / span));
    }
    return { number, title: current.title, xpForNext, progress };
  }

  // ts/badges.ts
  var ALL_BADGES = [
    {
      id: "first-steps",
      name: "First Steps",
      description: "Answer your first question correctly",
      icon: "\u{1F423}"
    },
    {
      id: "case-cracker",
      name: "Case Cracker",
      description: "Finish your first full case",
      icon: "\u{1F5C2}\uFE0F"
    },
    {
      id: "perfect-run",
      name: "Perfect Run",
      description: "Finish a case with every answer right on the first try",
      icon: "\u{1F4AF}"
    },
    {
      id: "fundamentals-guru",
      name: "Fundamentals Guru",
      description: "Finish the QA Fundamentals case",
      icon: "\u{1F393}"
    },
    {
      id: "banking-brain",
      name: "Banking Brain",
      description: "Finish the Banking case",
      icon: "\u{1F3E6}"
    },
    {
      id: "health-hero",
      name: "Health Hero",
      description: "Finish the Healthcare case",
      icon: "\u{1F3E5}"
    },
    {
      id: "dedicated-detective",
      name: "Dedicated Detective",
      description: "Finish all three cases",
      icon: "\u{1F3C6}"
    },
    {
      id: "level-5",
      name: "Level 5",
      description: "Reach level 5",
      icon: "\u2B50"
    }
  ];
  function badgesEarnedFromResult(player2, result) {
    const newlyEarned = [];
    const owned = new Set(player2.earnedBadges);
    const addIfEarned = (id, earned) => {
      if (earned && !owned.has(id)) {
        const badge = ALL_BADGES.find((b) => b.id === id);
        if (badge) newlyEarned.push(badge);
      }
    };
    addIfEarned("first-steps", player2.completedQuestionIds.length > 0);
    addIfEarned("case-cracker", result.correct === result.total);
    addIfEarned(
      "perfect-run",
      result.total > 0 && result.firstTryCorrect === result.total
    );
    addIfEarned("fundamentals-guru", result.category === "fundamentals" && result.correct === result.total);
    addIfEarned("banking-brain", result.category === "banking" && result.correct === result.total);
    addIfEarned("health-hero", result.category === "healthcare" && result.correct === result.total);
    addIfEarned(
      "dedicated-detective",
      caseCompleted(player2, "fundamentals") && caseCompleted(player2, "banking") && caseCompleted(player2, "healthcare")
    );
    addIfEarned("level-5", player2.xp >= 700);
    return newlyEarned;
  }
  function caseCompleted(player2, category) {
    const ids = QUESTIONS.filter((q) => q.category === category).map((q) => q.id);
    const done = new Set(player2.completedQuestionIds);
    return ids.length > 0 && ids.every((id) => done.has(id));
  }

  // ts/sound.ts
  var audioContext = null;
  var muted = false;
  function setMuted(value) {
    muted = value;
  }
  function playSound(kind) {
    if (muted) return;
    try {
      const ctx = getContext();
      if (!ctx) return;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }
      switch (kind) {
        case "correct":
          tone(ctx, 660, 0.12, 0.08);
          setTimeout(() => tone(ctx, 880, 0.15, 0.08), 110);
          break;
        case "wrong":
          tone(ctx, 220, 0.25, 0.12);
          break;
        case "badge":
          tone(ctx, 523, 0.1, 0.07);
          setTimeout(() => tone(ctx, 659, 0.1, 0.07), 100);
          setTimeout(() => tone(ctx, 784, 0.1, 0.07), 200);
          setTimeout(() => tone(ctx, 1046, 0.2, 0.08), 300);
          break;
        case "levelup":
          tone(ctx, 392, 0.12, 0.08);
          setTimeout(() => tone(ctx, 523, 0.12, 0.08), 110);
          setTimeout(() => tone(ctx, 659, 0.12, 0.08), 220);
          setTimeout(() => tone(ctx, 784, 0.25, 0.1), 330);
          break;
      }
    } catch {
    }
  }
  function getContext() {
    try {
      if (!audioContext) {
        const Ctor = window.AudioContext ?? window.webkitAudioContext;
        if (!Ctor) return null;
        audioContext = new Ctor();
      }
      return audioContext;
    } catch {
      return null;
    }
  }
  function tone(ctx, freq, durationSec, volume) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(1e-4, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(1e-4, now + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec);
  }

  // ts/storage.ts
  var KEY = "qa-detective-save";
  function newPlayer() {
    return {
      xp: 0,
      completedQuestionIds: [],
      earnedBadges: [],
      soundOn: true
    };
  }
  function loadPlayer() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return newPlayer();
      const parsed = JSON.parse(raw);
      const fresh = newPlayer();
      return {
        xp: typeof parsed.xp === "number" ? parsed.xp : fresh.xp,
        completedQuestionIds: Array.isArray(parsed.completedQuestionIds) ? parsed.completedQuestionIds : fresh.completedQuestionIds,
        earnedBadges: Array.isArray(parsed.earnedBadges) ? parsed.earnedBadges : fresh.earnedBadges,
        soundOn: typeof parsed.soundOn === "boolean" ? parsed.soundOn : fresh.soundOn
      };
    } catch {
      return newPlayer();
    }
  }
  function savePlayer(player2) {
    try {
      localStorage.setItem(KEY, JSON.stringify(player2));
    } catch {
    }
  }
  function clearSave() {
    try {
      localStorage.removeItem(KEY);
    } catch {
    }
  }

  // ts/game.ts
  var $ = (id) => {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing element #${id}`);
    return el;
  };
  var screenHome = $("screen-home");
  var screenMap = $("screen-map");
  var screenQuiz = $("screen-quiz");
  var screenResults = $("screen-results");
  var screenProfile = $("screen-profile");
  var muteBtn = $("mute-btn");
  var muteIcon = $("mute-icon");
  var player;
  var currentCategory = null;
  var quizQuestions = [];
  var quizIndex = 0;
  var quizCorrect = 0;
  var quizFirstTry = 0;
  var quizXp = 0;
  var guessedWrongOnCurrent = false;
  var awaitingNext = false;
  var newBadges = [];
  var leveledUp = false;
  function initGame() {
    player = loadPlayer();
    setMuted(!player.soundOn);
    updateMuteIcon();
    wireButtons();
    showScreen("home");
    renderHome();
  }
  function showScreen(name) {
    screenHome.classList.toggle("hidden", name !== "home");
    screenMap.classList.toggle("hidden", name !== "map");
    screenQuiz.classList.toggle("hidden", name !== "quiz");
    screenResults.classList.toggle("hidden", name !== "results");
    screenProfile.classList.toggle("hidden", name !== "profile");
    window.scrollTo(0, 0);
  }
  function wireButtons() {
    $("btn-continue").addEventListener("click", continueGame);
    $("btn-new-game").addEventListener("click", startNewGame);
    $("btn-go-map").addEventListener("click", () => {
      renderMap();
      showScreen("map");
    });
    $("btn-go-profile").addEventListener("click", () => {
      renderProfile();
      showScreen("profile");
    });
    muteBtn.addEventListener("click", toggleMute);
    $("btn-map-home").addEventListener("click", () => {
      renderHome();
      showScreen("home");
    });
    $("btn-quit-quiz").addEventListener("click", () => {
      renderMap();
      showScreen("map");
    });
    $("btn-results-map").addEventListener("click", () => {
      renderMap();
      showScreen("map");
    });
    $("btn-results-profile").addEventListener("click", () => {
      renderProfile();
      showScreen("profile");
    });
    $("btn-profile-home").addEventListener("click", () => {
      renderHome();
      showScreen("home");
    });
  }
  function renderHome() {
    const level = getLevelInfo(player.xp);
    $("home-level").textContent = `Level ${level.number} \xB7 ${level.title}`;
    $("home-xp").textContent = `${player.xp} XP`;
    const done = new Set(player.completedQuestionIds);
    $("home-progress").textContent = `${done.size} of ${QUESTIONS.length} questions solved`;
    const anyProgress = done.size > 0;
    document.getElementById("btn-continue").disabled = !anyProgress;
    const recent = ALL_BADGES.filter((b) => player.earnedBadges.includes(b.id));
    $("home-badges").innerHTML = recent.length === 0 ? `<p class="muted">No badges yet. Finish a case to earn your first!</p>` : recent.map((b) => `<span class="badge-chip" title="${b.description}">${b.icon} ${b.name}</span>`).join("");
  }
  function continueGame() {
    const done = new Set(player.completedQuestionIds);
    if (done.size === 0) return;
    let target = "fundamentals";
    let bestScore = -1;
    for (const meta of CATEGORY_META) {
      const qs = questionsForCategory(meta.key);
      const completed = qs.filter((q) => done.has(q.id)).length;
      if (completed < qs.length && completed > bestScore) {
        bestScore = completed;
        target = meta.key;
      }
    }
    startCategory(target);
  }
  function startNewGame() {
    if (!confirm("Start a new game? This will erase all your progress.")) return;
    clearSave();
    player = newPlayerFromStorage();
    setMuted(!player.soundOn);
    updateMuteIcon();
    renderHome();
    showScreen("home");
  }
  function newPlayerFromStorage() {
    return loadPlayer();
  }
  function renderMap() {
    const list = $("map-cases");
    list.innerHTML = "";
    for (const meta of CATEGORY_META) {
      const qs = questionsForCategory(meta.key);
      const done = new Set(player.completedQuestionIds);
      const completed = qs.filter((q) => done.has(q.id)).length;
      const pct = Math.round(completed / qs.length * 100);
      const complete = completed === qs.length;
      const card = document.createElement("button");
      card.className = "case-card";
      card.innerHTML = `
      <div class="case-emoji">${meta.emoji}</div>
      <div class="case-info">
        <div class="case-title">${meta.title} ${complete ? "\u2705" : ""}</div>
        <div class="case-blurb">${meta.blurb}</div>
        <div class="case-progress">
          <div class="case-progress-bar"><div class="case-progress-fill" style="width:${pct}%"></div></div>
          <span class="case-progress-text">${completed}/${qs.length} \xB7 ${pct}%</span>
        </div>
      </div>
    `;
      card.addEventListener("click", () => startCategory(meta.key));
      list.appendChild(card);
    }
  }
  function startCategory(category) {
    currentCategory = category;
    quizQuestions = questionsForCategory(category);
    quizIndex = 0;
    quizCorrect = 0;
    quizFirstTry = 0;
    quizXp = 0;
    newBadges = [];
    leveledUp = false;
    const meta = CATEGORY_META.find((m) => m.key === category);
    $("quiz-case-title").textContent = `${meta.emoji} ${meta.title}`;
    renderQuizProgress();
    renderQuestion();
    showScreen("quiz");
  }
  function renderQuizProgress() {
    const total = quizQuestions.length;
    const current = Math.min(quizIndex + 1, total);
    $("quiz-progress-bar").style.width = `${current / total * 100}%`;
    $("quiz-progress-text").textContent = `Question ${current} of ${total}`;
  }
  function renderQuestion() {
    const q = quizQuestions[quizIndex];
    guessedWrongOnCurrent = false;
    awaitingNext = false;
    $("quiz-question").textContent = q.text;
    $("quiz-feedback").classList.add("hidden");
    $("quiz-feedback").textContent = "";
    const options = $("quiz-options");
    options.innerHTML = "";
    q.options.forEach((option, i) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = `${letters(i)}. ${option}`;
      btn.addEventListener("click", () => handleAnswer(i, btn));
      options.appendChild(btn);
    });
    renderQuizProgress();
  }
  function handleAnswer(chosenIndex, btn) {
    if (awaitingNext) return;
    const q = quizQuestions[quizIndex];
    const parent = btn.parentElement;
    const allButtons = Array.from(parent.querySelectorAll(".option-btn"));
    if (chosenIndex === q.correctIndex) {
      awaitingNext = true;
      btn.classList.add("correct");
      quizCorrect++;
      if (!guessedWrongOnCurrent) quizFirstTry++;
      const alreadyDone = player.completedQuestionIds.includes(q.id);
      const gained = alreadyDone ? XP.NONE : guessedWrongOnCurrent ? XP.RETRY : XP.FIRST_TRY;
      if (gained > 0) {
        quizXp += gained;
        player.xp += gained;
        if (!alreadyDone) player.completedQuestionIds.push(q.id);
      }
      const gainedLabel = gained > 0 ? `+${gained} XP` : "0 XP";
      playSound("correct");
      showFeedback(q, btn, `\u2705 Correct! ${gainedLabel}`, "good");
    } else {
      btn.classList.add("wrong");
      btn.disabled = true;
      guessedWrongOnCurrent = true;
      playSound("wrong");
    }
  }
  function showFeedback(q, correctBtn, message, kind) {
    const feedback = $("quiz-feedback");
    feedback.textContent = message;
    feedback.classList.remove("hidden");
    setTimeout(() => {
      feedback.textContent = `${message} \u2014 ${q.explanation}`;
    }, 650);
    setTimeout(() => {
      const btn = $("btn-next");
      btn.classList.remove("hidden");
      btn.textContent = quizIndex + 1 < quizQuestions.length ? "Next Question \u2192" : "See Results \u2192";
      btn.onclick = () => {
        btn.classList.add("hidden");
        if (quizIndex + 1 < quizQuestions.length) {
          quizIndex++;
          renderQuestion();
        } else {
          finishCategory();
        }
      };
    }, 900);
  }
  function finishCategory() {
    const levelBefore = getLevelInfo(player.xp - quizXp).number;
    const levelAfter = getLevelInfo(player.xp).number;
    leveledUp = levelAfter > levelBefore;
    const result = {
      category: currentCategory,
      correct: quizCorrect,
      total: quizQuestions.length,
      firstTryCorrect: quizFirstTry,
      xpEarned: quizXp,
      badgesEarned: [],
      leveledUp
    };
    newBadges = badgesEarnedFromResult(player, result);
    for (const b of newBadges) {
      if (!player.earnedBadges.includes(b.id)) player.earnedBadges.push(b.id);
    }
    result.badgesEarned = newBadges;
    savePlayer(player);
    renderResults(result);
    showScreen("results");
  }
  function renderResults(result) {
    const meta = CATEGORY_META.find((m) => m.key === result.category);
    const scorePct = Math.round(result.correct / result.total * 100);
    const level = getLevelInfo(player.xp);
    $("results-case").textContent = `${meta.emoji} ${meta.title} complete!`;
    $("results-score").textContent = `${result.correct}/${result.total} correct (${scorePct}%)`;
    $("results-xp").textContent = `+${result.xpEarned} XP earned`;
    const stars = scorePct === 100 ? "\u2B50\u2B50\u2B50" : scorePct >= 70 ? "\u2B50\u2B50" : scorePct >= 40 ? "\u2B50" : "\u2014";
    $("results-stars").textContent = stars;
    $("results-levelup").classList.toggle("hidden", !leveledUp);
    $("results-levelup").textContent = `\u{1F389} Level Up! You are now Level ${level.number} \u2014 ${level.title}`;
    if (leveledUp) playSound("levelup");
    const badgeBox = $("results-badges");
    if (newBadges.length === 0) {
      badgeBox.classList.add("hidden");
    } else {
      badgeBox.classList.remove("hidden");
      badgeBox.innerHTML = "<div class='results-badges-label'>New badges unlocked:</div>" + newBadges.map((b) => `<div class="badge-unlocked">${b.icon} <span>${b.name}</span></div>`).join("");
      playSound("badge");
    }
  }
  function renderProfile() {
    const level = getLevelInfo(player.xp);
    $("profile-level").textContent = `Level ${level.number} \u2014 ${level.title}`;
    $("profile-xp").textContent = `${player.xp} XP`;
    const bar = $("profile-xp-bar");
    if (level.xpForNext > 0) {
      bar.style.width = `${Math.round(level.progress * 100)}%`;
      $("profile-xp-next").textContent = `${player.xp} / ${level.xpForNext} XP to next level`;
    } else {
      bar.style.width = "100%";
      $("profile-xp-next").textContent = "Max level reached!";
    }
    const done = new Set(player.completedQuestionIds);
    const casesBox = $("profile-cases");
    casesBox.innerHTML = "";
    for (const meta of CATEGORY_META) {
      const qs = questionsForCategory(meta.key);
      const completed = qs.filter((q) => done.has(q.id)).length;
      const pct = Math.round(completed / qs.length * 100);
      const row = document.createElement("div");
      row.className = "profile-case-row";
      row.innerHTML = `
      <span class="profile-case-name">${meta.emoji} ${meta.title}</span>
      <div class="case-progress-bar"><div class="case-progress-fill" style="width:${pct}%"></div></div>
      <span class="profile-case-pct">${completed}/${qs.length} \xB7 ${pct}%</span>
    `;
      casesBox.appendChild(row);
    }
    const badgeGrid = $("profile-badges");
    badgeGrid.innerHTML = "";
    for (const b of ALL_BADGES) {
      const owned = player.earnedBadges.includes(b.id);
      const tile = document.createElement("div");
      tile.className = owned ? "badge-tile" : "badge-tile locked";
      tile.title = owned ? b.description : `Locked \u2014 ${b.description}`;
      tile.innerHTML = `
      <div class="badge-tile-icon">${owned ? b.icon : "\u{1F512}"}</div>
      <div class="badge-tile-name">${b.name}</div>
    `;
      badgeGrid.appendChild(tile);
    }
  }
  function toggleMute() {
    player.soundOn = !player.soundOn;
    setMuted(!player.soundOn);
    updateMuteIcon();
    savePlayer(player);
    if (player.soundOn) playSound("correct");
  }
  function updateMuteIcon() {
    muteIcon.textContent = player.soundOn ? "\u{1F50A}" : "\u{1F507}";
    muteBtn.setAttribute("aria-label", player.soundOn ? "Mute sound" : "Unmute sound");
  }
  function letters(i) {
    return ["A", "B", "C", "D"][i] ?? String(i + 1);
  }

  // ts/main.ts
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGame);
  } else {
    initGame();
  }
})();
