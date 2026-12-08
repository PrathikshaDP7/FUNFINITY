// =====================================
// FUNFINITY - MAIN JAVASCRIPT
// =====================================

// Open selected game

function startGame(game) {

    const gameArea = document.getElementById("game-play-area");
    const gameTitle = document.getElementById("game-title");

    const games = {
        math: "🧮 Math Adventure",
        memory: "🧠 Memory Match",
        words: "🔤 Word Wizard",
        puzzle: "🧩 Puzzle Planet",
        rewards: "🏆 Rewards & Progress"
    };

    gameTitle.textContent = games[game];

    gameArea.style.display = "block";

    gameArea.scrollIntoView({
        behavior: "smooth"
    });

 if (game === "math") {
    startMathGame();
} else if (game === "memory") {
    startMemoryGame();
} else {
    // existing code
}
}


// Close selected game
function closeGame() {

    const gameArea = document.getElementById("game-play-area");

    gameArea.style.display = "none";

}

/* =====================================
   FUNFINITY - MATH ADVENTURE
===================================== */

let mathScore = 0;
let mathQuestion = 0;
let correctAnswer = 0;
let mathAnswered = false;

function startMathGame() {

    mathScore = 0;
    mathQuestion = 0;

    showMathQuestion();
}

function showMathQuestion() {

    const content = document.getElementById("game-content");

    if (mathQuestion >= 10) {
        showMathResult();
        return;
    }

    mathAnswered = false;

    const operations = ["+", "-"];
    const operation = operations[Math.floor(Math.random() * 2)];

    let num1 = Math.floor(Math.random() * 20) + 1;
    let num2 = Math.floor(Math.random() * 20) + 1;

    if (operation === "-" && num2 > num1) {
        [num1, num2] = [num2, num1];
    }

    correctAnswer = operation === "+"
        ? num1 + num2
        : num1 - num2;

    let options = [correctAnswer];

    while (options.length < 4) {

        let wrongAnswer = correctAnswer +
            Math.floor(Math.random() * 11) - 5;

        if (
            wrongAnswer !== correctAnswer &&
            wrongAnswer >= 0 &&
            !options.includes(wrongAnswer)
        ) {
            options.push(wrongAnswer);
        }
    }

    options.sort(() => Math.random() - 0.5);

    content.innerHTML = `
        <h3>Question ${mathQuestion + 1} / 10</h3>

        <h2 class="math-score">
            ⭐ Score: ${mathScore}
        </h2>

        <div class="math-question">
            ${num1} ${operation} ${num2} = ?
        </div>

        <div class="math-options">
            ${options.map(option => `
                <button class="math-option"
                    onclick="checkMathAnswer(${option}, this)">
                    ${option}
                </button>
            `).join("")}
        </div>

        <p id="math-feedback"></p>

        <button class="math-next"
            id="math-next"
            onclick="nextMathQuestion()"
            disabled>
            Next Question →
        </button>
    `;
}

function checkMathAnswer(answer, button) {

    if (mathAnswered) return;

    mathAnswered = true;

    const feedback = document.getElementById("math-feedback");
    const nextButton = document.getElementById("math-next");

    const buttons = document.querySelectorAll(".math-option");

    buttons.forEach(btn => btn.disabled = true);

    if (answer === correctAnswer) {

        mathScore += 10;

        button.classList.add("correct-answer");

        feedback.textContent = "🎉 Awesome! Correct answer!";

    } else {

        button.classList.add("wrong-answer");

        feedback.textContent =
            `Oops! The correct answer is ${correctAnswer}. Keep trying!`;

    }

    nextButton.disabled = false;
}

function nextMathQuestion() {

    if (!mathAnswered) return;

    mathQuestion++;

    showMathQuestion();
}

