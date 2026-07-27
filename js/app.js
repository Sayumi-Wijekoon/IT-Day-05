const secretNumber = Math.floor(Math.random() * 10) + 1;
//console.log(secretNumber);

let attempts = 0;

function checkGuess() {
    const inputElement = document.getElementById("userGuess");
    const resultElement = document.getElementById("results");
    const attemptsElement = document.getElementById("attempts");

    const userGuess = parseInt(inputElement.value);

    if (isNaN(userGuess) || userGuess < 1 || userGuess > 10) {
        resultElement.textContent = "Please enter a number between 1 and 10";
        return;
    }

    attempts++;

    if (userGuess === secretNumber) {
        resultElement.textContent = "Your answer is correct!!";
        Swal.fire({
        title: "Congratulations...",
        text:"Your answer is Correct!!",
        icon: "success",
         draggable: true
         
});
       attemptsElement.textContent = `Attempts: ${attempts}`;

    } else {
        resultElement.textContent = "Incorrect! Try again.";
       Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Your answer is Incorrect!!",
  
});
        attemptsElement.textContent = `Attempts so far: ${attempts}`;
    }
}












//console.log(secretNumber);

//let attempts =0;
//let guessCorrectly = true;

//while(guessCorrectly){}







