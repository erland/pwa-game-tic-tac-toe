import { BOARD_SIZE, CELL_STATES, GAME_STATUS, PLAYERS } from "../game/gameState.js";

export const KEYBOARD_NAVIGATION_KEYS = Object.freeze([
  "ArrowUp",
  "ArrowRight",
  "ArrowDown",
  "ArrowLeft",
  "Home",
  "End",
]);

function isKeyboardNavigationKey(key) {
  return KEYBOARD_NAVIGATION_KEYS.includes(key);
}

export function getKeyboardNavigationTargetIndex(currentIndex, key) {
  const rowStart = Math.floor(currentIndex / 3) * 3;
  const rowEnd = rowStart + 2;

  switch (key) {
    case "ArrowUp":
      return Math.max(0, currentIndex - 3);
    case "ArrowRight":
      return Math.min(rowEnd, currentIndex + 1);
    case "ArrowDown":
      return Math.min(BOARD_SIZE - 1, currentIndex + 3);
    case "ArrowLeft":
      return Math.max(rowStart, currentIndex - 1);
    case "Home":
      return rowStart;
    case "End":
      return rowEnd;
    default:
      return currentIndex;
  }
}

function focusCell(board, targetIndex) {
  const targetCell = board.querySelector(`[data-cell-index="${targetIndex}"]`);

  if (targetCell && typeof targetCell.focus === "function") {
    targetCell.focus();
  }
}

function handleCellKeyDown(event, index) {
  if (!isKeyboardNavigationKey(event.key)) {
    return;
  }

  event.preventDefault();

  const board = event.currentTarget.closest(".game-board");

  if (board) {
    focusCell(board, getKeyboardNavigationTargetIndex(index, event.key));
  }
}

export function getCellLabel(cellState, index, state) {
  const row = Math.floor(index / 3) + 1;
  const column = (index % 3) + 1;
  const winningSuffix = isWinningCell(state, index) ? ", winning cell" : "";

  if (cellState === CELL_STATES.HUMAN) {
    return `Row ${row}, column ${column}, ${state.humanSymbol}${winningSuffix}`;
  }

  if (cellState === CELL_STATES.COMPUTER) {
    return `Row ${row}, column ${column}, ${state.computerSymbol}${winningSuffix}`;
  }

  return `Row ${row}, column ${column}, empty${winningSuffix}`;
}

export function isWinningCell(state, index) {
  return Array.isArray(state.winningCells) && state.winningCells.includes(index);
}

export function getCellClassName(state, index) {
  return isWinningCell(state, index) ? "game-cell game-cell--winning" : "game-cell";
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

export function isCellInteractive(state, index) {
  return (
    state.status === GAME_STATUS.ACTIVE &&
    state.currentTurn === PLAYERS.HUMAN &&
    state.board[index] === CELL_STATES.EMPTY
  );
}

export function renderGameCell(state, index, options = {}) {
  const cellState = state.board[index];
  const cell = document.createElement("button");
  cell.className = getCellClassName(state, index);
  cell.type = "button";
  cell.dataset.cellIndex = String(index);
  cell.dataset.cellState = cellState;
  cell.setAttribute("role", "gridcell");
  cell.setAttribute("aria-label", getCellLabel(cellState, index, state));
  cell.setAttribute("aria-rowindex", String(Math.floor(index / 3) + 1));
  cell.setAttribute("aria-colindex", String((index % 3) + 1));
  cell.setAttribute("aria-keyshortcuts", "Enter Space ArrowUp ArrowRight ArrowDown ArrowLeft Home End");

  if (isWinningCell(state, index)) {
    cell.setAttribute("aria-current", "true");
  }

  const interactive = isCellInteractive(state, index);
  cell.disabled = !interactive;
  cell.setAttribute("aria-disabled", String(!interactive));
  cell.textContent = getCellSymbol(cellState, state);

  cell.addEventListener("keydown", (event) => {
    handleCellKeyDown(event, index);
  });

  if (isCellInteractive(state, index) && typeof options.onCellSelect === "function") {
    cell.addEventListener("click", () => {
      options.onCellSelect(index);
    });
  }

  return cell;
}

export function renderGameBoard(state, options = {}) {
  if (!state || !Array.isArray(state.board) || state.board.length !== BOARD_SIZE) {
    throw new Error(`Game board must contain exactly ${BOARD_SIZE} cells.`);
  }

  const board = document.createElement("div");
  board.className = "game-board";
  board.setAttribute("role", "grid");
  board.setAttribute("aria-label", "Tic Tac Toe board");
  board.setAttribute("aria-describedby", "game-status");
  board.setAttribute("aria-rowcount", "3");
  board.setAttribute("aria-colcount", "3");

  state.board.forEach((_, index) => {
    board.append(renderGameCell(state, index, options));
  });

  return board;
}
