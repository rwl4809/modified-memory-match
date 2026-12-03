const winMessage = document.getElementById("winMessage");
const winRestartButton = document.getElementById("winRestartButton");
const winMessage = document.getElementById("winMessage");
const winRestartButton = document.getElementById("winRestartButton");
const cards = document.querySelectorAll(".card");

let matched = 0;
let cardOne, cardTwo;
let disableDeck = false;

let timeLeft = 60;
let timerInterval;

const timerDisplay = document.getElementById("timer");
const timeUpMessage = document.getElementById("timeUpMessage");
const restartButton = document.getElementById("restartButton");

// Start countdown
function startTimer() {
    clearInterval(timerInterval);

    timeLeft = 60;
    timerDisplay.textContent = "01:00";

    timerInterval = setInterval(() => {
        timeLeft--;

        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;

        timerDisplay.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            disableDeck = true;

            cards.forEach(card => {
                card.removeEventListener("click", flipCard);
            });

            timeUpMessage.classList.remove("hidden");
        }
    }, 1000);
}

// Flip cards
function flipCard({ target: clickedCard }) {

    if (
        cardOne !== clickedCard &&
        !disableDeck &&
        !clickedCard.classList.contains("flip")
    ) {
        clickedCard.classList.add("flip");

        if (!cardOne) {
            cardOne = clickedCard;
            return;
        }

        cardTwo = clickedCard;
        disableDeck = true;

        let cardOneImg = cardOne.querySelector(".back-view img").src;
        let cardTwoImg = cardTwo.querySelector(".back-view img").src;

        matchCards(cardOneImg, cardTwoImg);
    }
}

// Check matching cards
function matchCards(img1, img2) {

    if (img1 === img2) {
matched++;

if (matched === 8) {
    clearInterval(timerInterval);
    disableDeck = true;

    winMessage.classList.remove("hidden");
}
// Player wins after matching all 8 pairs
// Player wins after matching all 8 pairs
if (matched === 8) {
    clearInterval(timerInterval);

    disableDeck = true;

    cards.forEach(card => {
        card.removeEventListener("click", flipCard);
    });

    winMessage.classList.remove("hidden");
}
        matched++;

        cardOne.removeEventListener("click", flipCard);
        cardTwo.removeEventListener("click", flipCard);

        cardOne = cardTwo = null;
        disableDeck = false;

        // All 8 pairs matched
        if (matched === 8) {
            clearInterval(timerInterval);
        }

        return;
    }

    setTimeout(() => {
        cardOne.classList.add("shake");
        cardTwo.classList.add("shake");
    }, 400);

    setTimeout(() => {
        cardOne.classList.remove("shake", "flip");
        cardTwo.classList.remove("shake", "flip");

        cardOne = cardTwo = null;
        disableDeck = false;
    }, 1200);
}

// Shuffle cards
function shuffleCard() {

    matched = 0;
    disableDeck = false;
    cardOne = cardTwo = null;

    let arr = [
        1, 2, 3, 4, 5, 6, 7, 8,
        1, 2, 3, 4, 5, 6, 7, 8
    ];

    // Shuffle array
    arr.sort(() => Math.random() - 0.5);

    cards.forEach((card, i) => {

        card.classList.remove("flip", "shake");

        let imgTag = card.querySelector(".back-view img");

        imgTag.src = `images/img-${arr[i]}.png`;

        card.removeEventListener("click", flipCard);
        card.addEventListener("click", flipCard);
    });
}

function restartGame() {

winRestartButton.addEventListener("click", restartGame);

    shuffleCard();

    startTimer();
}
// Restart button
restartButton.addEventListener("click", restartGame);
winRestartButton.addEventListener("click", restartGame);
// Start game
shuffleCard();
startTimer();
