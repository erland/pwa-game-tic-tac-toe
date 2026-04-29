import test from "node:test";
import assert from "node:assert/strict";

import { renderGameBoard } from "../src/components/GameBoard.js";
import { renderGameControls } from "../src/components/GameControls.js";
import { renderGameStatus } from "../src/components/GameStatus.js";
import { applyHumanMove, MOVE_RESULT } from "../src/game/gameMoves.js";
import { completeComputerTurn } from "../src/game/turnFlow.js";
import { CELL_STATES, GAME_STATUS, PLAYERS, createNewGameState, resetGameState } from "../src/game/gameState.js";

function createElementStub(tagName) {
  return {
    tagName,
    className: "",
    type: "",
    id: "",
    dataset: {},
    attributes: {},
    disabled: false,
    textContent: "",
    children: [],
    listeners: {},
    parentElement: null,
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    addEventListener(name, listener) {
      this.listeners[name] = listener;
    },
    append(...children) {
      children.forEach((child) => {
        child.parentElement = this;
        this.children.push(child);
      });
    },
    closest(selector) {
      if (selector === ".game-board" && this.className === "game-board") {
        return this;
      }

      return this.parentElement?.closest?.(selector) ?? null;
    },
    querySelector(selector) {
      const cellIndexMatch = selector.match(/^\[data-cell-index="(\d+)"\]$/);

      if (cellIndexMatch) {
        return this.children.find((child) => child.dataset.cellIndex === cellIndexMatch[1]) ?? null;
      }

      return null;
    },
    focus() {
      this.focused = true;
    },
  };
}

function withDocumentStub(callback) {
  const originalDocument = globalThis.document;

  globalThis.document = {
    createElement: createElementStub,
  };

  try {
    return callback();
  } finally {
    globalThis.document = originalDocument;
  }
}

test("clicking an empty board cell requests the selected cell index", () => {
  withDocumentStub(() => {
    const selectedIndexes = [];
    const board = renderGameBoard(createNewGameState(), {
      onCellSelect: (index) => selectedIndexes.push(index),
    });

    board.children[4].listeners.click();

    assert.deepEqual(selectedIndexes, [4]);
  });
});

test("occupied cells and non-human turns do not register click selection handlers", () => {
  withDocumentStub(() => {
    const occupiedState = createNewGameState();
    occupiedState.board[0] = CELL_STATES.HUMAN;

    const occupiedBoard = renderGameBoard(occupiedState, {
      onCellSelect: () => assert.fail("occupied cell should not be selectable"),
    });

    const computerTurnBoard = renderGameBoard(createNewGameState({ startingPlayer: PLAYERS.COMPUTER }), {
      onCellSelect: () => assert.fail("computer turn cell should not be selectable"),
    });

    assert.equal(occupiedBoard.children[0].listeners.click, undefined);
    assert.equal(computerTurnBoard.children[0].listeners.click, undefined);
  });
});

test("new game control invokes the provided restart handler", () => {
  withDocumentStub(() => {
    let restartCount = 0;
    const controls = renderGameControls({
      onNewGame: () => {
        restartCount += 1;
      },
    });

    controls.children[0].listeners.click();

    assert.equal(restartCount, 1);
  });
});

test("status component displays user-facing turn and result feedback", () => {
  withDocumentStub(() => {
    const humanTurnStatus = renderGameStatus(createNewGameState());
    const computerTurnStatus = renderGameStatus(createNewGameState({ startingPlayer: PLAYERS.COMPUTER }));
    const humanWinStatus = renderGameStatus({
      ...createNewGameState(),
      status: GAME_STATUS.HUMAN_WON,
    });

    assert.equal(humanTurnStatus.textContent, "Your turn. Select an empty cell.");
    assert.equal(computerTurnStatus.textContent, "Computer is thinking.");
    assert.equal(humanWinStatus.textContent, "You win!");
  });
});

test("a user click can drive the human move and computer response flow", () => {
  withDocumentStub(() => {
    let state = createNewGameState();
    let lastMoveResult = null;

    const board = renderGameBoard(state, {
      onCellSelect: (index) => {
        const humanResult = applyHumanMove(state, index);
        state = humanResult.state;
        lastMoveResult = humanResult.moveResult;

        if (humanResult.moveResult === MOVE_RESULT.APPLIED) {
          const computerResult = completeComputerTurn(state);
          state = computerResult.state;
          lastMoveResult = computerResult.moveResult;
        }
      },
    });

    board.children[0].listeners.click();

    assert.equal(lastMoveResult, MOVE_RESULT.APPLIED);
    assert.equal(state.board[0], CELL_STATES.HUMAN);
    assert.equal(state.board.filter((cell) => cell === CELL_STATES.COMPUTER).length, 1);
    assert.equal(state.currentTurn, PLAYERS.HUMAN);
  });
});

test("new game interaction resets a completed board state", () => {
  withDocumentStub(() => {
    let state = {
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

    const controls = renderGameControls({
      onNewGame: () => {
        state = resetGameState(state);
      },
    });

    controls.children[0].listeners.click();

    assert.deepEqual(state.board, Array.from({ length: 9 }, () => CELL_STATES.EMPTY));
    assert.equal(state.status, GAME_STATUS.ACTIVE);
    assert.deepEqual(state.winningCells, []);
  });
});
