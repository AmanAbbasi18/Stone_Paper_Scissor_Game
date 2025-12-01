let userScore = 0;
let compScore = 0;

let userScorePara = document.querySelector("#user-score");
let compScorePara = document.querySelector("#comp-score");

const msg = document.querySelector("#msg");

const genCompChoice = () => {
    const options = ["rock" , "paper" , "scissors"];
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
}

const playGame = (userChoice) => {
    //console.log("user choice = ", userChoice);
    //Genenrate computer choice
    const compChoice = genCompChoice();
    //console.log("computer choice = ", compChoice);
    
    //now, to put conds to know who won b/w two.
    if(userChoice === compChoice) {
        drawGame(userChoice, compChoice);
    } else {
        let userWin = true;
        if(userChoice === "rock") { //comp -> paper, scissors
            userWin = compChoice === "paper" ? false : true;
        } else if(userChoice === "paper") {  //comp -> scissors, rock
            userWin = compChoice === "scissors" ? false : true;
        } else {  //comp -> rock, paper
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, compChoice);
    }
}

const drawGame = (userChoice, compChoice) => {
    //console.log("Game was Draw!");   
    msg.innerText = `GAME was DRAW!  You both put ${userChoice}`;
    msg.style.backgroundColor = "#080808";
}

const showWinner = function(userWin, userChoice, compChoice) {
    if(userWin) {
        //console.log("You Win!");  
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You WIN!  Your ${userChoice} beats ${compChoice}`;  
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        //console.log("You Lose!");
        msg.innerText = `You LOSE!  ${compChoice} beats your ${userChoice}`;        
        msg.style.backgroundColor = "red";
    }
}



window.addEventListener("DOMContentLoaded", () => {
    const choices = document.querySelectorAll(".choice");

    choices.forEach(choice => {
        //console.log(choice);
        choice.addEventListener("click", () => {
            const userChoice = choice.getAttribute("id");
            console.log("choice was clicked!",userChoice);  
            playGame(userChoice);      
        });
    });
});
