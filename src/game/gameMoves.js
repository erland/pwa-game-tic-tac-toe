import { CELL_STATES, GAME_STATUS, PLAYERS, isValidCellIndex } from "./gameState.js";
import { evaluateGameStatus, WINNING_COMBINATIONS } from "./gameRules.js";

export const MOVE_RESULT = Object.freeze({
  APPLIED: "applied",
  INVALID_CELL: "invalidCell",
  OCCUPIED_CELL: "occupiedCell",
  NOT_HUMAN_TURN: "notHumanTurn",
  NOT_COMPUTER_TURN: "notComputerTurn",
  NO_AVAILABLE_CELLS: "noAvailableCells",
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


export function getAvailableCells(board) {
  return board
    .map((cell, index) => (cell === CELL_STATES.EMPTY ? index : null))
    .filter((index) => index !== null);
}

function findCompletingMove(board, cellState) {
  for (const combination of WINNING_COMBINATIONS) {
    const cells = combination.map((index) => board[index]);
    const matchingCells = cells.filter((cell) => cell === cellState);
    const emptyCells = combination.filter((index) => board[index] === CELL_STATES.EMPTY);

    if (matchingCells.length === 2 && emptyCells.length === 1) {
      return emptyCells[0];
    }
  }

  return null;
}

function firstAvailablePreferredCell(availableCells, preferredCells) {
  return preferredCells.find((cellIndex) => availableCells.includes(cellIndex)) ?? null;
}

export function selectComputerMove(state) {
  const availableCells = getAvailableCells(state.board);

  if (availableCells.length === 0) {
    return null;
  }

  const winningMove = findCompletingMove(state.board, CELL_STATES.COMPUTER);

  if (winningMove !== null) {
    return winningMove;
  }

  const blockingMove = findCompletingMove(state.board, CELL_STATES.HUMAN);

  if (blockingMove !== null) {
    return blockingMove;
  }

  const centerMove = firstAvailablePreferredCell(availableCells, [4]);

  if (centerMove !== null) {
    return centerMove;
  }

  const cornerMove = firstAvailablePreferredCell(availableCells, [0, 2, 6, 8]);

  if (cornerMove !== null) {
    return cornerMove;
  }

  return firstAvailablePreferredCell(availableCells, [1, 3, 5, 7]);
}

function withComputerEvaluation(state, board) {
  const result = evaluateGameStatus(board);

  return {
    ...state,
    board,
    status: result.status,
    winningCells: result.winningCells,
    currentTurn: result.status === GAME_STATUS.ACTIVE ? PLAYERS.HUMAN : state.currentTurn,
  };
}

export function applyComputerMove(state) {
  if (state.status !== GAME_STATUS.ACTIVE) {
    return {
      state,
      moveResult: MOVE_RESULT.GAME_OVER,
    };
  }

  if (state.currentTurn !== PLAYERS.COMPUTER) {
    return {
      state,
      moveResult: MOVE_RESULT.NOT_COMPUTER_TURN,
    };
  }

  const cellIndex = selectComputerMove(state);

  if (cellIndex === null) {
    return {
      state,
      moveResult: MOVE_RESULT.NO_AVAILABLE_CELLS,
    };
  }

  const board = [...state.board];
  board[cellIndex] = CELL_STATES.COMPUTER;

  return {
    state: withComputerEvaluation(state, board),
    moveResult: MOVE_RESULT.APPLIED,
  };
}