function showMathResult() {

    const content = document.getElementById("game-content");

    content.innerHTML = `
        <h2>🎉 Adventure Completed!</h2>

        <div class="math-result">
            ⭐ ${mathScore} / 100
        </div>

        <p>
            ${mathScore >= 80
                ? "Amazing! You are a Math Superstar! 🌟"
                : mathScore >= 50
                ? "Great effort! Keep learning! 💜"
                : "Good try! Practice makes progress! 🚀"}
        </p>

        <button class="math-next"
            onclick="startMathGame()">
            🔄 Play Again
        </button>
    `;
}


/* =====================================
   FUNFINITY - MEMORY MATCH
===================================== */

let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;
let memoryMoves = 0;
let memoryLocked = false;
let memoryTimer = null;
let memorySeconds = 0;

const memoryEmojis = [
    "🦁", "🐼", "🐸",
    "🦊", "🐵", "🐯"
];

function startMemoryGame() {

    clearInterval(memoryTimer);

    memoryCards = [...memoryEmojis, ...memoryEmojis]
        .sort(() => Math.random() - 0.5);

    flippedCards = [];
    matchedPairs = 0;
    memoryMoves = 0;
    memoryLocked = false;
    memorySeconds = 0;

    renderMemoryGame();
    startMemoryTimer();
}

function renderMemoryGame() {

    const content = document.getElementById("game-content");

    content.innerHTML = `
        <div class="memory-stats">
            <div>⭐ Pairs: <span id="memory-pairs">0</span>/6</div>
            <div>🎯 Moves: <span id="memory-moves">0</span></div>
            <div>⏱️ Time: <span id="memory-time">0</span>s</div>
        </div>

        <div class="memory-grid">
            ${memoryCards.map((emoji, index) => `
                <button
                    class="memory-card"
                    id="memory-card-${index}"
                    onclick="flipMemoryCard(${index})">
                    ❓
                </button>
            `).join("")}
        </div>

        <p id="memory-feedback">Find all matching pairs!</p>

        <button class="math-next" onclick="startMemoryGame()">
            🔄 Restart Game
        </button>
    `;
}

function startMemoryTimer() {

    memoryTimer = setInterval(() => {

        memorySeconds++;

        const timer = document.getElementById("memory-time");

        if (timer) {
            timer.textContent = memorySeconds;
        }

    }, 1000);
}

function flipMemoryCard(index) {

    if (memoryLocked || flippedCards.includes(index)) {
        return;
    }

    const card = document.getElementById(`memory-card-${index}`);

    if (card.disabled) return;

    card.textContent = memoryCards[index];
    card.classList.add("flipped");
    flippedCards.push(index);

    if (flippedCards.length === 2) {

        memoryMoves++;

        document.getElementById("memory-moves").textContent =
            memoryMoves;

        const [first, second] = flippedCards;

        if (memoryCards[first] === memoryCards[second]) {

            matchedPairs++;

            document.getElementById("memory-pairs").textContent =
                matchedPairs;

            document.getElementById(`memory-card-${first}`)
                .classList.add("matched");

            document.getElementById(`memory-card-${second}`)
                .classList.add("matched");

            flippedCards = [];

            if (matchedPairs === 6) {
                finishMemoryGame();
            }

        } else {

            memoryLocked = true;

            setTimeout(() => {

                [first, second].forEach(i => {

                    const currentCard =
                        document.getElementById(`memory-card-${i}`);

                    currentCard.textContent = "❓";
                    currentCard.classList.remove("flipped");

                });

                flippedCards = [];
                memoryLocked = false;

            }, 900);
        }
    }
}

function finishMemoryGame() {

    clearInterval(memoryTimer);

    const content = document.getElementById("game-content");

    content.innerHTML = `
        <h2>🎉 You Won!</h2>

        <div class="memory-result">🏆</div>

        <h3>All 6 pairs matched!</h3>

        <p>Moves: ${memoryMoves}</p>

        <p>Time: ${memorySeconds} seconds</p>

        <button class="math-next" onclick="startMemoryGame()">
            🔄 Play Again
        </button>
    `;
}