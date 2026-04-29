import test from "node:test";
import assert from "node:assert/strict";

import { CELL_STATES, GAME_STATUS, PLAYERS, createNewGameState } from "../src/game/gameState.js";
import { WINNING_COMBINATIONS } from "../src/game/gameRules.js";
import { MOVE_RESULT, applyComputerMove, applyHumanMove, selectComputerMove } from "../src/game/gameMoves.js";

function boardWithTwoInLine(combination, cellState, filler = {}) {
  const board = Array(9).fill(CELL_STATES.EMPTY);
  board[combination[0]] = cellState;
  board[combination[1]] = cellState;

  for (const [index, value] of Object.entries(filler)) {
    board[Number(index)] = value;
  }

  return board;
}

test("computer selects the winning move for every winning combination", () => {
  for (const combination of WINNING_COMBINATIONS) {
    const state = {
      ...createNewGameState({ startingPlayer: PLAYERS.COMPUTER }),
      board: boardWithTwoInLine(combination, CELL_STATES.COMPUTER),
    };

    assert.equal(
      selectComputerMove(state),
      combination[2],
      `expected computer to complete ${combination.join("-")}`,
    );
  }
});

test("computer blocks the human winning move for every winning combination", () => {
  for (const combination of WINNING_COMBINATIONS) {
    const state = {
      ...createNewGameState({ startingPlayer: PLAYERS.COMPUTER }),
      board: boardWithTwoInLine(combination, CELL_STATES.HUMAN),
    };

    assert.equal(
      selectComputerMove(state),
      combination[2],
      `expected computer to block ${combination.join("-")}`,
    );
  }
});

test("computer prioritizes its own winning move over blocking the human", () => {
  const state = {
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

  assert.equal(selectComputerMove(state), 2);
});

test("computer move can complete a draw on the final empty cell", () => {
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
      CELL_STATES.EMPTY,
    ],
  };

  const result = applyComputerMove(state);

  assert.equal(result.moveResult, MOVE_RESULT.APPLIED);
  assert.equal(result.state.board[8], CELL_STATES.COMPUTER);
  assert.equal(result.state.status, GAME_STATUS.DRAW);
  assert.deepEqual(result.state.winningCells, []);
});

test("human and computer move handlers preserve the previous state objects", () => {
  const initialState = createNewGameState();
  const initialBoard = [...initialState.board];

  const humanResult = applyHumanMove(initialState, 0);
  const computerResult = applyComputerMove(humanResult.state);

  assert.deepEqual(initialState.board, initialBoard);
  assert.equal(initialState.currentTurn, PLAYERS.HUMAN);
  assert.equal(initialState.status, GAME_STATUS.ACTIVE);
  assert.equal(humanResult.state.board[0], CELL_STATES.HUMAN);
  assert.equal(computerResult.state.board[4], CELL_STATES.COMPUTER);
  assert.equal(computerResult.state.currentTurn, PLAYERS.HUMAN);
});

test("a legal human move followed by a legal computer move changes exactly two cells", () => {
  const initialState = createNewGameState();
  const humanResult = applyHumanMove(initialState, 0);
  const computerResult = applyComputerMove(humanResult.state);

  const changedCells = computerResult.state.board.filter((cell) => cell !== CELL_STATES.EMPTY);

  assert.equal(humanResult.moveResult, MOVE_RESULT.APPLIED);
  assert.equal(computerResult.moveResult, MOVE_RESULT.APPLIED);
  assert.deepEqual(changedCells.sort(), [CELL_STATES.COMPUTER, CELL_STATES.HUMAN].sort());
});
