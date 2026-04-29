import test from "node:test";
import assert from "node:assert/strict";

import {
  BOARD_SIZE,
  CELL_STATES,
  GAME_STATUS,
  PLAYERS,
  createNewGameState,
  isValidCellIndex,
  resetGameState,
} from "../src/game/gameState.js";

test("createNewGameState initializes a playable empty game", () => {
  const game = createNewGameState();

  assert.equal(game.board.length, BOARD_SIZE);
  assert.deepEqual(
    game.board,
    Array.from({ length: BOARD_SIZE }, () => CELL_STATES.EMPTY),
  );
  assert.equal(game.humanSymbol, "X");
  assert.equal(game.computerSymbol, "O");
  assert.equal(game.currentTurn, PLAYERS.HUMAN);
  assert.equal(game.status, GAME_STATUS.ACTIVE);
  assert.deepEqual(game.winningCells, []);
});

test("createNewGameState accepts symbol and starting-player options", () => {
  const game = createNewGameState({
    humanSymbol: "O",
    computerSymbol: "X",
    startingPlayer: PLAYERS.COMPUTER,
  });

  assert.equal(game.humanSymbol, "O");
  assert.equal(game.computerSymbol, "X");
  assert.equal(game.currentTurn, PLAYERS.COMPUTER);
});

test("resetGameState clears board and result state while preserving symbols", () => {
  const completedGame = {
    board: [
      CELL_STATES.HUMAN,
      CELL_STATES.HUMAN,
      CELL_STATES.HUMAN,
      CELL_STATES.EMPTY,
      CELL_STATES.COMPUTER,
      CELL_STATES.EMPTY,
      CELL_STATES.COMPUTER,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
    ],
    humanSymbol: "O",
    computerSymbol: "X",
    currentTurn: PLAYERS.COMPUTER,
    status: GAME_STATUS.HUMAN_WON,
    winningCells: [0, 1, 2],
  };

  const resetGame = resetGameState(completedGame);

  assert.deepEqual(
    resetGame.board,
    Array.from({ length: BOARD_SIZE }, () => CELL_STATES.EMPTY),
  );
  assert.equal(resetGame.humanSymbol, "O");
  assert.equal(resetGame.computerSymbol, "X");
  assert.equal(resetGame.currentTurn, PLAYERS.HUMAN);
  assert.equal(resetGame.status, GAME_STATUS.ACTIVE);
  assert.deepEqual(resetGame.winningCells, []);
});

test("resetGameState can override preserved options", () => {
  const game = createNewGameState({ humanSymbol: "O", computerSymbol: "X" });
  const resetGame = resetGameState(game, {
    humanSymbol: "X",
    computerSymbol: "O",
    startingPlayer: PLAYERS.COMPUTER,
  });

  assert.equal(resetGame.humanSymbol, "X");
  assert.equal(resetGame.computerSymbol, "O");
  assert.equal(resetGame.currentTurn, PLAYERS.COMPUTER);
});

test("isValidCellIndex validates indexes for the 3x3 board", () => {
  assert.equal(isValidCellIndex(0), true);
  assert.equal(isValidCellIndex(8), true);
  assert.equal(isValidCellIndex(-1), false);
  assert.equal(isValidCellIndex(9), false);
  assert.equal(isValidCellIndex(1.5), false);
});
