/* ========================= script.js ========================= */

// Countdown Timer
const countdown = document.getElementById("countdown");
const eventDate = new Date("Oct 5, 2025 10:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance < 0) {
    countdown.innerHTML = "🚀 Competition Started!";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  countdown.innerHTML = ${days}d ${hours}h ${minutes}m ${seconds}s;
}, 1000);

// Registration Form
const regForm = document.getElementById("regForm");
const successMsg = document.getElementById("successMsg");

regForm.addEventListener("submit", function (e) {
  e.preventDefault();
  successMsg.textContent = "✅ Registration Successful!";
  regForm.reset();
});

// Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Dynamic Leaderboard (Auto Update Example)
let leaderboard = [
  { name: "Aryan", score: 98 },
  { name: "Meera", score: 95 },
  { name: "Rahul", score: 90 }
];

function updateLeaderboard() {
  const table = document.getElementById("leaderboardData");
  table.innerHTML = "";
  leaderboard.forEach((player, index) => {
    const row = `<tr>
      <td>${index + 1}</td>
      <td>${player.name}</td>
      <td>${player.score}</td>
    </tr>`;
    table.innerHTML += row;
  });
}

// Randomly update scores every 5 sec
setInterval(() => {
  leaderboard.forEach(p => p.score += Math.floor(Math.random() * 5 - 2));
  leaderboard.sort((a,b) => b.score - a.score);
  updateLeaderboard();
}, 5000);

updateLeaderboard();

// Smooth Scroll Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Login Form
const loginForm = document.getElementById("loginForm");
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("✅ Login Successful! (Here you can add real authentication)");
  loginForm.reset();
});