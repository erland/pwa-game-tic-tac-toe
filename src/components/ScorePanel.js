export function renderScorePanel(score) {
  const panel = document.createElement("section");
  panel.className = "score-panel";
  panel.setAttribute("aria-label", "Score");

  const title = document.createElement("h3");
  title.className = "score-panel__title";
  title.textContent = "Score";

  const list = document.createElement("dl");
  list.className = "score-list";

  const scoreItems = [
    ["You", score.humanWins],
    ["Computer", score.computerWins],
    ["Draws", score.draws],
  ];

  for (const [label, value] of scoreItems) {
    const item = document.createElement("div");
    item.className = "score-list__item";

    const term = document.createElement("dt");
    term.textContent = label;

    const description = document.createElement("dd");
    description.textContent = String(value);

    item.append(term, description);
    list.append(item);
  }

  panel.append(title, list);

  return panel;
}
