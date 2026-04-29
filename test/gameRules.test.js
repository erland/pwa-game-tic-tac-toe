import test from "node:test";
import assert from "node:assert/strict";

import { CELL_STATES, GAME_STATUS } from "../src/game/gameState.js";
import {
  evaluateGameStatus,
  findWinningCells,
  isDraw,
} from "../src/game/gameRules.js";

const E = CELL_STATES.EMPTY;
const H = CELL_STATES.HUMAN;
const C = CELL_STATES.COMPUTER;

test("evaluateGameStatus detects all human row wins", () => {
  const winningRows = [
    [H, H, H, E, E, E, E, E, E],
    [E, E, E, H, H, H, E, E, E],
    [E, E, E, E, E, E, H, H, H],
  ];

  winningRows.forEach((board, rowIndex) => {
    assert.deepEqual(evaluateGameStatus(board), {
      status: GAME_STATUS.HUMAN_WON,
      winningCells: [rowIndex * 3, rowIndex * 3 + 1, rowIndex * 3 + 2],
    });
  });
});

test("evaluateGameStatus detects all computer column wins", () => {
  const winningColumns = [
    [C, E, E, C, E, E, C, E, E],
    [E, C, E, E, C, E, E, C, E],
    [E, E, C, E, E, C, E, E, C],
  ];

  winningColumns.forEach((board, columnIndex) => {
    assert.deepEqual(evaluateGameStatus(board), {
      status: GAME_STATUS.COMPUTER_WON,
      winningCells: [columnIndex, columnIndex + 3, columnIndex + 6],
    });
  });
});

test("evaluateGameStatus detects both diagonal wins", () => {
  assert.deepEqual(evaluateGameStatus([H, E, E, E, H, E, E, E, H]), {
    status: GAME_STATUS.HUMAN_WON,
    winningCells: [0, 4, 8],
  });

  assert.deepEqual(evaluateGameStatus([E, E, C, E, C, E, C, E, E]), {
    status: GAME_STATUS.COMPUTER_WON,
    winningCells: [2, 4, 6],
  });
});

test("evaluateGameStatus detects a draw when the board is full with no winner", () => {
  const board = [H, C, H, H, C, C, C, H, H];

  assert.equal(isDraw(board), true);
  assert.deepEqual(evaluateGameStatus(board), {
    status: GAME_STATUS.DRAW,
    winningCells: [],
  });
});

test("evaluateGameStatus keeps unfinished games active", () => {
  const board = [H, C, H, E, C, E, E, H, E];

  assert.equal(isDraw(board), false);
  assert.deepEqual(findWinningCells(board), []);
  assert.deepEqual(evaluateGameStatus(board), {
    status: GAME_STATUS.ACTIVE,
    winningCells: [],
  });
});
