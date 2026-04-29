import test from "node:test";
import assert from "node:assert/strict";

import { completeComputerTurn, isComputerTurnPending } from "../src/game/turnFlow.js";
import { CELL_STATES, GAME_STATUS, PLAYERS, createNewGameState } from "../src/game/gameState.js";
import { MOVE_RESULT } from "../src/game/gameMoves.js";

test("computer turn is pending only for active computer turns", () => {
  const humanTurnState = createNewGameState();
  const computerTurnState = createNewGameState({ startingPlayer: PLAYERS.COMPUTER });
  const completeState = {
    ...computerTurnState,
    status: GAME_STATUS.HUMAN_WON,
  };

  assert.equal(isComputerTurnPending(humanTurnState), false);
  assert.equal(isComputerTurnPending(computerTurnState), true);
  assert.equal(isComputerTurnPending(completeState), false);
});

test("completeComputerTurn applies one legal computer move", () => {
  const state = createNewGameState({ startingPlayer: PLAYERS.COMPUTER });

  const result = completeComputerTurn(state);

  assert.equal(result.moveResult, MOVE_RESULT.APPLIED);
  assert.equal(result.state.board.filter((cell) => cell === CELL_STATES.COMPUTER).length, 1);
  assert.equal(result.state.currentTurn, PLAYERS.HUMAN);
});

test("completeComputerTurn rejects human turns without changing state", () => {
  const state = createNewGameState();

  const result = completeComputerTurn(state);

  assert.equal(result.moveResult, MOVE_RESULT.NOT_COMPUTER_TURN);
  assert.equal(result.state, state);
});

test("completeComputerTurn rejects completed games without changing state", () => {
  const state = {
    ...createNewGameState({ startingPlayer: PLAYERS.COMPUTER }),
    status: GAME_STATUS.HUMAN_WON,
  };

  const result = completeComputerTurn(state);

  assert.equal(result.moveResult, MOVE_RESULT.GAME_OVER);
  assert.equal(result.state, state);
});
