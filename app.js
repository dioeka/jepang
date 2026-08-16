const HIRAGANA = [
  { char: 'あ', romaji: 'a' }, { char: 'い', romaji: 'i' }, { char: 'う', romaji: 'u' }, { char: 'え', romaji: 'e' }, { char: 'お', romaji: 'o' },
  { char: 'か', romaji: 'ka' }, { char: 'き', romaji: 'ki' }, { char: 'く', romaji: 'ku' }, { char: 'け', romaji: 'ke' }, { char: 'こ', romaji: 'ko' },
  { char: 'さ', romaji: 'sa' }, { char: 'し', romaji: 'shi' }, { char: 'す', romaji: 'su' }, { char: 'せ', romaji: 'se' }, { char: 'そ', romaji: 'so' },
  { char: 'た', romaji: 'ta' }, { char: 'ち', romaji: 'chi' }, { char: 'つ', romaji: 'tsu' }, { char: 'て', romaji: 'te' }, { char: 'と', romaji: 'to' },
  { char: 'な', romaji: 'na' }, { char: 'に', romaji: 'ni' }, { char: 'ぬ', romaji: 'nu' }, { char: 'ね', romaji: 'ne' }, { char: 'の', romaji: 'no' },
  { char: 'は', romaji: 'ha' }, { char: 'ひ', romaji: 'hi' }, { char: 'ふ', romaji: 'fu' }, { char: 'へ', romaji: 'he' }, { char: 'ほ', romaji: 'ho' },
  { char: 'ま', romaji: 'ma' }, { char: 'み', romaji: 'mi' }, { char: 'む', romaji: 'mu' }, { char: 'め', romaji: 'me' }, { char: 'も', romaji: 'mo' },
  { char: 'や', romaji: 'ya' }, { char: '', romaji: '' }, { char: 'ゆ', romaji: 'yu' }, { char: '', romaji: '' }, { char: 'よ', romaji: 'yo' },
  { char: 'ら', romaji: 'ra' }, { char: 'り', romaji: 'ri' }, { char: 'る', romaji: 'ru' }, { char: 'れ', romaji: 're' }, { char: 'ろ', romaji: 'ro' },
  { char: 'わ', romaji: 'wa' }, { char: '', romaji: '' }, { char: '', romaji: '' }, { char: '', romaji: '' }, { char: 'を', romaji: 'wo' },
  { char: 'ん', romaji: 'n' },
];

const KATAKANA = [
  { char: 'ア', romaji: 'a' }, { char: 'イ', romaji: 'i' }, { char: 'ウ', romaji: 'u' }, { char: 'エ', romaji: 'e' }, { char: 'オ', romaji: 'o' },
  { char: 'カ', romaji: 'ka' }, { char: 'キ', romaji: 'ki' }, { char: 'ク', romaji: 'ku' }, { char: 'ケ', romaji: 'ke' }, { char: 'コ', romaji: 'ko' },
  { char: 'サ', romaji: 'sa' }, { char: 'シ', romaji: 'shi' }, { char: 'ス', romaji: 'su' }, { char: 'セ', romaji: 'se' }, { char: 'ソ', romaji: 'so' },
  { char: 'タ', romaji: 'ta' }, { char: 'チ', romaji: 'chi' }, { char: 'ツ', romaji: 'tsu' }, { char: 'テ', romaji: 'te' }, { char: 'ト', romaji: 'to' },
  { char: 'ナ', romaji: 'na' }, { char: 'ニ', romaji: 'ni' }, { char: 'ヌ', romaji: 'nu' }, { char: 'ネ', romaji: 'ne' }, { char: 'ノ', romaji: 'no' },
  { char: 'ハ', romaji: 'ha' }, { char: 'ヒ', romaji: 'hi' }, { char: 'フ', romaji: 'fu' }, { char: 'ヘ', romaji: 'he' }, { char: 'ホ', romaji: 'ho' },
  { char: 'マ', romaji: 'ma' }, { char: 'ミ', romaji: 'mi' }, { char: 'ム', romaji: 'mu' }, { char: 'メ', romaji: 'me' }, { char: 'モ', romaji: 'mo' },
  { char: 'ヤ', romaji: 'ya' }, { char: '', romaji: '' }, { char: 'ユ', romaji: 'yu' }, { char: '', romaji: '' }, { char: 'ヨ', romaji: 'yo' },
  { char: 'ラ', romaji: 'ra' }, { char: 'リ', romaji: 'ri' }, { char: 'ル', romaji: 'ru' }, { char: 'レ', romaji: 're' }, { char: 'ロ', romaji: 'ro' },
  { char: 'ワ', romaji: 'wa' }, { char: '', romaji: '' }, { char: '', romaji: '' }, { char: '', romaji: '' }, { char: 'ヲ', romaji: 'wo' },
  { char: 'ン', romaji: 'n' },
];

