document.addEventListener("DOMContentLoaded", function () {

  // Mobile menu button
  const menuToggle = document.getElementById("menuToggle");
  const courses = document.getElementById("courses");

  if (menuToggle && courses) {
    menuToggle.addEventListener("click", function () {
      courses.scrollIntoView({
        behavior: "smooth"
      });
    });
  }

  // Update copyright year
  const footer = document.querySelector("footer");

  if (footer) {
    footer.innerHTML =
      "© " + new Date().getFullYear() +
      " LinguaNova Academy. All Rights Reserved.";
  }

});

// LINGUANOVA TRANSLATION ENGINE

const translateBtn = document.getElementById("translateButton");

if (translateBtn) {
  translateBtn.addEventListener("click", async () => {
    const source = document.getElementById("sourceLanguage").value;
    const target = document.getElementById("targetLanguage").value;
    const input = document.getElementById("sourceText").value.trim();
    const output = document.getElementById("translationResult");

    if (!input) {
      output.textContent = "Please enter some text first.";
      return;
    }

    if (source === target) {
      output.textContent = input;
      return;
    }

    output.textContent = "Translating...";

    try {
      const url = "https://api.mymemory.translated.net/get?q="
        + encodeURIComponent(input)
        + "&langpair="
        + source + "|" + target;

      const response = await fetch(url);
      const data = await response.json();

      if (data.responseStatus === 200) {
        output.textContent = data.responseData.translatedText;
      } else {
        output.textContent = "Translation unavailable. Please try again.";
      }
    } catch (error) {
      output.textContent = "Connection error. Please try again.";
    }
  });
}

// LANGUAGE SWAP FUNCTION

const swapBtn = document.getElementById("swapLanguages");

if (swapBtn) {
  swapBtn.addEventListener("click", () => {
    const source = document.getElementById("sourceLanguage");
    const target = document.getElementById("targetLanguage");

    const previousSource = source.value;

    source.value = target.value;
    target.value = previousSource;

    const input = document.getElementById("sourceText");
    const output = document.getElementById("translationResult");

    input.value = output.textContent === "Your translation will appear here."
      ? input.value
      : output.textContent;

    output.textContent = "Your translation will appear here.";
  });
}

