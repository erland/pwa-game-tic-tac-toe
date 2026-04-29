import test from "node:test";
import assert from "node:assert/strict";

import { CELL_STATES, GAME_STATUS, PLAYERS, createNewGameState } from "../src/game/gameState.js";
import { MOVE_RESULT, applyHumanMove } from "../src/game/gameMoves.js";

test("applyHumanMove places a human move in an empty cell and passes turn to computer", () => {
  const initialState = createNewGameState();
  const { state, moveResult } = applyHumanMove(initialState, 4);

  assert.equal(moveResult, MOVE_RESULT.APPLIED);
  assert.equal(state.board[4], CELL_STATES.HUMAN);
  assert.equal(state.currentTurn, PLAYERS.COMPUTER);
  assert.equal(state.status, GAME_STATUS.ACTIVE);
  assert.deepEqual(initialState.board, Array(9).fill(CELL_STATES.EMPTY));
});

test("applyHumanMove rejects invalid board indexes", () => {
  const initialState = createNewGameState();

  assert.equal(applyHumanMove(initialState, -1).moveResult, MOVE_RESULT.INVALID_CELL);
  assert.equal(applyHumanMove(initialState, 9).moveResult, MOVE_RESULT.INVALID_CELL);
  assert.equal(applyHumanMove(initialState, 1.5).moveResult, MOVE_RESULT.INVALID_CELL);
});

test("applyHumanMove rejects occupied cells without changing state", () => {
  const initialState = createNewGameState();
  const occupiedState = {
    ...initialState,
    board: initialState.board.map((cell, index) => (index === 0 ? CELL_STATES.COMPUTER : cell)),
  };

  const { state, moveResult } = applyHumanMove(occupiedState, 0);

  assert.equal(moveResult, MOVE_RESULT.OCCUPIED_CELL);
  assert.equal(state, occupiedState);
  assert.equal(state.board[0], CELL_STATES.COMPUTER);
});

test("applyHumanMove rejects moves when it is not the human turn", () => {
  const initialState = createNewGameState({ startingPlayer: PLAYERS.COMPUTER });
  const { state, moveResult } = applyHumanMove(initialState, 0);

  assert.equal(moveResult, MOVE_RESULT.NOT_HUMAN_TURN);
  assert.equal(state, initialState);
});

test("applyHumanMove rejects moves after the game has ended", () => {
  const completedState = {
    ...createNewGameState(),
    status: GAME_STATUS.HUMAN_WON,
    winningCells: [0, 1, 2],
  };

  const { state, moveResult } = applyHumanMove(completedState, 3);

  assert.equal(moveResult, MOVE_RESULT.GAME_OVER);
  assert.equal(state, completedState);
});

test("applyHumanMove detects a human win and does not pass the turn", () => {
  const initialState = createNewGameState();
  const almostWonState = {
    ...initialState,
    board: [
      CELL_STATES.HUMAN,
      CELL_STATES.HUMAN,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.COMPUTER,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.EMPTY,
      CELL_STATES.COMPUTER,
    ],
  };

  const { state, moveResult } = applyHumanMove(almostWonState, 2);

  assert.equal(moveResult, MOVE_RESULT.APPLIED);
  assert.equal(state.status, GAME_STATUS.HUMAN_WON);
  assert.deepEqual(state.winningCells, [0, 1, 2]);
  assert.equal(state.currentTurn, PLAYERS.HUMAN);
});

test("applyHumanMove detects a draw after the final human move", () => {
  const initialState = createNewGameState();
  const almostDrawnState = {
    ...initialState,
    board: [
      CELL_STATES.HUMAN,
      CELL_STATES.COMPUTER,
      CELL_STATES.HUMAN,
      CELL_STATES.HUMAN,
      CELL_STATES.COMPUTER,
      CELL_STATES.COMPUTER,
      CELL_STATES.COMPUTER,
      CELL_STATES.HUMAN,
      CELL_STATES.EMPTY,
    ],
  };

  const { state, moveResult } = applyHumanMove(almostDrawnState, 8);

  assert.equal(moveResult, MOVE_RESULT.APPLIED);
  assert.equal(state.status, GAME_STATUS.DRAW);
  assert.deepEqual(state.winningCells, []);
  assert.equal(state.currentTurn, PLAYERS.HUMAN);
});
