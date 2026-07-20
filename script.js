const openButton = document.getElementById('openInvitation');
const intro = document.getElementById('intro');
const mainContent = document.getElementById('mainContent');
const music = document.getElementById('backgroundMusic');
const musicButton = document.getElementById('musicButton');

let musicStarted = false;

function startMusic() {
  music.volume = 0.45;
  music.play()
    .then(() => {
      musicStarted = true;
      musicButton.classList.add('playing');
      musicButton.setAttribute('aria-label', 'Мусиқани ўчириш');
    })
    .catch(() => {
      musicStarted = false;
      musicButton.classList.remove('playing');
    });
}

openButton.addEventListener('click', () => {
  openButton.classList.add('is-opening');

  window.setTimeout(() => {
    intro.classList.add('opened');
    mainContent.classList.add('visible');
    mainContent.setAttribute('aria-hidden', 'false');
    document.body.classList.remove('locked');
    startMusic();
  }, 1250);
});

musicButton.addEventListener('click', () => {
  if (music.paused) {
    startMusic();
  } else {
    music.pause();
    musicStarted = false;
    musicButton.classList.remove('playing');
    musicButton.setAttribute('aria-label', 'Мусиқани ёқиш');
  }
});

music.addEventListener('error', () => {
  musicButton.title = 'assets/music/wedding-music.mp3 файлини ўз мусиқангиз билан алмаштиринг';
});

const weddingDate = new Date('2026-08-08T11:00:00+05:00').getTime();
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const countdown = document.getElementById('countdown');
const countdownFinished = document.getElementById('countdownFinished');

const pad = (value) => String(value).padStart(2, '0');

function updateCountdown() {
  const distance = weddingDate - Date.now();

  if (distance <= 0) {
    countdown.hidden = true;
    countdownFinished.hidden = false;
    return;
  }

  const day = 1000 * 60 * 60 * 24;
  const hour = 1000 * 60 * 60;
  const minute = 1000 * 60;

  daysEl.textContent = pad(Math.floor(distance / day));
  hoursEl.textContent = pad(Math.floor((distance % day) / hour));
  minutesEl.textContent = pad(Math.floor((distance % hour) / minute));
  secondsEl.textContent = pad(Math.floor((distance % minute) / 1000));
}

updateCountdown();
setInterval(updateCountdown, 1000);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.section-reveal').forEach((section) => revealObserver.observe(section));
