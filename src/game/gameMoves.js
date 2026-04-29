import { CELL_STATES, GAME_STATUS, PLAYERS, isValidCellIndex } from "./gameState.js";
import { evaluateGameStatus } from "./gameRules.js";

export const MOVE_RESULT = Object.freeze({
  APPLIED: "applied",
  INVALID_CELL: "invalidCell",
  OCCUPIED_CELL: "occupiedCell",
  NOT_HUMAN_TURN: "notHumanTurn",
  GAME_OVER: "gameOver",
});

function withEvaluation(state, board) {
  const result = evaluateGameStatus(board);

  return {
    ...state,
    board,
    status: result.status,
    winningCells: result.winningCells,
    currentTurn: result.status === GAME_STATUS.ACTIVE ? PLAYERS.COMPUTER : state.currentTurn,
  };
}

export function applyHumanMove(state, cellIndex) {
  if (!isValidCellIndex(cellIndex)) {
    return {
      state,
      moveResult: MOVE_RESULT.INVALID_CELL,
    };
  }

  if (state.status !== GAME_STATUS.ACTIVE) {
    return {
      state,
      moveResult: MOVE_RESULT.GAME_OVER,
    };
  }

  if (state.currentTurn !== PLAYERS.HUMAN) {
    return {
      state,
      moveResult: MOVE_RESULT.NOT_HUMAN_TURN,
    };
  }

  if (state.board[cellIndex] !== CELL_STATES.EMPTY) {
    return {
      state,
      moveResult: MOVE_RESULT.OCCUPIED_CELL,
    };
  }

  const board = [...state.board];
  board[cellIndex] = CELL_STATES.HUMAN;

  return {
    state: withEvaluation(state, board),
    moveResult: MOVE_RESULT.APPLIED,
  };
}
