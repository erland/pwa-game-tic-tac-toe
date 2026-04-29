import test from "node:test";
import assert from "node:assert/strict";

import { renderScorePanel } from "../src/components/ScorePanel.js";

function createDocumentStub() {
  return {
    createElement(tagName) {
      return {
        tagName,
        className: "",
        textContent: "",
        attributes: {},
        children: [],
        setAttribute(name, value) {
          this.attributes[name] = value;
        },
        append(...children) {
          this.children.push(...children);
        },
      };
    },
  };
}

test("renderScorePanel displays human, computer, and draw counts", () => {
  const originalDocument = globalThis.document;
  globalThis.document = createDocumentStub();

  try {
    const panel = renderScorePanel({
      humanWins: 2,
      computerWins: 1,
      draws: 3,
    });

    assert.equal(panel.className, "score-panel");
    assert.equal(panel.attributes["aria-label"], "Score");
    assert.equal(panel.children[0].textContent, "Score");

    const scoreList = panel.children[1];
    const values = scoreList.children.map((item) => [
      item.children[0].textContent,
      item.children[1].textContent,
    ]);

    assert.deepEqual(values, [
      ["You", "2"],
      ["Computer", "1"],
      ["Draws", "3"],
    ]);
  } finally {
    globalThis.document = originalDocument;
  }
});
