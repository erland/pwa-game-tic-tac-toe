import { applyComputerMove, MOVE_RESULT } from "./gameMoves.js";
import { GAME_STATUS, PLAYERS } from "./gameState.js";

export function isComputerTurnPending(state) {
  return state.status === GAME_STATUS.ACTIVE && state.currentTurn === PLAYERS.COMPUTER;
}

export function completeComputerTurn(state) {
  if (!isComputerTurnPending(state)) {
    return {
      state,
      moveResult:
        state.status === GAME_STATUS.ACTIVE
          ? MOVE_RESULT.NOT_COMPUTER_TURN
          : MOVE_RESULT.GAME_OVER,
    };
  }

  return applyComputerMove(state);
}
