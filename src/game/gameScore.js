import { GAME_STATUS } from "./gameState.js";

export function createInitialScore() {
  return {
    humanWins: 0,
    computerWins: 0,
    draws: 0,
  };
}

export function getCompletedGameScoreKey(status) {
  if (status === GAME_STATUS.HUMAN_WON) {
    return "humanWins";
  }

  if (status === GAME_STATUS.COMPUTER_WON) {
    return "computerWins";
  }

  if (status === GAME_STATUS.DRAW) {
    return "draws";
  }

  return null;
}

export function updateScoreForCompletedGame(score, state) {
  const scoreKey = getCompletedGameScoreKey(state.status);

  if (scoreKey === null) {
    return score;
  }

  return {
    ...score,
    [scoreKey]: score[scoreKey] + 1,
  };
}
