const app = document.querySelector("#app");

app.innerHTML = `
  <section class="app-shell" aria-labelledby="app-title">
    <div class="hero">
      <p class="eyebrow">Progressive Web App</p>
      <h1 id="app-title">Tic Tac Toe</h1>
      <p class="lede">
        A human-vs-computer Tic Tac Toe game will be implemented here.
      </p>
    </div>

    <section class="placeholder-card" aria-labelledby="status-title">
      <h2 id="status-title">Game shell ready</h2>
      <p>
        The base frontend project is initialized. Future delivery steps will add
        the game state model, board UI, computer player, responsive behavior,
        accessibility, and offline PWA support.
      </p>
    </section>
  </section>
`;
