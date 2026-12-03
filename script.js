const cards = Array.from(document.querySelectorAll(".card"));

let matched = 0;
let firstCard = null;
let secondCard = null;
let lockBoard = false;

function flipCard(event) {
  const clickedCard = event.currentTarget;

  if (lockBoard || clickedCard === firstCard || clickedCard.classList.contains("matched")) {
    return;
  }

  clickedCard.classList.add("flip");

  if (!firstCard) {
    firstCard = clickedCard;
    return;
  }

  secondCard = clickedCard;
  lockBoard = true;

  const firstImage = firstCard.querySelector(".back-view img").getAttribute("src");
  const secondImage = secondCard.querySelector(".back-view img").getAttribute("src");

  if (firstImage === secondImage) {
    matched += 1;
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    resetTurn();

    if (matched === 8) {
      window.setTimeout(startNewGame, 1200);
    }
  } else {
    window.setTimeout(() => {
      firstCard.classList.add("shake");
      secondCard.classList.add("shake");
    }, 250);

    window.setTimeout(() => {
      firstCard.classList.remove("flip", "shake");
      secondCard.classList.remove("flip", "shake");
      resetTurn();
    }, 900);
  }
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function startNewGame() {
  matched = 0;
  resetTurn();

  const values = Array.from({ length: 8 }, (_, index) => index + 1);
  const deck = [...values, ...values];

  // Fisher-Yates shuffle
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  cards.forEach((card, index) => {
    card.classList.remove("flip", "shake", "matched");
    const image = card.querySelector(".back-view img");
    image.src = `images/img-${deck[index]}.webp`;
    image.alt = `Matching game symbol ${deck[index]}`;
    card.setAttribute("aria-label", "Reveal card");
  });
}

cards.forEach((card) => {
  card.addEventListener("click", flipCard);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.click();
    }
  });
});

startNewGame();
