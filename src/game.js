import { state } from "./state.js";
import { cards } from "./cards.js";

export function playRound(playerCard) {
  const computerCard = getRandomCard();

  state.player.choice = playerCard;
  state.computer.choice = computerCard;

  if (playerCard.winsAgainst === computerCard.id) {
    state.player.score++;
    return "PLAYER";
  }

  if (playerCard.losesTo === computerCard.id) {
    state.computer.score++;
    return "COMPUTER";
  }

  return "DRAW";
}

function getRandomCard() {
  const index = Math.floor(Math.random() * cards.length);
  return cards[index];
}
