import test from "node:test";
import assert from "node:assert/strict";

import { getNewGameButtonLabel } from "../src/components/GameControls.js";
import { CELL_STATES, GAME_STATUS, createNewGameState, resetGameState } from "../src/game/gameState.js";

test("new game control uses a clear action label", () => {
  assert.equal(getNewGameButtonLabel(), "New Game");
});

test("new game reset clears board, result, turn, and winning highlight", () => {
  const completedState = {
    ...createNewGameState(),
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
    status: GAME_STATUS.HUMAN_WON,
    winningCells: [0, 1, 2],
  };

  const resetState = resetGameState(completedState);

  assert.deepEqual(
    resetState.board,
    Array.from({ length: 9 }, () => CELL_STATES.EMPTY),
  );
  assert.equal(resetState.status, GAME_STATUS.ACTIVE);
  assert.deepEqual(resetState.winningCells, []);
});
