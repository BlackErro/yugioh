import { cards } from "./cards.js";
import { state } from "./state.js";
import { playRound } from "./game.js";

const cardsContainer = document.getElementById("cards");
const resultEl = document.getElementById("result");
const playerCardEl = document.getElementById("playerCard");
const computerCardEl = document.getElementById("computerCard");
const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");
const resetBtn = document.getElementById("resetBtn");

export function renderCards() {
  cardsContainer.innerHTML = "";

  cards.forEach(card => {
    const button = document.createElement("button");
    button.textContent = card.name;

    button.addEventListener("click", () => {
      play(card);
    });

    cardsContainer.appendChild(button);
  });
}

function play(card) {
  const result = playRound(card);

  playerCardEl.textContent = state.player.choice.name;
  computerCardEl.textContent = state.computer.choice.name;

  updateScore();

  if (result === "DRAW") {
    resultEl.textContent = "⚖️ Empate!";
  } else if (result === "PLAYER") {
    resultEl.textContent = "🔥 Você venceu!";
  } else {
    resultEl.textContent = "💀 CPU venceu!";
  }
}

function updateScore() {
  playerScoreEl.textContent = state.player.score;
  computerScoreEl.textContent = state.computer.score;
}

resetBtn.addEventListener("click", resetGame);

function resetGame() {
  state.player.score = 0;
  state.computer.score = 0;
  state.player.choice = null;
  state.computer.choice = null;

  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;
  playerCardEl.textContent = "?";
  computerCardEl.textContent = "?";
  resultEl.textContent = "Escolha sua carta";
}
