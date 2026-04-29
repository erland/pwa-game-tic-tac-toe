import test from "node:test";
import assert from "node:assert/strict";

import { CELL_STATES, GAME_STATUS, PLAYERS, createNewGameState } from "../src/game/gameState.js";
import {
  MOVE_RESULT,
  applyComputerMove,
  getAvailableCells,
  selectComputerMove,
} from "../src/game/gameMoves.js";

test("getAvailableCells returns indexes for empty cells only", () => {
  const board = [
    CELL_STATES.HUMAN,
    CELL_STATES.EMPTY,
    CELL_STATES.COMPUTER,
    CELL_STATES.EMPTY,
    CELL_STATES.EMPTY,
    CELL_STATES.HUMAN,
    CELL_STATES.COMPUTER,
    CELL_STATES.EMPTY,
    CELL_STATES.HUMAN,
  ];

  assert.deepEqual(getAvailableCells(board), [1, 3, 4, 7]);
});

test("selectComputerMove prefers center when no win or block is available", () => {
  const state = {
    ...createNewGameState({ startingPlayer: PLAYERS.COMPUTER }),
    board: [
      CELL_STATES.HUMAN,
      CELL_STATES.COMPUTER,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.COMPUTER,
    ],
  };

  assert.equal(selectComputerMove(state), 4);
});

test("selectComputerMove returns null when the board is full", () => {
  const state = {
    ...createNewGameState({ startingPlayer: PLAYERS.COMPUTER }),
    board: [
      CELL_STATES.HUMAN,
      CELL_STATES.COMPUTER,
      CELL_STATES.HUMAN,
      CELL_STATES.HUMAN,
      CELL_STATES.COMPUTER,
      CELL_STATES.COMPUTER,
      CELL_STATES.COMPUTER,
      CELL_STATES.HUMAN,
      CELL_STATES.HUMAN,
    ],
  };

  assert.equal(selectComputerMove(state), null);
});

test("applyComputerMove places a computer move in an empty cell and passes turn to human", () => {
  const initialState = createNewGameState({ startingPlayer: PLAYERS.COMPUTER });
  const { state, moveResult } = applyComputerMove(initialState);

  assert.equal(moveResult, MOVE_RESULT.APPLIED);
  assert.equal(state.board[4], CELL_STATES.COMPUTER);
  assert.equal(state.currentTurn, PLAYERS.HUMAN);
  assert.equal(state.status, GAME_STATUS.ACTIVE);
  assert.deepEqual(initialState.board, Array(9).fill(CELL_STATES.EMPTY));
});

test("applyComputerMove never overwrites occupied cells", () => {
  const initialState = {
    ...createNewGameState({ startingPlayer: PLAYERS.COMPUTER }),
    board: [
      CELL_STATES.HUMAN,
      CELL_STATES.COMPUTER,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
    ],
  };

  const { state, moveResult } = applyComputerMove(initialState);

  assert.equal(moveResult, MOVE_RESULT.APPLIED);
  assert.equal(state.board[0], CELL_STATES.HUMAN);
  assert.equal(state.board[1], CELL_STATES.COMPUTER);
  assert.equal(state.board[4], CELL_STATES.COMPUTER);
});

test("applyComputerMove rejects moves when it is not the computer turn", () => {
  const initialState = createNewGameState();
  const { state, moveResult } = applyComputerMove(initialState);

  assert.equal(moveResult, MOVE_RESULT.NOT_COMPUTER_TURN);
  assert.equal(state, initialState);
});

test("applyComputerMove rejects moves after the game has ended", () => {
  const completedState = {
    ...createNewGameState({ startingPlayer: PLAYERS.COMPUTER }),
    status: GAME_STATUS.HUMAN_WON,
    winningCells: [0, 1, 2],
  };

  const { state, moveResult } = applyComputerMove(completedState);

  assert.equal(moveResult, MOVE_RESULT.GAME_OVER);
  assert.equal(state, completedState);
});

test("applyComputerMove handles full active boards safely", () => {
  const fullState = {
    ...createNewGameState({ startingPlayer: PLAYERS.COMPUTER }),
    board: [
      CELL_STATES.HUMAN,
      CELL_STATES.COMPUTER,
      CELL_STATES.HUMAN,
      CELL_STATES.HUMAN,
      CELL_STATES.COMPUTER,
      CELL_STATES.COMPUTER,
      CELL_STATES.COMPUTER,
      CELL_STATES.HUMAN,
      CELL_STATES.HUMAN,
    ],
  };

  const { state, moveResult } = applyComputerMove(fullState);

  assert.equal(moveResult, MOVE_RESULT.NO_AVAILABLE_CELLS);
  assert.equal(state, fullState);
});

test("selectComputerMove takes a winning move before any other preference", () => {
  const state = {
    ...createNewGameState({ startingPlayer: PLAYERS.COMPUTER }),
    board: [
      CELL_STATES.COMPUTER,
      CELL_STATES.COMPUTER,
      CELL_STATES.EMPTY,
      CELL_STATES.HUMAN,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.HUMAN,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
    ],
  };

  assert.equal(selectComputerMove(state), 2);
});

test("selectComputerMove blocks an immediate human win when no computer win is available", () => {
  const state = {
    ...createNewGameState({ startingPlayer: PLAYERS.COMPUTER }),
    board: [
      CELL_STATES.HUMAN,
      CELL_STATES.HUMAN,
      CELL_STATES.EMPTY,
      CELL_STATES.COMPUTER,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.COMPUTER,
    ],
  };

  assert.equal(selectComputerMove(state), 2);
});

test("selectComputerMove prefers corners when center is unavailable", () => {
  const state = {
    ...createNewGameState({ startingPlayer: PLAYERS.COMPUTER }),
    board: [
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.HUMAN,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
    ],
  };

  assert.equal(selectComputerMove(state), 0);
});

test("selectComputerMove prefers edges when center and corners are unavailable", () => {
  const state = {
    ...createNewGameState({ startingPlayer: PLAYERS.COMPUTER }),
    board: [
      CELL_STATES.HUMAN,
      CELL_STATES.EMPTY,
      CELL_STATES.HUMAN,
      CELL_STATES.EMPTY,
      CELL_STATES.COMPUTER,
      CELL_STATES.EMPTY,
      CELL_STATES.HUMAN,
      CELL_STATES.EMPTY,
      CELL_STATES.HUMAN,
    ],
  };

  assert.equal(selectComputerMove(state), 1);
});

test("applyComputerMove uses the selected strategy and can complete a computer win", () => {
  const initialState = {
    ...createNewGameState({ startingPlayer: PLAYERS.COMPUTER }),
    board: [
      CELL_STATES.COMPUTER,
      CELL_STATES.COMPUTER,
      CELL_STATES.EMPTY,
      CELL_STATES.HUMAN,
      CELL_STATES.HUMAN,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
    ],
  };

  const { state, moveResult } = applyComputerMove(initialState);

  assert.equal(moveResult, MOVE_RESULT.APPLIED);
  assert.equal(state.board[2], CELL_STATES.COMPUTER);
  assert.equal(state.status, GAME_STATUS.COMPUTER_WON);
  assert.deepEqual(state.winningCells, [0, 1, 2]);
});
