export const CELL_STATES = Object.freeze({
  EMPTY: "empty",
  HUMAN: "human",
  COMPUTER: "computer",
});

export const PLAYERS = Object.freeze({
  HUMAN: "human",
  COMPUTER: "computer",
});

export const GAME_STATUS = Object.freeze({
  ACTIVE: "active",
  HUMAN_WON: "humanWon",
  COMPUTER_WON: "computerWon",
  DRAW: "draw",
});

const BOARD_SIZE = 9;

function createEmptyBoard() {
  return Array.from({ length: BOARD_SIZE }, () => CELL_STATES.EMPTY);
}

export function createNewGameState(options = {}) {
  const humanSymbol = options.humanSymbol ?? "X";
  const computerSymbol = options.computerSymbol ?? "O";
  const startingPlayer = options.startingPlayer ?? PLAYERS.HUMAN;

  return {
    board: createEmptyBoard(),
    humanSymbol,
    computerSymbol,
    currentTurn: startingPlayer,
    status: GAME_STATUS.ACTIVE,
    winningCells: [],
  };
}

export function resetGameState(currentState = {}, options = {}) {
  return createNewGameState({
    humanSymbol: options.humanSymbol ?? currentState.humanSymbol,
    computerSymbol: options.computerSymbol ?? currentState.computerSymbol,
    startingPlayer: options.startingPlayer ?? PLAYERS.HUMAN,
  });
}

export function isValidCellIndex(index) {
  return Number.isInteger(index) && index >= 0 && index < BOARD_SIZE;
}

export { BOARD_SIZE };
