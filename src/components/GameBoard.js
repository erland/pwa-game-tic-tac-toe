import { CELL_STATES, BOARD_SIZE } from "../game/gameState.js";

function getCellLabel(cellState, index, state) {
  const row = Math.floor(index / 3) + 1;
  const column = (index % 3) + 1;

  if (cellState === CELL_STATES.HUMAN) {
    return `Row ${row}, column ${column}, ${state.humanSymbol}`;
  }

  if (cellState === CELL_STATES.COMPUTER) {
    return `Row ${row}, column ${column}, ${state.computerSymbol}`;
  }

  return `Row ${row}, column ${column}, empty`;
}

export function getCellSymbol(cellState, state) {
  if (cellState === CELL_STATES.HUMAN) {
    return state.humanSymbol;
  }

  if (cellState === CELL_STATES.COMPUTER) {
    return state.computerSymbol;
  }

  return "";
}

export function renderGameCell(state, index) {
  const cellState = state.board[index];
  const cell = document.createElement("button");
  cell.className = "game-cell";
  cell.type = "button";
  cell.dataset.cellIndex = String(index);
  cell.dataset.cellState = cellState;
  cell.setAttribute("aria-label", getCellLabel(cellState, index, state));
  cell.disabled = true;
  cell.textContent = getCellSymbol(cellState, state);

  return cell;
}

export function renderGameBoard(state) {
  if (!state || !Array.isArray(state.board) || state.board.length !== BOARD_SIZE) {
    throw new Error(`Game board must contain exactly ${BOARD_SIZE} cells.`);
  }

  const board = document.createElement("div");
  board.className = "game-board";
  board.setAttribute("role", "grid");
  board.setAttribute("aria-label", "Tic Tac Toe board");

  state.board.forEach((_, index) => {
    board.append(renderGameCell(state, index));
  });

  return board;
}
