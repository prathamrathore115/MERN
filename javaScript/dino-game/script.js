const obstacle = document.querySelector(".obstacales");
const bigObstacle = document.querySelector(".big-obstacales");
const flyingObstacle = document.querySelector('.flying-obstacales');

let rights = -20;
let rightB = -100;
let rightF = -200;
// while(right != 720){
const ball = document.querySelector(".ball");
// console.log(ballDim);
function isColliding(rect1, rect2) {
  return (
    rect1.left < rect2.right &&
    rect1.right > rect2.left &&
    rect1.top < rect2.bottom &&
    rect1.bottom > rect2.top
  );
}

const scoreContainer = document.querySelector('.score h1');
let score = 0;
setInterval(() => {
  score++;
}, 100);

setInterval(function () {
  const ballDim = ball.getBoundingClientRect();

  const dimention = obstacle.getBoundingClientRect();
  // console.log(Math.dimention.x)
  if (
    isColliding(ballDim, dimention) || isColliding(ballDim, bigObstacle.getBoundingClientRect() || isColliding(ballDim, flyingObstacle.getBoundingClientRect()))
  ) {
    window.alert("Game Over");
    rights = -20;
    rightB = -100;
    rightF = -200;
    scoreContainer.innerHTML = '';
    score = 0;  
  }

  scoreContainer.innerHTML = `${score}`;
  
  obstacle.style.right = `${rights}px`;
  bigObstacle.style.right = `${rightB}px`;
  flyingObstacle.style.right = `${rightF}px`;
  rights++;
  rightB++;
  rightF++;
  // console.log(right);
  if (rights == 720) {
    rights = -20;
  }
  if (rightB == 720) {
    rightB = -100;
  }
  if (rightF == 720) {
    rightF = -200;
  }
  
}, 5);
// }

const pressedKeys = {};

window.addEventListener("keypress", (e) => {
  // pressedKeys[e.code] = true;
  // if (pressedKeys["Space"]) {
    ball.style.transform = `translate(0px, -150px)`;
    setTimeout(() => {
        ball.style.transform = `translate(0px, 0px)`;
    },400)
  // }
});

// window.addEventListener("keyup", (e) => {
//   pressedKeys[e.code] = false;
//   ball.style.transform = `translate(0px, 0px)`;
// });
