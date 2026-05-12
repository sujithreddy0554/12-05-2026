const board = document.getElementById("gameBoard");
const scoreText = document.getElementById("score");
const highScoreText = document.getElementById("highScore");
const gameOverText = document.getElementById("gameOver");
const popup = document.getElementById("popup");

const boardSize = 25;

// SNAKE START POSITION
let snake = [
  { x: 12, y: 12 }
];

// FOOD POSITION
let food = randomFood();

// SNAKE DIRECTION
let direction = { x: 1, y: 0 };

// SCORE
let score = 0;

// HIGH SCORE
let highScore = localStorage.getItem("snakeHighScore") || 0;

highScoreText.innerText = highScore;

// GAME SPEED
let gameSpeed = 120;

let gameInterval;

// START GAME
function startGame(){

  clearInterval(gameInterval);

  gameInterval = setInterval(updateGame, gameSpeed);
}

// DRAW GAME
function drawGame(){

  board.innerHTML = "";

  // DRAW SNAKE
  snake.forEach((part, index) => {

    const snakeElement = document.createElement("div");

    snakeElement.style.gridColumnStart = part.x;
    snakeElement.style.gridRowStart = part.y;

    snakeElement.classList.add("snake");

    // SNAKE HEAD COLOR
    if(index === 0){

      snakeElement.style.background = "#00ffcc";
    }

    board.appendChild(snakeElement);
  });

  // DRAW FOOD
  const foodElement = document.createElement("div");

  foodElement.style.gridColumnStart = food.x;
  foodElement.style.gridRowStart = food.y;

  foodElement.classList.add("food");

  board.appendChild(foodElement);
}

// UPDATE GAME
function updateGame(){

  const head = {

    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y
  };

  // WALL COLLISION
  if(
    head.x < 1 ||
    head.y < 1 ||
    head.x > boardSize ||
    head.y > boardSize
  ){

    endGame();
    return;
  }

  // SELF COLLISION
  for(let i = 1; i < snake.length; i++){

    if(
      head.x === snake[i].x &&
      head.y === snake[i].y
    ){

      endGame();
      return;
    }
  }

  // MOVE SNAKE
  snake.unshift(head);

  // EAT FOOD
  if(
    head.x === food.x &&
    head.y === food.y
  ){

    // SCORE +10
    score += 10;

    // UPDATE SCORE
    scoreText.innerText = score;

    // SAVE HIGH SCORE
    if(score > highScore){

      highScore = score;

      localStorage.setItem(
        "snakeHighScore",
        highScore
      );

      highScoreText.innerText = highScore;

      // SHOW POPUP
      popup.classList.add("show");

      // HIDE POPUP
      setTimeout(() => {

        popup.classList.remove("show");

      }, 3000);
    }

    // INCREASE GAME SPEED
    if(gameSpeed > 60){

      gameSpeed -= 2;

      clearInterval(gameInterval);

      startGame();
    }

    // GENERATE NEW FOOD
    food = randomFood();

  }else{

    // REMOVE LAST PART
    snake.pop();
  }

  drawGame();
}

// RANDOM FOOD
function randomFood(){

  let newFood;

  while(true){

    newFood = {

      x: Math.floor(Math.random() * boardSize) + 1,

      y: Math.floor(Math.random() * boardSize) + 1
    };

    let collision = snake.some(

      part =>
        part.x === newFood.x &&
        part.y === newFood.y
    );

    if(!collision) break;
  }

  return newFood;
}

// END GAME
function endGame(){

  clearInterval(gameInterval);

  gameOverText.style.display = "block";
}

// RESTART GAME
function restartGame(){

  // RESET SNAKE
  snake = [
    { x: 12, y: 12 }
  ];

  // RESET DIRECTION
  direction = { x: 1, y: 0 };

  // RESET FOOD
  food = randomFood();

  // RESET SCORE
  score = 0;

  scoreText.innerText = score;

  // RESET SPEED
  gameSpeed = 120;

  // HIDE GAME OVER
  gameOverText.style.display = "none";

  // DRAW GAME
  drawGame();

  // START AGAIN
  startGame();
}


// RESET HIGH SCORE
function resetHighScore(){

  // REMOVE FROM STORAGE
  localStorage.removeItem("snakeHighScore");

  // RESET VALUE
  highScore = 0;

  // UPDATE UI
  highScoreText.innerText = highScore;

  // POPUP MESSAGE
  popup.innerText = "🗑 High Score Reset!";

  popup.classList.add("show");

  setTimeout(()=>{

    popup.classList.remove("show");

    // RESTORE ORIGINAL TEXT
    popup.innerText =
    "🎉 Congratulations! New High Score!";

  },3000);
}

// KEYBOARD CONTROLS
document.addEventListener("keydown", (e) => {

  switch(e.key){

    case "ArrowUp":

      if(direction.y !== 1){

        direction = { x: 0, y: -1 };
      }

      break;

    case "ArrowDown":

      if(direction.y !== -1){

        direction = { x: 0, y: 1 };
      }

      break;

    case "ArrowLeft":

      if(direction.x !== 1){

        direction = { x: -1, y: 0 };
      }

      break;

    case "ArrowRight":

      if(direction.x !== -1){

        direction = { x: 1, y: 0 };
      }

      break;
  }
});

// INITIAL DRAW
drawGame();

// START GAME
startGame();