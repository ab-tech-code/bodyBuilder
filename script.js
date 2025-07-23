function toggleMenu() {
  const nav = document.getElementById('nav-menu');
  const hamburger = document.querySelector('.hamburger');

  nav.classList.toggle('active');
  hamburger.classList.toggle('open');
}




const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// Switch to Sign-Up
function switchToSignup() {
  loginForm.classList.remove('active');
  signupForm.classList.add('active');
}

// Switch back to Login
function switchToLogin() {
  signupForm.classList.remove('active');
  loginForm.classList.add('active');
}

// Simulate sign-up success
signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Sign-up successful!');
  switchToLogin();
});

// Optional login success alert
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Logged in successfully!');
});






// 🕒 Timer
let time = 60;
let timer;
let isRunning = false;

function updateDisplay() {
  const display = document.getElementById('countdown');
  let mins = Math.floor(time / 60);
  let secs = time % 60;
  display.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      if (time > 0) {
        time--;
        updateDisplay();
      }
    }, 1000);
  }
}
function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}
function resetTimer() {
  clearInterval(timer);
  time = 60;
  isRunning = false;
  updateDisplay();
}
updateDisplay();

// 📊 Chart
const ctx = document.getElementById('progressChart').getContext('2d');
const progressChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [{
      label: 'Bodyweight (kg)',
      data: [80, 82, 83, 85],
      borderColor: '#e60000',
      fill: false
    }]
  },
  options: {
    responsive: true
  }
});

// 🔔 Notification
function notifyUser(message) {
  if (!("Notification" in window)) {
    alert("Browser doesn’t support notifications.");
  } else if (Notification.permission === "granted") {
    new Notification(message);
  } else if (Notification.permission !== "denied") {
    Notification.requestPermission().then(permission => {
      if (permission === "granted") {
        new Notification(message);
      }
    });
  }
}
setTimeout(() => {
  notifyUser("💥 Time to log today's workout or stretch!");
}, 600000);
