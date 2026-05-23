const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const LANE_COUNT = 3;
const LANE_WIDTH = canvas.width / LANE_COUNT;
let lane = 1; // 0-left,1-center,2-right
let yPos = canvas.height - 80;
let speed = 5;
let score = 0;

// Load images (use placeholders if not present)
const playerImg = new Image();
playerImg.src = 'assets/player.png';
const obstacleImg = new Image();
obstacleImg.src = 'assets/obstacle.png';
const bgImg = new Image();
bgImg.src = 'assets/background.png';

let obstacles = [];

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft' && lane > 0) lane--;
  if (e.key === 'ArrowRight' && lane < LANE_COUNT - 1) lane++;
});

function spawnObstacle() {
  const laneIdx = Math.floor(Math.random() * LANE_COUNT);
  obstacles.push({
    x: laneIdx * LANE_WIDTH + (LANE_WIDTH - 50) / 2,
    y: -50
  });
}
setInterval(spawnObstacle, 1500);

function update() {
  obstacles.forEach(o => o.y += speed);
  obstacles = obstacles.filter(o => o.y < canvas.height + 50);

  // Collision detection
  obstacles.forEach(o => {
    const playerX = lane * LANE_WIDTH + (LANE_WIDTH - 50) / 2;
    if (
      o.y + 50 > yPos && o.y < yPos + 80 &&
      o.x < playerX + 50 && o.x + 50 > playerX
    ) {
      alert('Game Over! Score: ' + Math.floor(score));
      document.location.reload();
    }
  });

  speed += 0.001;
  score += 0.1;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // Background (simple fill if image not loaded)
  if (bgImg.complete) {
    ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);
  } else {
    ctx.fillStyle = '#333';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  // Player
  const playerX = lane * LANE_WIDTH + (LANE_WIDTH - 50) / 2;
  if (playerImg.complete) {
    ctx.drawImage(playerImg, playerX, yPos, 50, 80);
  } else {
    ctx.fillStyle = '#0f0';
    ctx.fillRect(playerX, yPos, 50, 80);
  }

  // Obstacles
  obstacles.forEach(o => {
    if (obstacleImg.complete) {
      ctx.drawImage(obstacleImg, o.x, o.y, 50, 50);
    } else {
      ctx.fillStyle = '#f00';
      ctx.fillRect(o.x, o.y, 50, 50);
    }
  });

  // UI
  ctx.fillStyle = '#fff';
  ctx.font = '20px sans-serif';
  ctx.fillText('Score: ' + Math.floor(score), 10, 30);
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}
loop();