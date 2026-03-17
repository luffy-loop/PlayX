let coins = parseInt(localStorage.getItem("coins")) || 0;
let score = parseInt(localStorage.getItem("score")) || 0;

/* LOAD GAME */
function loadGame(game) {
  const area = document.getElementById("gameArea");
  clearInterval(window.loop);
  clearInterval(window.pipeLoop);

  if (game === "guess") {
    window.secret = Math.floor(Math.random() * 10) + 1;

    area.innerHTML = `
      <h2>Guess Number</h2>
      <p>Coins: ${coins} 💰</p>
      <input id="g" type="number">
      <button onclick="cg()">Check</button>
      <p id="r"></p>
    `;
  }

  if (game === "rps") {
    area.innerHTML = `
      <h2>RPS</h2>
      <p>Coins: ${coins} 💰</p>
      <button onclick="rps('rock')">Rock</button>
      <button onclick="rps('paper')">Paper</button>
      <button onclick="rps('scissors')">Scissors</button>
      <p id="r"></p>
    `;
  }

  if (game === "tic") {
    window.b = ["", "", "", "", "", "", "", "", ""];

    area.innerHTML = `
      <h2>Tic Tac Toe</h2>
      <div class="grid">
        ${b.map((_, i) => `<div onclick="move(${i})" class="cell"></div>`).join("")}
      </div>
    `;
  }

  if (game === "snake") {
    area.innerHTML = `
      <h2>Snake</h2>
      <p>Coins: ${coins} 💰</p>
      <canvas id="c" width="400" height="400"></canvas>
    `;
    snake();
  }

  if (game === "memory") {
    memoryGame();
  }

  if (game === "flappy") {
    area.innerHTML = `
      <h2>Flappy Bird</h2>
      <canvas id="f" width="300" height="400"></canvas>
    `;
    flappy();
  }
}

/* GUESS */
function cg() {
  const g = parseInt(document.getElementById("g").value);
  const r = document.getElementById("r");

  if (g === window.secret) {
    r.innerText = "🎉 Correct!";
    reward();
  } else {
    r.innerText = "❌ Try again";
  }
}

/* RPS */
function rps(user) {
  const choices = ["rock", "paper", "scissors"];
  const comp = choices[Math.floor(Math.random() * 3)];
  const r = document.getElementById("r");

  if (user === comp) r.innerText = "Draw";
  else if (
    (user === "rock" && comp === "scissors") ||
    (user === "paper" && comp === "rock") ||
    (user === "scissors" && comp === "paper")
  ) {
    r.innerText = "🎉 Win";
    reward();
  } else r.innerText = "😢 Lose";
}

/* TIC */
function move(i) {
  if (b[i]) return;

  b[i] = "X";
  updateBoard();

  let empty = b.map((v, i) => v === "" ? i : null).filter(v => v !== null);
  if (empty.length) {
    let rand = empty[Math.floor(Math.random() * empty.length)];
    b[rand] = "O";
    updateBoard();
  }
}

function updateBoard() {
  let cells = document.getElementsByClassName("cell");
  for (let i = 0; i < 9; i++) cells[i].innerText = b[i];
}

/* SNAKE */
function snake() {
  const c = document.getElementById("c");
  const ctx = c.getContext("2d");

  let s = [{ x: 200, y: 200 }];
  let dx = 20, dy = 0;
  let food = randFood();

  document.onkeydown = e => {
    if (e.key === "ArrowUp" && dy === 0) { dx = 0; dy = -20; }
    if (e.key === "ArrowDown" && dy === 0) { dx = 0; dy = 20; }
    if (e.key === "ArrowLeft" && dx === 0) { dx = -20; dy = 0; }
    if (e.key === "ArrowRight" && dx === 0) { dx = 20; dy = 0; }
  };

  window.loop = setInterval(() => {
    ctx.clearRect(0, 0, 400, 400);

    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, 20, 20);

    ctx.fillStyle = "lime";
    s.forEach(p => ctx.fillRect(p.x, p.y, 20, 20));

    let head = { x: s[0].x + dx, y: s[0].y + dy };

    if (
      head.x < 0 || head.y < 0 ||
      head.x >= 400 || head.y >= 400 ||
      s.some(p => p.x === head.x && p.y === head.y)
    ) {
      clearInterval(window.loop);
      alert("Game Over 🐍");
      return;
    }

    s.unshift(head);

    if (head.x === food.x && head.y === food.y) {
      reward();
      food = randFood();
    } else s.pop();

  }, 120);
}

function randFood() {
  return {
    x: Math.floor(Math.random() * 20) * 20,
    y: Math.floor(Math.random() * 20) * 20
  };
}

/* MEMORY */
function memoryGame() {
  let arr = ["🍎","🍎","🍌","🍌","🍇","🍇"].sort(() => 0.5 - Math.random());
  let area = document.getElementById("gameArea");

  area.innerHTML = arr.map((_, i) =>
    `<button onclick="flip(${i})" id="m${i}">?</button>`
  ).join("");

  window.mem = arr;
  window.sel = [];
}

function flip(i) {
  let btn = document.getElementById("m" + i);
  btn.innerText = mem[i];
  sel.push(i);

  if (sel.length === 2) {
    if (mem[sel[0]] === mem[sel[1]]) reward();
    else {
      setTimeout(() => {
        sel.forEach(i => document.getElementById("m" + i).innerText = "?");
      }, 500);
    }
    sel = [];
  }
}

/* FLAPPY */
function flappy() {
  const c = document.getElementById("f");
  const ctx = c.getContext("2d");

  let y = 200, v = 0, g = 0.5;
  let pipes = [], scoreF = 0;

  document.onclick = () => v = -8;

  function newPipe() {
    let top = Math.random() * 200;
    pipes.push({ x: 300, top, bottom: top + 120 });
  }

  function draw() {
    ctx.clearRect(0, 0, 300, 400);

    v += g;
    y += v;

    ctx.fillRect(50, y, 20, 20);

    pipes.forEach(p => {
      p.x -= 2;
      ctx.fillRect(p.x, 0, 40, p.top);
      ctx.fillRect(p.x, p.bottom, 40, 400);

      if (50 < p.x + 40 && 70 > p.x && (y < p.top || y + 20 > p.bottom)) end();
    });

    if (y < 0 || y > 400) end();

    ctx.fillText("Score: " + scoreF, 10, 20);
  }

  function end() {
    clearInterval(window.loop);
    clearInterval(window.pipeLoop);
    alert("Game Over 🐦");
    reward();
  }

  window.pipeLoop = setInterval(newPipe, 1500);
  window.loop = setInterval(draw, 30);
}

/* REWARD */
function reward() {
  coins += 10;
  score++;
  localStorage.setItem("coins", coins);
  localStorage.setItem("score", score);
}

/* SHOP */
function openShop() {
  document.getElementById("gameArea").innerHTML = `
    <h2>Shop</h2>
    <p>Coins: ${coins} 💰</p>
    <button onclick="buy(50)">Theme (50)</button>
  `;
}

function buy(price) {
  if (coins < price) return alert("Not enough coins");
  coins -= price;
  localStorage.setItem("coins", coins);
  alert("Purchased!");
  openShop();
}

/* SCORE */
function showLeaderboard() {
  let best = parseInt(localStorage.getItem("best")) || 0;

  if (score > best) {
    best = score;
    localStorage.setItem("best", best);
  }

  document.getElementById("gameArea").innerHTML = `
    <h2>Coins: ${coins} 💰</h2>
    <h3>Best Score: ${best}</h3>
  `;
}