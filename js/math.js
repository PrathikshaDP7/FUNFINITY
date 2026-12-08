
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
