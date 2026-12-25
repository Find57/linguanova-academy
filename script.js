
/* LINGUANOVA INTERACTIVE SYSTEM */

const menuToggle = document.getElementById("menuToggle");
const mainMenu = document.getElementById("mainMenu");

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

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.15 });

sections.forEach(section => {
  revealObserver.observe(section);
});

function speakChinese(text) {
  if (!("speechSynthesis" in window)) {
    alert("Voice is not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);

  speech.lang = "zh-CN";
  speech.rate = 0.8;
  speech.pitch = 1;

  const voices = window.speechSynthesis.getVoices();

  const chineseVoice = voices.find(voice =>
    voice.lang.toLowerCase().startsWith("zh")
  );

  if (chineseVoice) {
    speech.voice = chineseVoice;
  }

  window.speechSynthesis.speak(speech);
}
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
      recognition.start();
    });

    recognition.onresult = (event) => {
      const result = event.results[0][0].transcript;
      speechResult.textContent = "You said: " + result;
    };

    recognition.onend = () => {
      startSpeaking.textContent = "🎤 Start Speaking";
    };

    recognition.onerror = (event) => {
      speechResult.textContent =
        "Microphone error: " + event.error;
      startSpeaking.textContent = "🎤 Start Speaking";
    };
  }
}

const answerOptions = document.querySelectorAll(".answer-option");
const listeningResult = document.getElementById("listeningResult");

answerOptions.forEach(option => {
  option.addEventListener("click", () => {
    if (option.dataset.answer === "Hello") {
      listeningResult.textContent = "✓ Correct! 你好 means Hello.";
      listeningResult.style.color = "#36d6a0";
    } else {
      listeningResult.textContent = "✗ Try again! Listen carefully.";
      listeningResult.style.color = "#ff7185";
    }
  });
});
function speakChinese(word) {
  const speech = new SpeechSynthesisUtterance(word);

  speech.lang = "zh-CN";
  speech.rate = 0.8;
  speech.pitch = 1;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}
function searchVocabulary() {
  const input = document.getElementById("vocabularySearch");
  const filter = input.value.toLowerCase();

  const cards = document.querySelectorAll(".word-card");

  cards.forEach(card => {
    const content = card.textContent.toLowerCase();

    card.style.display = content.includes(filter)
      ? ""
      : "none";
  });
  updateWordCount();
}
function filterCategory(category) {
  const cards = document.querySelectorAll(".word-card");

  cards.forEach(card => {
    const cardCategory = card.dataset.category;

    if (category === "all" || cardCategory === category) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });

  document.getElementById("vocabularySearch").value = "";
  updateWordCount();
}
function updateWordCount() {
  const cards = document.querySelectorAll(".word-card");
  const visibleCards = [...cards].filter(card =>
    card.style.display !== "none"
  );

  document.getElementById("wordCount").textContent =
    visibleCards.length;
}
function filterHSK(level) {
  const cards = document.querySelectorAll(".word-card");

  cards.forEach(card => {
    card.style.display =
      card.dataset.hsk === level ? "" : "none";
  });

  document.getElementById("vocabularySearch").value = "";

  updateWordCount();
}