let activeCategory = 'all';
let activeLevel = 'all';
let searchQuery = '';

function renderKanaGrid(data, containerId) {
  const grid = document.getElementById(containerId);
  grid.innerHTML = data.map(item => {
    if (!item.char) {
      return '<div class="kana-cell empty"></div>';
    }
    return `
      <div class="kana-cell" data-char="${item.char}" data-romaji="${item.romaji}">
        <span class="kana-char">${item.char}</span>
        <span class="kana-romaji">${item.romaji}</span>
      </div>
    `;
  }).join('');
}

function getFilteredVocabulary() {
  return VOCABULARY.filter(v => {
    const matchCategory = activeCategory === 'all' || v.category === activeCategory;
    const matchLevel = activeLevel === 'all' || v.level === activeLevel;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q
      || v.jp.includes(q)
      || v.romaji.toLowerCase().includes(q)
      || v.meaning.toLowerCase().includes(q);
    return matchCategory && matchLevel && matchSearch;
  });
}

function getLevelLabel(level) {
  return level === 'n5' ? 'N5' : 'N4';
}

function renderVocabulary() {
  const grid = document.getElementById('vocabGrid');
  const countEl = document.getElementById('vocabCount');
  const filtered = getFilteredVocabulary();

  countEl.textContent = `${filtered.length} / ${VOCABULARY.length} kata`;

  if (filtered.length === 0) {
    const levelHint = activeLevel === 'n5' && N4_HEAVY_CATEGORIES.includes(activeCategory)
      ? '<br><small>Pilih <strong>Semua Level</strong> atau <strong>N4</strong> untuk melihat lebih banyak kata.</small>'
      : '';
    grid.innerHTML = `<p class="vocab-empty">Tidak ada kosakata yang cocok.${levelHint}</p>`;
    return;
  }

  grid.innerHTML = filtered.map(v => `
    <div class="vocab-card" data-category="${v.category}" data-level="${v.level}">
      <div class="vocab-card-top">
        <span class="vocab-level vocab-level-${v.level}">${getLevelLabel(v.level)}</span>
        <span class="vocab-tag">${CATEGORY_LABELS[v.category] || v.category}</span>
      </div>
      <div class="vocab-jp">${v.jp}</div>
      <div class="vocab-romaji">${v.romaji}</div>
      <div class="vocab-meaning">${v.meaning}</div>
    </div>
  `).join('');
}

function setupNav() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => links.classList.remove('open'));
  });
}

function setupVocabFilters() {
  const filters = document.getElementById('vocabFilters');
  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;

    if (activeLevel === 'n5' && N4_HEAVY_CATEGORIES.includes(activeCategory)) {
      setActiveLevel('all');
    }

    renderVocabulary();
  });

  const levelFilters = document.getElementById('levelFilters');
  levelFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.level-btn');
    if (!btn) return;
    setActiveLevel(btn.dataset.level);
    renderVocabulary();
  });

  const search = document.getElementById('vocabSearch');
  search.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderVocabulary();
  });
}

function setActiveLevel(level) {
  activeLevel = level;
  const levelFilters = document.getElementById('levelFilters');
  levelFilters.querySelectorAll('.level-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.level === level);
  });
}

function setupKanaTooltip() {
  const tooltip = document.getElementById('kanaTooltip');
  const charEl = tooltip.querySelector('.tooltip-char');
  const romajiEl = tooltip.querySelector('.tooltip-romaji');

  document.querySelectorAll('.kana-cell:not(.empty)').forEach(cell => {
    cell.addEventListener('mouseenter', (e) => {
      charEl.textContent = cell.dataset.char;
      romajiEl.textContent = cell.dataset.romaji;
      tooltip.classList.remove('hidden');
    });

    cell.addEventListener('mousemove', (e) => {
      tooltip.style.left = e.clientX + 'px';
      tooltip.style.top = e.clientY + 'px';
    });

    cell.addEventListener('mouseleave', () => {
      tooltip.classList.add('hidden');
    });

    cell.addEventListener('click', () => {
      const utterance = new SpeechSynthesisUtterance(cell.dataset.char);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    });
  });
}

