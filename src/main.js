import { renderGameBoard } from "./components/GameBoard.js";
import { createNewGameState } from "./game/gameState.js";

const app = document.querySelector("#app");
const gameState = createNewGameState();

app.innerHTML = `
  <section class="app-shell" aria-labelledby="app-title">
    <div class="hero">
      <p class="eyebrow">Progressive Web App</p>
      <h1 id="app-title">Tic Tac Toe</h1>
      <p class="lede">
        A human-vs-computer Tic Tac Toe game.
      </p>
    </div>

    <section class="game-card" aria-labelledby="board-title">
      <div class="game-card__header">
        <h2 id="board-title">Game board</h2>
        <p class="game-card__status">Board UI ready</p>
      </div>
      <div id="board-root"></div>
    </section>
  </section>
`;

document.querySelector("#board-root").append(renderGameBoard(gameState));
