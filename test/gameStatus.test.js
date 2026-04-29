import test from "node:test";
import assert from "node:assert/strict";

import { getStatusMessage } from "../src/components/GameStatus.js";
import { MOVE_RESULT } from "../src/game/gameMoves.js";
import { GAME_STATUS, PLAYERS, createNewGameState } from "../src/game/gameState.js";

test("status message prompts the human during the human turn", () => {
  const state = createNewGameState();

  assert.equal(getStatusMessage(state), "Your turn. Select an empty cell.");
});

test("status message shows computer thinking during the computer turn", () => {
  const state = createNewGameState({ startingPlayer: PLAYERS.COMPUTER });

  assert.equal(getStatusMessage(state), "Computer is thinking.");
});

test("status message announces a human win", () => {
  const state = {
    ...createNewGameState(),
    status: GAME_STATUS.HUMAN_WON,
  };

  assert.equal(getStatusMessage(state), "You win!");
});

test("status message announces a computer win", () => {
  const state = {
    ...createNewGameState(),
    status: GAME_STATUS.COMPUTER_WON,
  };

  assert.equal(getStatusMessage(state), "Computer wins.");
});

test("status message announces a draw", () => {
  const state = {
    ...createNewGameState(),
    status: GAME_STATUS.DRAW,
  };

  assert.equal(getStatusMessage(state), "Draw.");
});

test("status message prioritizes unavailable move feedback", () => {
  const state = createNewGameState();

  assert.equal(getStatusMessage(state, MOVE_RESULT.OCCUPIED_CELL), "That move is not available.");
});
