import test from "node:test";
import assert from "node:assert/strict";

import { getCellSymbol } from "../src/components/GameBoard.js";
import { CELL_STATES, createNewGameState } from "../src/game/gameState.js";

test("empty cells render without a visible symbol", () => {
  const state = createNewGameState();

  assert.equal(getCellSymbol(CELL_STATES.EMPTY, state), "");
});

test("human and computer cells render their configured symbols", () => {
  const state = createNewGameState({
    humanSymbol: "X",
    computerSymbol: "O",
  });

  assert.equal(getCellSymbol(CELL_STATES.HUMAN, state), "X");
  assert.equal(getCellSymbol(CELL_STATES.COMPUTER, state), "O");
});

test("cell symbols respect custom player symbols", () => {
  const state = createNewGameState({
    humanSymbol: "O",
    computerSymbol: "X",
  });

  assert.equal(getCellSymbol(CELL_STATES.HUMAN, state), "O");
  assert.equal(getCellSymbol(CELL_STATES.COMPUTER, state), "X");
});
