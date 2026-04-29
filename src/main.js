import { renderGameBoard } from "./components/GameBoard.js";
import { renderGameControls } from "./components/GameControls.js";
import { getStatusMessage } from "./components/GameStatus.js";
import { applyHumanMove, MOVE_RESULT } from "./game/gameMoves.js";
import { createNewGameState, resetGameState } from "./game/gameState.js";
import { completeComputerTurn, isComputerTurnPending } from "./game/turnFlow.js";

const app = document.querySelector("#app");
let gameState = createNewGameState();
let computerMoveTimer = null;
let lastMoveResult = null;

function clearPendingComputerMove() {
  if (computerMoveTimer !== null) {
    window.clearTimeout(computerMoveTimer);
    computerMoveTimer = null;
  }
}


function render() {
  app.innerHTML = `
    <section class="app-shell" aria-labelledby="app-title">
      <div class="hero">
        <p class="eyebrow">Progressive Web App</p>
        <h1 id="app-title">Tic Tac Toe</h1>
        <p class="lede">
          A human-vs-computer Tic Tac Toe game.
        </p>
      </div>

      <section class="game-card" aria-labelledby="board-title">
        <div class="game-card__header">
          <h2 id="board-title">Game board</h2>
          <p class="game-card__status">${getStatusMessage(gameState, lastMoveResult)}</p>
        </div>
        <div id="board-root"></div>
        <div id="controls-root"></div>
      </section>
    </section>
  `;

  document.querySelector("#board-root").append(
    renderGameBoard(gameState, {
      onCellSelect: handleCellSelect,
    }),
  );

  document.querySelector("#controls-root").append(
    renderGameControls({
      onNewGame: handleNewGame,
    }),
  );
}

function scheduleComputerMove() {
  if (!isComputerTurnPending(gameState) || computerMoveTimer !== null) {
    return;
  }

  computerMoveTimer = window.setTimeout(() => {
    computerMoveTimer = null;

    if (!isComputerTurnPending(gameState)) {
      return;
    }

    const result = completeComputerTurn(gameState);
    gameState = result.state;
    lastMoveResult = result.moveResult;
    render();
  }, 250);
}

function handleCellSelect(cellIndex) {
  const result = applyHumanMove(gameState, cellIndex);
  gameState = result.state;
  lastMoveResult = result.moveResult;
  render();

  if (result.moveResult === MOVE_RESULT.APPLIED) {
    scheduleComputerMove();
  }
}


function handleNewGame() {
  clearPendingComputerMove();
  gameState = resetGameState(gameState);
  lastMoveResult = null;
  render();
  scheduleComputerMove();
}

render();
scheduleComputerMove();
