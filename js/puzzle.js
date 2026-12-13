
/* =====================================
   FUNFINITY - PUZZLE PLANET
===================================== */

let puzzleNumbers = [];
let puzzleMoves = 0;
let puzzleLevel = 1;
let puzzleLocked = false;

function startPuzzleGame() {
    puzzleLevel = 1;
    startPuzzleLevel();
}

function startPuzzleLevel() {
    const totalNumbers = puzzleLevel === 1 ? 4 :
                         puzzleLevel === 2 ? 6 : 8;

    puzzleNumbers = Array.from(
        { length: totalNumbers },
        (_, index) => index + 1
    );

    // Shuffle the numbers
    for (let i = puzzleNumbers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [puzzleNumbers[i], puzzleNumbers[j]] =
            [puzzleNumbers[j], puzzleNumbers[i]];
    }

    // Avoid starting with an already solved puzzle
    if (puzzleNumbers.every((number, index) => number === index + 1)) {
        puzzleNumbers.reverse();
    }

    puzzleMoves = 0;
    puzzleLocked = false;

    renderPuzzle();
}

function renderPuzzle() {
    const content = document.getElementById("game-content");

    content.innerHTML = `
        <div class="puzzle-stats">
            <span>🌟 Level: ${puzzleLevel}/3</span>
            <span>🎯 Moves: ${puzzleMoves}</span>
        </div>

        <h3 class="puzzle-instruction">
            Arrange the numbers in the correct order!
        </h3>

        <div class="puzzle-grid">
            ${puzzleNumbers.map((number, index) => `
                <button
                    class="puzzle-tile"
                    onclick="movePuzzleTile(${index})">
                    ${number}
                </button>
            `).join("")}
        </div>

        <p id="puzzle-feedback">
            Tap two numbers to swap their positions!
        </p>

        <button class="math-next"
            onclick="startPuzzleLevel()">
            🔄 Restart Level
        </button>
    `;
}

let firstPuzzleSelection = null;

function movePuzzleTile(index) {
    if (puzzleLocked) return;

    const feedback = document.getElementById("puzzle-feedback");

    if (firstPuzzleSelection === null) {
        firstPuzzleSelection = index;

        document.querySelectorAll(".puzzle-tile")[index]
            .classList.add("selected");

        feedback.textContent = "Now select another number to swap!";
        return;
    }

    if (firstPuzzleSelection === index) {
        document.querySelectorAll(".puzzle-tile")[index]
            .classList.remove("selected");

        firstPuzzleSelection = null;
        feedback.textContent = "Choose two numbers to swap!";
        return;
    }

    // Swap selected numbers
    [
        puzzleNumbers[firstPuzzleSelection],
        puzzleNumbers[index]
    ] = [
        puzzleNumbers[index],
        puzzleNumbers[firstPuzzleSelection]
    ];

    firstPuzzleSelection = null;
    puzzleMoves++;

    if (puzzleNumbers.every(
        (number, i) => number === i + 1
    )) {
        puzzleLocked = true;
        showPuzzleLevelComplete();
    } else {
        renderPuzzle();
    }
}

function showPuzzleLevelComplete() {
    const content = document.getElementById("game-content");

    content.innerHTML = `
        <div class="puzzle-result">
            <div style="font-size:65px;">🎉</div>
            <h2>Level ${puzzleLevel} Completed!</h2>
            <p>You solved the puzzle in ${puzzleMoves} moves!</p>

            <button class="math-next" onclick="nextPuzzleLevel()">
                ${puzzleLevel === 3 ? "🏆 Finish Game" : "Next Level ➡️"}
            </button>
        </div>
    `;
}

function nextPuzzleLevel() {
    if (puzzleLevel < 3) {
        puzzleLevel++;
        firstPuzzleSelection = null;
        startPuzzleLevel();
    } else {
        document.getElementById("game-content").innerHTML = `
            <div class="puzzle-result">
                <div style="font-size:70px;">🏆</div>
                <h2>Puzzle Master!</h2>
                <p>You completed all three levels!</p>
                <button class="math-next" onclick="startPuzzleGame()">
                    🔄 Play Again
                </button>
            </div>
        `;
    }
}
