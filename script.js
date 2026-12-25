
/* LINGUANOVA INTERACTIVE SYSTEM */

/* MOBILE MENU */

const menuToggle = document.getElementById("menuToggle");
const mainMenu = document.getElementById("mainMenu");

if (menuToggle && mainMenu) {
  menuToggle.addEventListener("click", () => {
    mainMenu.classList.toggle("active");
    menuToggle.textContent =
      mainMenu.classList.contains("active") ? "✕" : "☰";
  });

  document.querySelectorAll("#mainMenu a").forEach(link => {
    link.addEventListener("click", () => {
      mainMenu.classList.remove("active");
      menuToggle.textContent = "☰";
    });
  });
}

/* HERO ANIMATION */

const heroSymbol = document.querySelector(".hero-symbol");

if (heroSymbol) {
  heroSymbol.addEventListener("click", () => {
    heroSymbol.style.transform = "rotateY(360deg)";
    setTimeout(() => {
      heroSymbol.style.transform = "";
    }, 800);
  });
}

/* SCROLL REVEAL */

const sections = document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.15 });

  sections.forEach(section => revealObserver.observe(section));
}

/* CHINESE PRONUNCIATION */

function speakChinese(word) {
  if (!("speechSynthesis" in window)) {
    alert("Voice is not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(word);
  speech.lang = "zh-CN";
  speech.rate = 0.8;
  speech.pitch = 1;

  const voices = window.speechSynthesis.getVoices();
  const chineseVoice = voices.find(voice =>
    voice.lang.toLowerCase().startsWith("zh")
  );

  if (chineseVoice) speech.voice = chineseVoice;

  window.speechSynthesis.speak(speech);
}

/* VOCABULARY FILTER SYSTEM */

let selectedCategory = "all";
let selectedHSK = "all";

function applyVocabularyFilters() {
  const searchInput = document.getElementById("vocabularySearch");
  const searchText = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

  const cards = document.querySelectorAll(".word-card");

  cards.forEach(card => {
    const content = card.textContent.toLowerCase();

    const categoryMatch =
      selectedCategory === "all" ||
      card.dataset.category === selectedCategory;

    const hskMatch =
      selectedHSK === "all" ||
      card.dataset.hsk === selectedHSK;

    const searchMatch = content.includes(searchText);

    card.style.display =
      categoryMatch && hskMatch && searchMatch ? "" : "none";
  });

  updateWordCount();
}

function searchVocabulary() {
  applyVocabularyFilters();
}

function filterCategory(category) {
  selectedCategory = category;
  applyVocabularyFilters();
}

function filterHSK(level) {
  selectedHSK = level;

  document.querySelectorAll(".hsk-btn").forEach(button => {
    const buttonLevel = button.textContent.trim();

    button.classList.toggle(
      "active",
      buttonLevel === (level === "all" ? "All Levels" : level)
    );
  });

  applyVocabularyFilters();
}

/* VOCABULARY COUNTER */

function updateWordCount() {
  const cards = document.querySelectorAll(".word-card");

  const visibleCards = [...cards].filter(card =>
    card.style.display !== "none"
  );

  const counter = document.getElementById("wordCount");

  if (counter) {
    counter.textContent = visibleCards.length;
  }
}

/* SPEAKING PRACTICE */

const startSpeaking = document.getElementById("startSpeaking");
const speechResult = document.getElementById("speechResult");

if (startSpeaking && speechResult) {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    startSpeaking.disabled = true;
    speechResult.textContent =
      "Speech recognition is not supported in this browser.";
  } else {
    const recognition = new SpeechRecognition();

    recognition.lang = "zh-CN";
    recognition.continuous = false;
    recognition.interimResults = true;

    startSpeaking.addEventListener("click", () => {
      speechResult.textContent = "Listening... Speak Chinese now.";
      startSpeaking.textContent = "🎤 Listening...";

      try {
        recognition.start();
      } catch (error) {
        speechResult.textContent = "Please try again.";
      }
    });

    recognition.onresult = event => {
      const result = event.results[0][0].transcript;
      speechResult.textContent = "You said: " + result;
    };

    recognition.onend = () => {
      startSpeaking.textContent = "🎤 Start Speaking";
    };

    recognition.onerror = event => {
      speechResult.textContent =
        "Microphone error: " + event.error;
      startSpeaking.textContent = "🎤 Start Speaking";
    };
  }
}

/* LISTENING QUIZ */

const answerOptions = document.querySelectorAll(".answer-option");
const listeningResult = document.getElementById("listeningResult");

answerOptions.forEach(option => {
  option.addEventListener("click", () => {
    if (!listeningResult) return;

    if (option.dataset.answer === "Hello") {
      listeningResult.textContent =
        "✓ Correct! 你好 means Hello.";
      listeningResult.style.color = "#36d6a0";
    } else {
      listeningResult.textContent =
        "✗ Try again! Listen carefully.";
      listeningResult.style.color = "#ff7185";
    }
  });
});

/* INITIALIZE VOCABULARY */

document.addEventListener("DOMContentLoaded", () => {
  applyVocabularyFilters();
  filterHSK("all");
});

/* HSK 1 DASHBOARD PROGRESS */

function updateHSK1Dashboard() {
  const totalVocabulary = 300;
  const totalCharacters = 246;
  const totalGrammar = 70;

  const completedVocabulary = document.querySelectorAll(
    '.word-card[data-hsk="HSK 1"].learned'
  ).length;

  const completedCharacters = 0;
  const completedGrammar = 0;
  const completedPractice = 0;

  const vocabularyPercent =
    (completedVocabulary / totalVocabulary) * 100;

  const characterPercent =
    (completedCharacters / totalCharacters) * 100;

  const grammarPercent =
    (completedGrammar / totalGrammar) * 100;

  const overall = Math.round(
    (vocabularyPercent + characterPercent + grammarPercent) / 3
  );

  document.getElementById("vocabularyProgress").textContent =
    completedVocabulary + "/" + totalVocabulary;

  document.getElementById("characterProgress").textContent =
    completedCharacters + "/" + totalCharacters;

  document.getElementById("grammarProgress").textContent =
    completedGrammar + "/" + totalGrammar;

  document.getElementById("practiceProgress").textContent =
    completedPractice;

  document.getElementById("overallProgress").textContent =
    overall + "%";

  document.getElementById("overallProgressBar").style.width =
    overall + "%";
}

document.addEventListener("DOMContentLoaded", () => {
  updateHSK1Dashboard();
});

