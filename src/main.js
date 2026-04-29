import { renderGameBoard } from "./components/GameBoard.js";
import { renderGameControls } from "./components/GameControls.js";
import { renderGameStatus } from "./components/GameStatus.js";
import { renderScorePanel } from "./components/ScorePanel.js";
import { applyHumanMove, MOVE_RESULT } from "./game/gameMoves.js";
import { createNewGameState, resetGameState } from "./game/gameState.js";
import { createInitialScore, updateScoreForCompletedGame } from "./game/gameScore.js";
import { completeComputerTurn, isComputerTurnPending } from "./game/turnFlow.js";
import { registerServiceWorker } from "./pwa/serviceWorkerRegistration.js";

const app = document.querySelector("#app");
let gameState = createNewGameState();
let computerMoveTimer = null;
let lastMoveResult = null;
let score = createInitialScore();
let hasRecordedCurrentGameResult = false;

function clearPendingComputerMove() {
  if (computerMoveTimer !== null) {
    window.clearTimeout(computerMoveTimer);
    computerMoveTimer = null;
  }
}



function recordCompletedGameIfNeeded() {
  if (hasRecordedCurrentGameResult) {
    return;
  }

  const nextScore = updateScoreForCompletedGame(score, gameState);

  if (nextScore !== score) {
    score = nextScore;
    hasRecordedCurrentGameResult = true;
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
          <div id="status-root"></div>
        </div>
        <div id="board-root"></div>
        <div id="score-root"></div>
        <div id="controls-root"></div>
      </section>
    </section>
  `;

  document.querySelector("#status-root").append(renderGameStatus(gameState, lastMoveResult));

  document.querySelector("#board-root").append(
    renderGameBoard(gameState, {
      onCellSelect: handleCellSelect,
    }),
  );

  document.querySelector("#score-root").append(renderScorePanel(score));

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
    recordCompletedGameIfNeeded();
    render();
  }, 250);
}

function handleCellSelect(cellIndex) {
  const result = applyHumanMove(gameState, cellIndex);
  gameState = result.state;
  lastMoveResult = result.moveResult;
  recordCompletedGameIfNeeded();
  render();

  if (result.moveResult === MOVE_RESULT.APPLIED) {
    scheduleComputerMove();
  }
}


function handleNewGame() {
  clearPendingComputerMove();
  gameState = resetGameState(gameState);
  lastMoveResult = null;
  hasRecordedCurrentGameResult = false;
  render();
  scheduleComputerMove();
}

render();
scheduleComputerMove();
registerServiceWorker();
