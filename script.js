const typingText = document.querySelector(".typing-text p"),
  inpField = document.querySelector(".wrapper .input-field"),
  tryAgainBtn = document.querySelector(".content button"),
  timeTag = document.querySelector(".time span b"),
  mistakeTag = document.querySelector(".mistake span"),
  wpmTag = document.querySelector(".wpm span"),
  accuracyTag = document.querySelector(".accuracy span"),
  durationSelect = document.getElementById("duration");

let timer,
  maxTime = durationSelect.value, // Set initial maxTime with the selected duration
  timeLeft = maxTime,
  charIndex = mistakes = isTyping = correctChars = 0;

// Function to load a random paragraph for typing
function loadParagraph() {
  const ranIndex = Math.floor(Math.random() * paragraphs.length);
  typingText.innerHTML = "";
  paragraphs[ranIndex].split("").forEach((char) => {
    let span = `<span>${char}</span>`;
    typingText.innerHTML += span;
  });
  typingText.querySelectorAll("span")[0].classList.add("active");
  document.addEventListener("keydown", () => inpField.focus());
  typingText.addEventListener("click", () => inpField.focus());
}

// Function to initialize typing and handle typing logic
function initTyping() {
  let characters = typingText.querySelectorAll("span");
  let typedChar = inpField.value.split("")[charIndex];
  if (charIndex < characters.length - 1 && timeLeft > 0) {
    if (!isTyping) {
      timer = setInterval(initTimer, 1000);
      isTyping = true;
    }
    if (typedChar == null) {
      if (charIndex > 0) {
        charIndex--;
        if (characters[charIndex].classList.contains("incorrect")) {
          mistakes--;
        }
        characters[charIndex].classList.remove("correct", "incorrect");
      }
    } else {
      if (characters[charIndex].innerText == typedChar) {
        characters[charIndex].classList.add("correct");
        correctChars++;
      } else {
        mistakes++;
        characters[charIndex].classList.add("incorrect");
      }
      charIndex++;
    }
    characters.forEach((span) => span.classList.remove("active"));
    characters[charIndex].classList.add("active");

    let typedChars = charIndex - mistakes;
    let totalChars = typedChars + mistakes;
    let wpm = Math.round((typedChars / 5) / (maxTime - timeLeft) * 60);
    let accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;

    wpmTag.innerText = wpm;
    mistakeTag.innerText = mistakes;
    accuracyTag.innerText = accuracy + "%";
  } else {
    clearInterval(timer);
    inpField.value = "";
  }
}

// Function to initialize and update the timer
function initTimer() {
  if (timeLeft > 0) {
    timeLeft--;
    timeTag.innerText = timeLeft;
  } else {
    clearInterval(timer);
    // Additional logic when time's up
  }
}

// Function to reset the game
function resetGame() {
  loadParagraph();
  clearInterval(timer);
  maxTime = durationSelect.value; // Update maxTime with the selected duration
  timeLeft = maxTime;
  charIndex = mistakes = isTyping = correctChars = 0;
  inpField.value = "";
  timeTag.innerText = timeLeft;
  wpmTag.innerText = 0;
  mistakeTag.innerText = 0;
  accuracyTag.innerText = "100%";
}

// Load initial paragraph and attach event listeners
loadParagraph();
inpField.addEventListener("input", initTyping);
tryAgainBtn.addEventListener("click", resetGame);

// Update timer when duration is changed
durationSelect.addEventListener("change", function() {
  maxTime = durationSelect.value;
  timeLeft = maxTime;
  timeTag.innerText = timeLeft;
  // Reset WPM, mistakes, and accuracy when duration changes
  wpmTag.innerText = 0;
  mistakeTag.innerText = 0;
  accuracyTag.innerText = "100%";
});
