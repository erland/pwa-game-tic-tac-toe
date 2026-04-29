import { renderGameBoard } from "./components/GameBoard.js";
import { applyHumanMove, MOVE_RESULT } from "./game/gameMoves.js";
import { createNewGameState, GAME_STATUS, PLAYERS } from "./game/gameState.js";
import { completeComputerTurn, isComputerTurnPending } from "./game/turnFlow.js";

const app = document.querySelector("#app");
let gameState = createNewGameState();
let computerMoveTimer = null;

function getStatusMessage(state, lastMoveResult = null) {
  if (lastMoveResult && lastMoveResult !== MOVE_RESULT.APPLIED) {
    return "That move is not available.";
  }

  if (state.status !== GAME_STATUS.ACTIVE) {
    return "Game complete.";
  }

  if (state.currentTurn === PLAYERS.HUMAN) {
    return "Your turn. Select an empty cell.";
  }

  return "Computer is thinking.";
}

function render(lastMoveResult = null) {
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
      </section>
    </section>
  `;

  document.querySelector("#board-root").append(
    renderGameBoard(gameState, {
      onCellSelect: handleCellSelect,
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
    render(result.moveResult);
  }, 250);
}

function handleCellSelect(cellIndex) {
  const result = applyHumanMove(gameState, cellIndex);
  gameState = result.state;
  render(result.moveResult);

  if (result.moveResult === MOVE_RESULT.APPLIED) {
    scheduleComputerMove();
  }
}

render();
scheduleComputerMove();
