function startGame() {

    //Generate random number 1-10
    //math.floor() = 0 to 9
    let randomNumber = Math.floor(Math.random() * 10) + 1;
    //max attempts
    let attempts = 3;

    for (let i = 0; i < attempts; i++) {
        let guess = prompt("Enter your guess (1-10):");

        //check users number
        if (guess == randomNumber) {
            alert("Congratulations! You guessed the number!");
            return;

        } else if(guess < randomNumber) {
            alert("Too low! Try again.");

        } else {
            alert("Too high! Try again.");
        }
    }
    alert("Game over! The correct number was " + randomNumber);
}
