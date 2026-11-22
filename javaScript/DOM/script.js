const circle = document.querySelector(".container div");
const container = document.querySelector(".container");

let x = 0;
let y = 0;

const speed = 5;
const pressedKeys = {};

window.addEventListener("keydown", (e) => {
  pressedKeys[e.code] = true;
});

window.addEventListener("keyup", (e) => {
  pressedKeys[e.code] = false;
});

// const containerDimensions = container.getClientRects();

function animate() {
  if (pressedKeys["KeyW"]) {
    y -= speed;
  }
  if (pressedKeys["KeyA"]) {
    x -= speed;
  }
  if (pressedKeys["KeyS"]) {
    y += speed;
  }
  if (pressedKeys["KeyD"]) {
    x += speed;
  }

  circle.style.transform = `translate(${x}px, ${y}px)`;
  requestAnimationFrame(animate);
}

animate();
