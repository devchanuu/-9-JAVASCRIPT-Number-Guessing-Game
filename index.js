
const minNum = 1;
const maxNum = 100;

const answer = Math.floor(
    Math.random() * (maxNum - minNum + 1)
) + minNum;

let attempts = 0;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");

guessBtn.addEventListener("click", function () {

    const guess = Number(guessInput.value);

    if (guessInput.value === "" || !Number.isInteger(guess)) {
        message.textContent = "Please enter a valid number!";
    }

    else if (guess < minNum || guess > maxNum) {
        message.textContent = "Enter a number between 1 and 100!";
    }

    else {
        attempts++;

        attemptsDisplay.textContent = `Attempts: ${attempts}`;

        if (guess < answer) {
            message.textContent = "TOO LOW! TRY AGAIN 👇";
        }

        else if (guess > answer) {
            message.textContent = "TOO HIGH! TRY AGAIN 👆";
        }

        else {
            message.textContent = `CORRECT! 🎉 Answer: ${answer}`;
            guessBtn.disabled = true;
        }
    }

    guessInput.value = "";
});
