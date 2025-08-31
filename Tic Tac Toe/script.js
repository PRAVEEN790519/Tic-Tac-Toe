// Tic Tac Toe - vanilla JS
(function () {
  "use strict";

  /** @type {HTMLDivElement} */
  const boardElement = document.getElementById("board");
  /** @type {HTMLDivElement} */
  const statusElement = document.getElementById("status");
  /** @type {HTMLButtonElement} */
  const restartButton = document.getElementById("restart");

  /** @type {HTMLButtonElement[]} */
  const cells = Array.from(boardElement.querySelectorAll(".cell"));

  /**
   * Board state: index 0..8 -> 'X' | 'O' | null
   * @type {("X"|"O"|null)[]}
   */
  const boardState = Array(9).fill(null);

  /** @type {"X"|"O"} */
  let currentPlayer = "X";
  let gameActive = true;

  const WIN_PATTERNS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  function updateStatus(text) {
    statusElement.textContent = text;
  }

  function getWinningPattern(player) {
    for (const pattern of WIN_PATTERNS) {
      const [a, b, c] = pattern;
      if (
        boardState[a] === player &&
        boardState[b] === player &&
        boardState[c] === player
      ) {
        return pattern;
      }
    }
    return null;
  }

  function handleCellClick(ev) {
    if (!gameActive) return;

    const btn = ev.currentTarget;
    const index = Number(btn.dataset.index);

    if (boardState[index]) return; // already played

    // Place mark
    boardState[index] = currentPlayer;
    btn.textContent = currentPlayer;
    btn.classList.add(
      currentPlayer === "X" ? "player-x" : "player-o"
    );
    btn.setAttribute("aria-label", `Cell ${index + 1}: ${currentPlayer}`);

    // Win check
    const winning = getWinningPattern(currentPlayer);
    if (winning) {
      gameActive = false;
      winning.forEach((i) => cells[i].classList.add("win"));
      updateStatus(`Player ${currentPlayer} wins!`);
      return;
    }

    // Draw check
    if (boardState.every((v) => v)) {
      gameActive = false;
      updateStatus("Draw");
      return;
    }

    // Next turn
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatus(`Player ${currentPlayer}'s turn`);
  }

  function resetGame() {
    for (let i = 0; i < boardState.length; i += 1) boardState[i] = null;
    gameActive = true;
    currentPlayer = "X";
    cells.forEach((btn, idx) => {
      btn.textContent = "";
      btn.classList.remove("player-x", "player-o", "win");
      btn.setAttribute("aria-label", `Cell ${idx + 1} empty`);
    });
    updateStatus("Player X's turn");
  }

  // Wire up events
  cells.forEach((btn) => btn.addEventListener("click", handleCellClick));
  restartButton.addEventListener("click", resetGame);
  window.addEventListener("keydown", (e) => {
    if ((e.key === "r" || e.key === "R") && !e.metaKey && !e.ctrlKey && !e.altKey) {
      resetGame();
    }
  });
})();

