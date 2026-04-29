import test from "node:test";
import assert from "node:assert/strict";

import { createInitialScore, getCompletedGameScoreKey, updateScoreForCompletedGame } from "../src/game/gameScore.js";
import { GAME_STATUS, createNewGameState } from "../src/game/gameState.js";

test("createInitialScore starts all result counts at zero", () => {
  assert.deepEqual(createInitialScore(), {
    humanWins: 0,
    computerWins: 0,
    draws: 0,
  });
});

test("getCompletedGameScoreKey maps completed statuses to score fields", () => {
  assert.equal(getCompletedGameScoreKey(GAME_STATUS.HUMAN_WON), "humanWins");
  assert.equal(getCompletedGameScoreKey(GAME_STATUS.COMPUTER_WON), "computerWins");
  assert.equal(getCompletedGameScoreKey(GAME_STATUS.DRAW), "draws");
  assert.equal(getCompletedGameScoreKey(GAME_STATUS.ACTIVE), null);
});

test("updateScoreForCompletedGame increments human wins", () => {
  const score = createInitialScore();
  const state = {
    ...createNewGameState(),
    status: GAME_STATUS.HUMAN_WON,
  };

  assert.deepEqual(updateScoreForCompletedGame(score, state), {
    humanWins: 1,
    computerWins: 0,
    draws: 0,
  });
});

test("updateScoreForCompletedGame increments computer wins", () => {
  const score = createInitialScore();
  const state = {
    ...createNewGameState(),
    status: GAME_STATUS.COMPUTER_WON,
  };

  assert.deepEqual(updateScoreForCompletedGame(score, state), {
    humanWins: 0,
    computerWins: 1,
    draws: 0,
  });
});

test("updateScoreForCompletedGame increments draws", () => {
  const score = createInitialScore();
  const state = {
    ...createNewGameState(),
    status: GAME_STATUS.DRAW,
  };

  assert.deepEqual(updateScoreForCompletedGame(score, state), {
    humanWins: 0,
    computerWins: 0,
    draws: 1,
  });
});

test("updateScoreForCompletedGame leaves active games unchanged", () => {
  const score = {
    humanWins: 2,
    computerWins: 1,
    draws: 3,
  };
  const state = createNewGameState();

  assert.equal(updateScoreForCompletedGame(score, state), score);
});