let quizState = {
  questions: [],
  current: 0,
  score: 0,
  total: 10,
};

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getQuizPool(mode) {
  if (mode === 'hiragana') return HIRAGANA.filter(k => k.char);
  if (mode === 'katakana') return KATAKANA.filter(k => k.char);
  if (mode === 'vocab-n5') return VOCABULARY.filter(v => v.level === 'n5');
  if (mode === 'vocab-n4') return VOCABULARY.filter(v => v.level === 'n4');
  return VOCABULARY;
}

function startQuiz() {
  const mode = document.getElementById('quizMode').value;
  const pool = getQuizPool(mode);
  quizState = {
    questions: shuffle(pool).slice(0, quizState.total),
    current: 0,
    score: 0,
    total: quizState.total,
    mode,
  };

  document.querySelector('.quiz-settings').classList.add('hidden');
  document.getElementById('quizArea').classList.remove('hidden');
  document.getElementById('quizResult').classList.add('hidden');
  document.getElementById('quizFeedback').classList.add('hidden');
  document.getElementById('quizCard').classList.remove('hidden');

  showQuestion();
}

function showQuestion() {
  const q = quizState.questions[quizState.current];
  const questionEl = document.getElementById('quizQuestion');
  const hintEl = document.getElementById('quizHint');
  const input = document.getElementById('quizInput');
  const progress = document.getElementById('progressFill');
  const counter = document.getElementById('quizCounter');

  if (quizState.mode.startsWith('vocab')) {
    questionEl.textContent = q.jp;
    hintEl.textContent = 'Ketik arti dalam Bahasa Indonesia';
  } else {
    questionEl.textContent = q.char;
    hintEl.textContent = 'Ketik romaji-nya';
  }

  input.value = '';
  input.focus();
  progress.style.width = ((quizState.current) / quizState.total * 100) + '%';
  counter.textContent = `${quizState.current + 1} / ${quizState.total}`;
}

function checkAnswer() {
  const q = quizState.questions[quizState.current];
  const input = document.getElementById('quizInput').value.trim().toLowerCase();
  const feedback = document.getElementById('quizFeedback');
  const feedbackText = document.getElementById('feedbackText');

  let correct = false;
  let answer = '';

  if (quizState.mode.startsWith('vocab')) {
    answer = q.meaning.toLowerCase();
    correct = input === answer || answer.includes(input) && input.length >= 3;
  } else {
    answer = q.romaji;
    correct = input === answer;
  }

  if (correct) quizState.score++;

  feedbackText.textContent = correct
    ? '✓ Benar!'
    : `✗ Salah. Jawaban: ${quizState.mode.startsWith('vocab') ? q.meaning : q.romaji}`;
  feedbackText.className = 'feedback-text ' + (correct ? 'correct' : 'wrong');

  document.getElementById('quizCard').classList.add('hidden');
  feedback.classList.remove('hidden');
}

function nextQuestion() {
  quizState.current++;

  if (quizState.current >= quizState.total) {
    showResult();
    return;
  }

  document.getElementById('quizFeedback').classList.add('hidden');
  document.getElementById('quizCard').classList.remove('hidden');
  showQuestion();
}

function showResult() {
  document.getElementById('quizArea').classList.add('hidden');
  document.getElementById('quizResult').classList.remove('hidden');

  const score = quizState.score;
  const total = quizState.total;
  document.getElementById('resultScore').textContent = `${score} / ${total}`;

  const pct = score / total;
  let message = 'Terus berlatih!';
  if (pct >= 0.9) message = 'Luar biasa! Kamu hebat! 🎉';
  else if (pct >= 0.7) message = 'Bagus sekali! Sedikit lagi sempurna.';
  else if (pct >= 0.5) message = 'Cukup baik, terus latihan ya!';

  document.getElementById('resultMessage').textContent = message;
}

function resetQuiz() {
  document.querySelector('.quiz-settings').classList.remove('hidden');
  document.getElementById('quizArea').classList.add('hidden');
  document.getElementById('quizResult').classList.add('hidden');
}

function setupQuiz() {
  document.getElementById('startQuiz').addEventListener('click', startQuiz);
  document.getElementById('submitAnswer').addEventListener('click', checkAnswer);
  document.getElementById('nextQuestion').addEventListener('click', nextQuestion);
  document.getElementById('retryQuiz').addEventListener('click', resetQuiz);

  document.getElementById('quizInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const feedback = document.getElementById('quizFeedback');
      if (feedback.classList.contains('hidden')) {
        checkAnswer();
      } else {
        nextQuestion();
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderKanaGrid(HIRAGANA, 'hiraganaGrid');
  renderKanaGrid(KATAKANA, 'katakanaGrid');
  renderVocabulary();
  setupNav();
  setupVocabFilters();
  setupKanaTooltip();
  setupQuiz();
});
