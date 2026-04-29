export function getNewGameButtonLabel() {
  return "New Game";
}

export function renderGameControls(options = {}) {
  const container = document.createElement("div");
  container.className = "game-controls";

  const newGameButton = document.createElement("button");
  newGameButton.className = "button button--primary";
  newGameButton.type = "button";
  newGameButton.textContent = getNewGameButtonLabel();

  if (typeof options.onNewGame === "function") {
    newGameButton.addEventListener("click", options.onNewGame);
  }

  container.append(newGameButton);

  return container;
}
