
const cards = document.querySelectorAll(".card");

const timerDisplay = document.getElementById("timer");
const timeUpMessage = document.getElementById("timeUpMessage");
const winMessage = document.getElementById("winMessage");

const restartButton = document.getElementById("restartButton");
const winRestartButton = document.getElementById("winRestartButton");

let matched = 0;
let cardOne = null;
let cardTwo = null;

let disableDeck = false;
let gameEnded = false;

let timeLeft = 60;
let timerInterval = null;


// START THE TIMER
function startTimer() {
    clearInterval(timerInterval);

    timeLeft = 60;
    timerDisplay.textContent = "01:00";

    timerInterval = setInterval(() => {
        timeLeft--;

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        timerDisplay.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");

        if (timeLeft <= 0) {
            endGame();
        }

    }, 1000);
}


// END GAME WHEN TIME RUNS OUT
function endGame() {
    clearInterval(timerInterval);

    gameEnded = true;
    disableDeck = true;

    timeUpMessage.classList.remove("hidden");

    cards.forEach(card => {
        card.setAttribute("aria-disabled", "true");
    });
}


// FLIP CARDS
function flipCard(card) {

    if (
        gameEnded ||
        disableDeck ||
        card.classList.contains("flip") ||
        card.classList.contains("matched")
    ) {
        return;
    }

    card.classList.add("flip");

    if (!cardOne) {
        cardOne = card;
        return;
    }

    cardTwo = card;
    disableDeck = true;

    const imageOne = cardOne.querySelector(".back-view img").src;
    const imageTwo = cardTwo.querySelector(".back-view img").src;

    matchCards(imageOne, imageTwo);
}


// CHECK IF CARDS MATCH
function matchCards(img1, img2) {

    if (img1 === img2) {

        matched++;

        cardOne.classList.add("matched");
        cardTwo.classList.add("matched");

        cardOne.removeAttribute("aria-disabled");
        cardTwo.removeAttribute("aria-disabled");

        cardOne = null;
        cardTwo = null;

        disableDeck = false;

        // PLAYER WINS AFTER MATCHING ALL 8 PAIRS
        if (matched === 8) {

            clearInterval(timerInterval);

            gameEnded = true;
            disableDeck = true;

            winMessage.classList.remove("hidden");
        }

        return;
    }


    // INCORRECT MATCH
    setTimeout(() => {

        if (gameEnded) return;

        cardOne.classList.add("shake");
        cardTwo.classList.add("shake");

    }, 300);


    setTimeout(() => {

        if (gameEnded) return;

        cardOne.classList.remove("shake", "flip");
        cardTwo.classList.remove("shake", "flip");

        cardOne = null;
        cardTwo = null;

        disableDeck = false;

    }, 1000);
}


// SHUFFLE CARDS
function shuffleCard() {

    matched = 0;

    cardOne = null;
    cardTwo = null;

    disableDeck = false;

    const arr = [
        1, 2, 3, 4, 5, 6, 7, 8,
        1, 2, 3, 4, 5, 6, 7, 8
    ];

    // Randomize card order
    arr.sort(() => Math.random() - 0.5);

    cards.forEach((card, index) => {

        card.classList.remove("flip", "shake", "matched");

        card.removeAttribute("aria-disabled");

        const imgTag = card.querySelector(".back-view img");

        // Your images use WEBP format
        imgTag.src = `images/img-${arr[index]}.webp`;

        imgTag.alt = `Matching game symbol ${arr[index]}`;
    });
}


// RESTART GAME
function restartGame() {

    clearInterval(timerInterval);

    // Hide both messages
    timeUpMessage.classList.add("hidden");
    winMessage.classList.add("hidden");

    gameEnded = false;

    // Shuffle cards and restart timer
    shuffleCard();
    startTimer();
}


// BUTTON EVENT LISTENERS
restartButton.addEventListener("click", restartGame);

winRestartButton.addEventListener("click", restartGame);


// CARD CLICK EVENTS
cards.forEach(card => {

    card.addEventListener("click", () => {
        flipCard(card);
    });

    // Keyboard support
    card.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            flipCard(card);
        }

    });

});


// START THE GAME
shuffleCard();
startTimer();
