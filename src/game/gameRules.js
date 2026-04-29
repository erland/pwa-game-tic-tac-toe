import { CELL_STATES, GAME_STATUS } from "./gameState.js";

export const WINNING_COMBINATIONS = Object.freeze([
  Object.freeze([0, 1, 2]),
  Object.freeze([3, 4, 5]),
  Object.freeze([6, 7, 8]),
  Object.freeze([0, 3, 6]),
  Object.freeze([1, 4, 7]),
  Object.freeze([2, 5, 8]),
  Object.freeze([0, 4, 8]),
  Object.freeze([2, 4, 6]),
]);

function getWinnerStatus(cellState) {
  if (cellState === CELL_STATES.HUMAN) {
    return GAME_STATUS.HUMAN_WON;
  }

  if (cellState === CELL_STATES.COMPUTER) {
    return GAME_STATUS.COMPUTER_WON;
  }

  return null;
}

export function findWinningCells(board) {
  for (const combination of WINNING_COMBINATIONS) {
    const [firstIndex, secondIndex, thirdIndex] = combination;
    const firstCell = board[firstIndex];

    if (
      firstCell !== CELL_STATES.EMPTY &&
      firstCell === board[secondIndex] &&
      firstCell === board[thirdIndex]
    ) {
      return [...combination];
    }
  }

  return [];
}

export function isDraw(board) {
  return findWinningCells(board).length === 0 && board.every((cell) => cell !== CELL_STATES.EMPTY);
}

export function evaluateGameStatus(board) {
  const winningCells = findWinningCells(board);

  if (winningCells.length > 0) {
    return {
      status: getWinnerStatus(board[winningCells[0]]),
      winningCells,
    };
  }

  if (isDraw(board)) {
    return {
      status: GAME_STATUS.DRAW,
      winningCells: [],
    };
  }

  return {
    status: GAME_STATUS.ACTIVE,
    winningCells: [],
  };
}
