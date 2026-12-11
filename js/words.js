
/* =====================================
   FUNFINITY - WORD WIZARD
===================================== */

const wordQuestions = [
    {
        emoji: "🍎",
        clue: "A fruit that keeps the doctor away!",
        answer: "APPLE",
        options: ["APPLE", "MANGO", "GRAPES", "BANANA"]
    },
    {
        emoji: "🦁",
        clue: "The king of the jungle!",
        answer: "LION",
        options: ["TIGER", "LION", "BEAR", "ZEBRA"]
    },
    {
        emoji: "🌈",
        clue: "You can see this after the rain!",
        answer: "RAINBOW",
        options: ["CLOUD", "SUNSHINE", "RAINBOW", "STAR"]
    },
    {
        emoji: "🐘",
        clue: "A huge animal with a long trunk!",
        answer: "ELEPHANT",
        options: ["GIRAFFE", "MONKEY", "ELEPHANT", "HORSE"]
    },
    {
        emoji: "🌻",
        clue: "A beautiful yellow flower!",
        answer: "SUNFLOWER",
        options: ["ROSE", "TULIP", "LILY", "SUNFLOWER"]
    },
    {
        emoji: "🚀",
        clue: "A vehicle that travels into space!",
        answer: "ROCKET",
        options: ["CAR", "ROCKET", "TRAIN", "SHIP"]
    },
    {
        emoji: "🦋",
        clue: "A colorful insect with beautiful wings!",
        answer: "BUTTERFLY",
        options: ["BUTTERFLY", "BEE", "ANT", "SPIDER"]
    },
    {
        emoji: "🍕",
        clue: "A popular Italian food!",
        answer: "PIZZA",
        options: ["BURGER", "PIZZA", "CAKE", "SANDWICH"]
    },
    {
        emoji: "🌙",
        clue: "You can see this shining at night!",
        answer: "MOON",
        options: ["SUN", "CLOUD", "MOON", "RAIN"]
    },
    {
        emoji: "🐬",
        clue: "A smart animal that lives in the ocean!",
        answer: "DOLPHIN",
        options: ["SHARK", "WHALE", "DOLPHIN", "OCTOPUS"]
    }
];

let wordIndex = 0;
let wordScore = 0;
let wordAnswered = false;

function startWordGame() {
    wordIndex = 0;
    wordScore = 0;
    showWordQuestion();
}

function showWordQuestion() {
    const content = document.getElementById("game-content");

    if (wordIndex >= wordQuestions.length) {
        showWordResult();
        return;
    }

    wordAnswered = false;

    const question = wordQuestions[wordIndex];

    content.innerHTML = `
        <div class="word-stats">
            <span>⭐ Score: ${wordScore}</span>
            <span>📝 Question: ${wordIndex + 1}/10</span>
        </div>

        <div class="word-emoji">${question.emoji}</div>

        <h3 class="word-clue">${question.clue}</h3>

        <div class="word-options">
            ${question.options.map(option => `
                <button class="word-option"
                    onclick="checkWordAnswer('${option}', this)">
                    ${option}
                </button>
            `).join("")}
        </div>

        <p id="word-feedback">Choose the correct word! ✨</p>

        <button id="word-next" class="math-next"
            onclick="nextWordQuestion()" style="display:none;">
            Next Question ➡️
        </button>
    `;
}

function checkWordAnswer(selected, button) {
    if (wordAnswered) return;

    wordAnswered = true;

    const question = wordQuestions[wordIndex];
    const feedback = document.getElementById("word-feedback");

    document.querySelectorAll(".word-option").forEach(option => {
        option.disabled = true;

        if (option.textContent.trim() === question.answer) {
            option.classList.add("word-correct");
        }
    });

    if (selected === question.answer) {
        wordScore += 10;
        feedback.textContent = "🎉 Amazing! That's correct!";
        feedback.style.color = "#20A66A";
    } else {
        button.classList.add("word-wrong");
        feedback.textContent = `Good try! The correct answer is ${question.answer}.`;
        feedback.style.color = "#E05252";
    }

    document.querySelector(".word-stats").innerHTML = `
        <span>⭐ Score: ${wordScore}</span>
        <span>📝 Question: ${wordIndex + 1}/10</span>
    `;

    document.getElementById("word-next").style.display = "inline-block";
}

function nextWordQuestion() {
    wordIndex++;
    showWordQuestion();
}

function showWordResult() {
    const content = document.getElementById("game-content");

    content.innerHTML = `
        <div class="word-result">
            <div style="font-size:65px;">🏆</div>
            <h2>Word Wizard Completed!</h2>
            <h3>You scored ${wordScore}/100!</h3>
            <p>${wordScore >= 80
                ? "Fantastic! You're a Word Wizard! 🌟"
                : "Great effort! Keep learning and growing! 💖"}
            </p>
            <button class="math-next" onclick="startWordGame()">
                🔄 Play Again
            </button>
        </div>
    `;
}
