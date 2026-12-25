// ==================================
// LINGUANOVA ACADEMY
// MAIN JAVASCRIPT
// ==================================

// CHINESE PRONUNCIATION
function speakChinese(word) {
  if (!("speechSynthesis" in window)) {
    alert("Your browser does not support speech.");
    return;
  }

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(word);
  speech.lang = "zh-CN";
  speech.rate = 0.85;
  speech.pitch = 1;

  window.speechSynthesis.speak(speech);
}

// VOCABULARY SEARCH
function searchVocabulary() {
  const input = document.getElementById("vocabularySearch");
  const query = input.value.toLowerCase().trim();

  document.querySelectorAll(".word-card").forEach(card => {
    const text = card.innerText.toLowerCase();
    card.style.display = text.includes(query) ? "" : "none";
  });

  updateWordCount();
}

// CATEGORY FILTER
function filterCategory(category) {
  document.querySelectorAll(".word-card").forEach(card => {
    const match = category === "all" ||
      card.dataset.category === category;

    card.style.display = match ? "" : "none";
  });

  document.getElementById("vocabularySearch").value = "";
  updateWordCount();
}

// HSK LEVEL FILTER
function filterHSK(level) {
  document.querySelectorAll(".word-card").forEach(card => {
    card.style.display =
      card.dataset.hsk === level ? "" : "none";
  });

  document.getElementById("vocabularySearch").value = "";
  updateWordCount();
}

// UPDATE WORD COUNT
function updateWordCount() {
  const visible = [...document.querySelectorAll(".word-card")]
    .filter(card => card.style.display !== "none").length;

  document.getElementById("wordCount").textContent = visible;
}

// MARK VOCABULARY AS LEARNED
function toggleLearned(button) {
  const card = button.closest(".word-card");
  const learned = card.classList.toggle("learned");

  button.textContent = learned
    ? "✓ Learned"
    : "✓ Mark as Learned";

  updateDashboard();
}

// UPDATE DASHBOARD
function updateDashboard() {
  const cards = [...document.querySelectorAll(".word-card")];
  const learned = cards.filter(card =>
    card.classList.contains("learned")
  ).length;

  const total = cards.length;
  const percent = total ? Math.round((learned / total) * 100) : 0;

  document.getElementById("vocabularyProgress").textContent =
    learned + "/300";

  document.getElementById("overallProgress").textContent =
    percent + "%";

  document.getElementById("overallProgressBar").style.width =
    percent + "%";
}

// SPEAKING PRACTICE
const startSpeaking = document.getElementById("startSpeaking");

if (startSpeaking) {
  startSpeaking.addEventListener("click", () => {
    const Recognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!Recognition) {
      document.getElementById("speechResult").textContent =
        "Speech recognition is not supported in this browser.";
      return;
    }

    const recognition = new Recognition();
    recognition.lang = "zh-CN";
    recognition.interimResults = false;

    recognition.onresult = event => {
      document.getElementById("speechResult").textContent =
        event.results[0][0].transcript;
    };

    recognition.onerror = () => {
      document.getElementById("speechResult").textContent =
        "Please try speaking again.";
    };

    recognition.start();
    document.getElementById("speechResult").textContent =
      "Listening... Speak Chinese now.";
  });
}

// LISTENING QUIZ
document.querySelectorAll(".answer-option").forEach(button => {
  button.addEventListener("click", () => {
    const result = document.getElementById("listeningResult");

    if (button.dataset.answer === "Hello") {
      result.textContent = "✓ Correct! 你好 means Hello.";
    } else {
      result.textContent = "✗ Try again! Listen carefully.";
    }
  });
});

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const mainMenu = document.getElementById("mainMenu");

if (menuToggle && mainMenu) {
  menuToggle.addEventListener("click", () => {
    mainMenu.classList.toggle("active");
  });

  mainMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainMenu.classList.remove("active");
    });
  });
}

// INITIALIZE
document.addEventListener("DOMContentLoaded", () => {
  updateWordCount();
  updateDashboard();
});

