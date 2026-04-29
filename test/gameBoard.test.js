import test from "node:test";
import assert from "node:assert/strict";

import {
  KEYBOARD_NAVIGATION_KEYS,
  getCellClassName,
  getCellSymbol,
  getKeyboardNavigationTargetIndex,
  isCellInteractive,
  isWinningCell,
  renderGameCell,
} from "../src/components/GameBoard.js";
import { CELL_STATES, GAME_STATUS, PLAYERS, createNewGameState } from "../src/game/gameState.js";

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

test("empty cells are interactive during the human turn", () => {
  const state = createNewGameState();

  assert.equal(isCellInteractive(state, 0), true);
});

test("occupied cells are not interactive", () => {
  const state = createNewGameState();
  state.board[0] = CELL_STATES.HUMAN;

  assert.equal(isCellInteractive(state, 0), false);
});

test("cells are not interactive outside the human turn", () => {
  const state = createNewGameState({ startingPlayer: PLAYERS.COMPUTER });

  assert.equal(isCellInteractive(state, 0), false);
});

test("cells are not interactive after the game is complete", () => {
  const state = {
    ...createNewGameState(),
    status: GAME_STATUS.HUMAN_WON,
  };

  assert.equal(isCellInteractive(state, 0), false);
});


test("winning cells are identifiable and receive a winning class", () => {
  const state = {
    ...createNewGameState(),
    winningCells: [0, 1, 2],
  };

  assert.equal(isWinningCell(state, 1), true);
  assert.equal(isWinningCell(state, 4), false);
  assert.equal(getCellClassName(state, 1), "game-cell game-cell--winning");
  assert.equal(getCellClassName(state, 4), "game-cell");
});


function createDocumentStub() {
  return {
    createElement(tagName) {
      return {
        tagName,
        className: "",
        type: "",
        dataset: {},
        attributes: {},
        disabled: false,
        textContent: "",
        listeners: {},
        setAttribute(name, value) {
          this.attributes[name] = value;
        },
        addEventListener(name, listener) {
          this.listeners[name] = listener;
        },
      };
    },
  };
}

test("keyboard navigation target indexes stay inside the 3x3 board", () => {
  assert.equal(getKeyboardNavigationTargetIndex(4, "ArrowUp"), 1);
  assert.equal(getKeyboardNavigationTargetIndex(4, "ArrowRight"), 5);
  assert.equal(getKeyboardNavigationTargetIndex(4, "ArrowDown"), 7);
  assert.equal(getKeyboardNavigationTargetIndex(4, "ArrowLeft"), 3);
  assert.equal(getKeyboardNavigationTargetIndex(5, "ArrowRight"), 5);
  assert.equal(getKeyboardNavigationTargetIndex(3, "ArrowLeft"), 3);
  assert.equal(getKeyboardNavigationTargetIndex(7, "Home"), 6);
  assert.equal(getKeyboardNavigationTargetIndex(7, "End"), 8);
  assert.equal(getKeyboardNavigationTargetIndex(4, "Escape"), 4);
});

test("rendered cells expose keyboard shortcuts for selection and grid navigation", () => {
  const originalDocument = globalThis.document;
  globalThis.document = createDocumentStub();

  try {
    const cell = renderGameCell(createNewGameState(), 0);

    assert.equal(cell.disabled, false);
    assert.equal(cell.attributes["aria-keyshortcuts"], "Enter Space ArrowUp ArrowRight ArrowDown ArrowLeft Home End");
    assert.equal(typeof cell.listeners.keydown, "function");
    assert.deepEqual(KEYBOARD_NAVIGATION_KEYS, [
      "ArrowUp",
      "ArrowRight",
      "ArrowDown",
      "ArrowLeft",
      "Home",
      "End",
    ]);
  } finally {
    globalThis.document = originalDocument;
  }
});
