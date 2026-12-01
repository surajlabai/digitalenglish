/* ============ STATE ============ */
let currentMode = null;      // 'translation' | 'grammar'
let currentLevel = null;     // 'basic' | 'hard' | 'advance'
let currentChapter = null;
let gameState = {
  sentences: [],
  currentIndex: 0,
  score: 0,
  placed: [],
  available: []
};

/* ============ SCREEN NAVIGATION ============ */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============ HOME → LEVEL SELECT ============ */
function goToLevelSelect(mode) {
  currentMode = mode;
  const data = mode === 'translation' ? translationData : grammarData;
  const levelMeta = {
    basic:   { icon: '🌱', title: 'Basic',   desc: 'Foundation — simple sentences aur rules' },
    hard:    { icon: '🔥', title: 'Hard',    desc: 'Intermediate — longer sentences, tricky grammar' },
    advance: { icon: '🚀', title: 'Advance', desc: 'Pro level — complex structures' }
  };
  const optionsEl = document.getElementById('levelOptions');
  optionsEl.innerHTML = '';
  ['basic', 'hard', 'advance'].forEach(lvl => {
    const meta = levelMeta[lvl];
    const count = data[lvl]?.chapters?.length || 0;
    const card = document.createElement('div');
    card.className = 'option-card';
    card.innerHTML = `
      <div class="icon">${meta.icon}</div>
      <h2>${meta.title}</h2>
      <p>${meta.desc}</p>
      <p class="level-meta">${count} chapters</p>
    `;
    card.onclick = () => goToChapters(lvl);
    optionsEl.appendChild(card);
  });
  showScreen('screen-levels');
}

/* ============ LEVEL → CHAPTERS ============ */
function goToChapters(level) {
  currentLevel = level;
  const data = currentMode === 'translation' ? translationData : grammarData;
  const levelData = data[level];
  const grid = document.getElementById('chapterGrid');
  document.getElementById('chaptersTitle').textContent =
    `${levelData.name} — ${currentMode === 'translation' ? 'Translation' : 'Grammar'}`;
  grid.innerHTML = '';
  levelData.chapters.forEach((ch, idx) => {
    const card = document.createElement('div');
    card.className = 'topic-card';
    card.innerHTML = `
      <div class="num">${idx + 1}</div>
      <h4>${ch.title}</h4>
      <p class="chapter-desc">${ch.description || ''}</p>
    `;
    card.onclick = () => openChapter(ch);
    grid.appendChild(card);
  });
  showScreen('screen-chapters');
}

function backToLevels() {
  goToLevelSelect(currentMode);
}

/* ============ OPEN CHAPTER ============ */
function openChapter(chapter) {
  currentChapter = chapter;
  if (currentMode === 'translation') startTranslationGame(chapter);
  else startGrammarLesson(chapter);
}

/* ============ TRANSLATION GAME ============ */
function startTranslationGame(chapter) {
  gameState = {
    sentences: chapter.sentences,
    currentIndex: 0,
    score: 0,
    placed: [],
    available: []
  };
  loadSentence();
  showScreen('screen-translation-game');
}

function loadSentence() {
  const s = gameState.sentences[gameState.currentIndex];
  document.getElementById('hindiSentence').textContent = s.hindi;
  document.getElementById('feedback').textContent = '';
  document.getElementById('feedback').className = 'feedback';

  gameState.available = [...s.words].sort(() => Math.random() - 0.5);
  gameState.placed = [];

  renderWordBank();
  renderDropZone();
  updateProgress();
}

function renderWordBank() {
  const bank = document.getElementById('wordBank');
  bank.innerHTML = '';
  gameState.available.forEach((w, i) => {
    const chip = document.createElement('div');
    chip.className = 'word-chip';
    chip.textContent = w;
    chip.onclick = () => placeWord(i);
    bank.appendChild(chip);
  });
}

function renderDropZone() {
  const zone = document.getElementById('dropZone');
  zone.innerHTML = '';
  gameState.placed.forEach((w, i) => {
    const chip = document.createElement('div');
    chip.className = 'word-chip placed';
    chip.textContent = w;
    chip.onclick = () => removeWord(i);
    zone.appendChild(chip);
  });
}

function placeWord(index) {
  const w = gameState.available.splice(index, 1)[0];
  gameState.placed.push(w);
  renderWordBank();
  renderDropZone();
}

function removeWord(index) {
  const w = gameState.placed.splice(index, 1)[0];
  gameState.available.push(w);
  renderWordBank();
  renderDropZone();
}

function updateProgress() {
  const total = gameState.sentences.length;
  const done = gameState.currentIndex;
  document.getElementById('progressFill').style.width = `${(done / total) * 100}%`;
  document.getElementById('scoreText').textContent = `Score: ${gameState.score}`;
}

function resetGame() {
  const s = gameState.sentences[gameState.currentIndex];
  gameState.placed = [];
  gameState.available = [...s.words].sort(() => Math.random() - 0.5);
  document.getElementById('feedback').textContent = '';
  document.getElementById('feedback').className = 'feedback';
  renderWordBank();
  renderDropZone();
}

function checkAnswer() {
  const s = gameState.sentences[gameState.currentIndex];
  const userAnswer = gameState.placed.join(' ').trim().toLowerCase();
  const correctAnswer = s.english.trim().toLowerCase();
  const fb = document.getElementById('feedback');

  if (userAnswer === correctAnswer) {
    fb.textContent = '✅ Correct! Shabash!';
    fb.className = 'feedback correct';
    gameState.score += 10;
    updateProgress();
    setTimeout(() => {
      gameState.currentIndex++;
      if (gameState.currentIndex >= gameState.sentences.length) showResult();
      else loadSentence();
    }, 1000);
  } else {
    fb.textContent = '❌ Galat — phir try karo!';
    fb.className = 'feedback wrong';
  }
}

function showResult() {
  const total = gameState.sentences.length;
  const maxScore = total * 10;
  document.getElementById('resultTitle').textContent =
    gameState.score === maxScore ? '🏆 Perfect!' : '🎉 Done!';
  document.getElementById('resultText').textContent =
    `Score: ${gameState.score} / ${maxScore} — ${total} sentences complete!`;
  showScreen('screen-result');
}

function restartChapter() {
  startTranslationGame(currentChapter);
}

function exitGame() {
  goToChapters(currentLevel);
}

/* ============ GRAMMAR LESSON ============ */
function startGrammarLesson(chapter) {
  document.getElementById('grammarTitle').textContent = chapter.title;
  const content = document.getElementById('grammarContent');
  content.innerHTML = '';

  chapter.content.forEach(block => {
    let el = null;
    switch (block.type) {
      case 'heading':
        el = document.createElement('h4');
        el.textContent = block.text;
        break;
      case 'paragraph':
        el = document.createElement('p');
        el.textContent = block.text;
        break;
      case 'formula':
        el = document.createElement('div');
        el.className = 'formula';
        el.textContent = block.text;
        break;
      case 'example':
        el = document.createElement('div');
        el.className = 'example';
        el.textContent = block.text;
        break;
      case 'list':
        el = document.createElement('ul');
        block.items.forEach(item => {
          const li = document.createElement('li');
          li.textContent = item;
          el.appendChild(li);
        });
        break;
    }
    if (el) content.appendChild(el);
  });

  showScreen('screen-grammar-lesson');
}

function exitGrammar() {
  goToChapters(currentLevel);
}
