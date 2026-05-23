const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const LANE_COUNT = 3;
const LANE_WIDTH = canvas.width / LANE_COUNT;
let lane = 1;
let yPos = canvas.height - 100;
let speed = 6;
let score = 0;
let gameOver = false;

let obstacles = [];

document.addEventListener('keydown', e => {
  if (gameOver) return;
  if (e.key === 'ArrowLeft' && lane > 0) lane--;
  if (e.key === 'ArrowRight' && lane < LANE_COUNT - 1) lane++;
});

function spawnObstacle() {
  if (gameOver) return;
  const laneIdx = Math.floor(Math.random() * LANE_COUNT);
  obstacles.push({
    x: laneIdx * LANE_WIDTH + (LANE_WIDTH - 40) / 2,
    y: -40
  });
  if (!gameOver) setTimeout(spawnObstacle, 1200);
}

function update() {
  if (gameOver) return;

  obstacles.forEach(o => o.y += speed);
  obstacles = obstacles.filter(o => o.y < canvas.height + 50);

  const playerX = lane * LANE_WIDTH + (LANE_WIDTH - 40) / 2;

  obstacles.forEach(o => {
    if (
      o.y + 40 > yPos && o.y < yPos + 60 &&
      o.x < playerX + 40 && o.x + 40 > playerX
    ) {
      gameOver = true;
    }
  });

  if (!gameOver) {
    speed += 0.001;
    score += 0.1;
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw lanes
  ctx.strokeStyle = '#555';
  ctx.lineWidth = 2;
  for (let i = 1; i < LANE_COUNT; i++) {
    ctx.beginPath();
    ctx.moveTo(i * LANE_WIDTH, 0);
    ctx.lineTo(i * LANE_WIDTH, canvas.height);
    ctx.stroke();
  }

  // Draw road
  ctx.fillStyle = '#444';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw player
  const playerX = lane * LANE_WIDTH + (LANE_WIDTH - 40) / 2;
  ctx.fillStyle = '#00ff00';
  ctx.fillRect(playerX, yPos, 40, 60);

  // Draw obstacle
  ctx.fillStyle = '#ff0000';
  obstacles.forEach(o => ctx.fillRect(o.x, o.y, 40, 40));

  // Draw score
  ctx.fillStyle = '#fff';
  ctx.font = '24px Arial';
  ctx.fillText('Score: ' + Math.floor(score), 20, 40);

  if (gameOver) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.font = '40px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2);
    ctx.font = '20px Arial';
    ctx.fillText('Score: ' + Math.floor(score), canvas.width / 2, canvas.height / 2 + 40);
    ctx.fillText('Press F5 to restart', canvas.width / 2, canvas.height / 2 + 70);
  }
}

function loop() {
  if (!gameOver) {
    update();
  }
  draw();
  requestAnimationFrame(loop);
}

// Start game
spawnObstacle();
loop();