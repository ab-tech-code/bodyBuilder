function toggleMenu() {
  const nav = document.getElementById('nav-menu');
  const hamburger = document.querySelector('.hamburger');

  nav.classList.toggle('active');
  hamburger.classList.toggle('open');
}

// Show alert messages
function showAlert(message, type = 'success') {
  const alertBox = document.createElement('div');
  alertBox.className = `alert ${type}`;
  alertBox.textContent = message;
  document.body.appendChild(alertBox);
  setTimeout(() => {
    alertBox.remove();
  }, 3000);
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

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = loginForm.querySelector('input[type="email"]').value;
    const password = loginForm.querySelector('input[type="password"]').value;

    const res = await fetch('http://localhost:3000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (res.ok) {
      showAlert('Logged in successfully!');
      // TODO: Redirect to a dashboard page
    } else {
      showAlert(data.message, 'error');
    }
  });
}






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

// Contact form submission
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('input[type="text"]').value;
      const email = contactForm.querySelector('input[type="email"]').value;
      const message = contactForm.querySelector('textarea').value;

      const res = await fetch('http://localhost:3000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();
      if (res.ok) {
        showAlert('Message sent successfully!');
        contactForm.reset();
      } else {
        showAlert(data.message, 'error');
      }
    });
  }
});
