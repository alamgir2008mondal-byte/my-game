const choices =
document.querySelectorAll(".choice");

const result =
document.getElementById("result");

const userScoreText =
document.getElementById("userScore");

const computerScoreText =
document.getElementById("computerScore");

const restartBtn =
document.getElementById("restartBtn");

const turnText =
document.getElementById("turnText");

/* Sounds */

const clickSound =
document.getElementById("clickSound");

const winSound =
document.getElementById("winSound");

const loseSound =
document.getElementById("loseSound");

const drawSound =
document.getElementById("drawSound");

/* Scores */

let userScore = 0;

let computerScore = 0;

/* Turn */

let currentTurn = "Alamgir";

/* Button Click */

choices.forEach(choice => {

  choice.addEventListener("click", ()=>{

    clickSound.play();

    const userChoice =
    choice.dataset.choice;

    const computerChoice =
    getComputerChoice();

    playGame(userChoice,
    computerChoice);

  });

});

/* Random Choice */

function getComputerChoice(){

  const options = [

    "rock",

    "paper",

    "scissors"

  ];

  const randomIndex =
  Math.floor(Math.random()*3);

  return options[randomIndex];

}

/* Game Logic */

function playGame(user, computer){

  /* Draw */

  if(user === computer){

    result.innerHTML =
    `🤝 Draw!
    Both chose ${user}`;

    drawSound.play();

  }

  /* Alamgir Win */

  else if(

    (user === "rock" &&
    computer === "scissors") ||

    (user === "paper" &&
    computer === "rock") ||

    (user === "scissors" &&
    computer === "paper")

  ){

    userScore++;

    userScoreText.innerHTML =
    userScore;

    result.innerHTML =
    `🎉 Alamgir Wins!
    ${user} beats ${computer}`;

    winSound.play();

    /* Celebration */

    document.body.style.background =
    "linear-gradient(135deg,#00ff99,#00ccff)";

    setTimeout(()=>{

      document.body.style.background =
      "linear-gradient(135deg,#111,#222)";

    },1000);

  }

  /* Rohan Win */

  else{

    computerScore++;

    computerScoreText.innerHTML =
    computerScore;

    result.innerHTML =
    `🔥 Rohan Wins!
    ${computer} beats ${user}`;

    loseSound.play();

    /* Celebration */

    document.body.style.background =
    "linear-gradient(135deg,#ff0044,#ff8800)";

    setTimeout(()=>{

      document.body.style.background =
      "linear-gradient(135deg,#111,#222)";

    },1000);

  }

  /* Turn Change */

  if(currentTurn === "Alamgir"){

    currentTurn = "Rohan";

    turnText.innerHTML =
    "🔥 Rohan Turn";

  }

  else{

    currentTurn = "Alamgir";

    turnText.innerHTML =
    "🎯 Alamgir Turn";

  }

}

/* Restart */

restartBtn.addEventListener("click", ()=>{

  userScore = 0;

  computerScore = 0;

  userScoreText.innerHTML = 0;

  computerScoreText.innerHTML = 0;

  result.innerHTML =
  "Choose Your Move";

  currentTurn = "Alamgir";

  turnText.innerHTML =
  "🎯 Alamgir Turn";

});