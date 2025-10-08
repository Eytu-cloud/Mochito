const envelope = document.getElementById('envelope');
const kitty = document.getElementById('kitty');
const text = document.getElementById('text');
const music = document.getElementById('music');
let open = false;

// 💌 Clic en la carta
envelope.addEventListener('click', () => {
  if (!open) {
    open = true;
    envelope.classList.add('open');
    kitty.classList.add('show');
    text.classList.add('show');
    startHeartRain();

    // 💫 Desaparece suavemente
    setTimeout(() => {
      envelope.classList.add('fade');
    }, 1000);
  }
});

// 🐱 Clic en Hello Kitty → guarda la carta
kitty.addEventListener('click', () => {
  if (open) {
    kitty.classList.remove('show');
    text.classList.remove('show');
    envelope.classList.remove('fade');
    stopHeartRain();

    setTimeout(() => {
      envelope.classList.remove('open');
      open = false;
    }, 600);
  }
});

/* ❤️ Lluvia de corazones */
let heartInterval;

function startHeartRain() {
  heartInterval = setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
  }, 200);
}

function stopHeartRain() {
  clearInterval(heartInterval);
}

/* 🎵 Reproducir música en navegadores con restricción */
document.addEventListener("click", () => {
  music.play().catch(() => {});
});
