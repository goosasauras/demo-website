const sparkleBtn = document.getElementById('sparkle-btn');
const heartsContainer = document.getElementById('floating-hearts');
const emojis = ['🎀', '💖', '🍓', '✨', '🌸', '♡'];

function spawnHearts(count = 12) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.classList.add('heart-particle');
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    heart.style.left = Math.random() * 95 + 'vw';
    heart.style.top = (65 + Math.random() * 25) + 'vh';
    heart.style.animationDuration = (1.5 + Math.random() * 1.2) + 's';
    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 2600);
  }
}

sparkleBtn.addEventListener('click', () => {
  spawnHearts(16);
});

let bows = 5;
const bowCountEl = document.getElementById('bow-count');
const addBowBtn = document.getElementById('add-bow-btn');

addBowBtn.addEventListener('click', () => {
  bows++;
  bowCountEl.textContent = bows;
  spawnHearts(6);
});

const moodItems = document.querySelectorAll('.mood-item');
const moodMessage = document.getElementById('mood-message');

moodItems.forEach((item) => {
  item.addEventListener('click', () => {
    moodMessage.textContent = item.getAttribute('data-msg');
    spawnHearts(5);
  });
});

const noteForm = document.getElementById('note-form');
const notesList = document.getElementById('notes-list');

noteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const nameInput = document.getElementById('visitor-name');
  const noteInput = document.getElementById('visitor-note');

  const li = document.createElement('li');
  li.innerHTML = `<strong>🎀 ${escapeHTML(nameInput.value)}:</strong> ${escapeHTML(noteInput.value)}`;
  notesList.prepend(li);

  nameInput.value = '';
  noteInput.value = '';
  spawnHearts(8);
});

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
