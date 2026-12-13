
/* =====================================
   FUNFINITY - MAIN GAME CONTROLLER
===================================== */

function startGame(game) {

    const gameArea = document.getElementById("game-play-area");
    const gameTitle = document.getElementById("game-title");
    const content = document.getElementById("game-content");

    const games = {
        math: "🧮 Math Adventure",
        memory: "🧧 Memory Match",
        words: "🔤 Word Wizard",
        puzzle: "🧩 Puzzle Planet",
        rewards: "🏆 Rewards & Progress"
    };

    if (!games[game]) return;

    gameTitle.textContent = games[game];
    gameArea.style.display = "block";
    gameArea.scrollIntoView({ behavior: "smooth" });

    if (game === "math") {

        startMathGame();

    } else if (game === "memory") {

        startMemoryGame();

    } else if (game === "words") {

        startWordGame();
        
    } else if (game === "puzzle") {
        startPuzzleGame();

    } else {

        content.innerHTML = `
            <h2>Welcome to ${games[game]}!</h2>
            <p>Your adventure is coming soon! 🚀</p>
        `;
    }
}


/* =====================================
   CLOSE GAME
===================================== */

function closeGame() {

    document.getElementById("game-play-area").style.display = "none";
}
