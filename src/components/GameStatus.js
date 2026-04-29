import { GAME_STATUS, PLAYERS } from "../game/gameState.js";
import { MOVE_RESULT } from "../game/gameMoves.js";

export function getStatusMessage(state, lastMoveResult = null) {
  if (lastMoveResult && lastMoveResult !== MOVE_RESULT.APPLIED) {
    return "That move is not available.";
  }

  switch (state.status) {
    case GAME_STATUS.HUMAN_WON:
      return "You win!";
    case GAME_STATUS.COMPUTER_WON:
      return "Computer wins.";
    case GAME_STATUS.DRAW:
      return "Draw.";
    case GAME_STATUS.ACTIVE:
      return state.currentTurn === PLAYERS.HUMAN
        ? "Your turn. Select an empty cell."
        : "Computer is thinking.";
    default:
      return "Game status unavailable.";
  }
}

export function renderGameStatus(state, lastMoveResult = null) {
  const status = document.createElement("p");
  status.className = "game-card__status";
  status.id = "game-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  status.setAttribute("aria-atomic", "true");
  status.textContent = getStatusMessage(state, lastMoveResult);

  return status;
}
