const feedbackForm = document.getElementById('feedbackForm');
const recordsList = document.getElementById('recordsList');
const resultSection = document.getElementById('result');
const resetButton = document.getElementById('resetButton');
const resultProblem = document.getElementById('resultProblem');
const resultResonate1 = document.getElementById('resultResonate1');
const resultAspects1 = document.getElementById('resultAspects1');
const resultConcerns1 = document.getElementById('resultConcerns1');
const resultMissing1 = document.getElementById('resultMissing1');
const resultResonate2 = document.getElementById('resultResonate2');
const resultAspects2 = document.getElementById('resultAspects2');
const resultConcerns2 = document.getElementById('resultConcerns2');
const resultMissing2 = document.getElementById('resultMissing2');
const resultAlternative1 = document.getElementById('resultAlternative1');
const resultEasiest1 = document.getElementById('resultEasiest1');
const resultAlternative2 = document.getElementById('resultAlternative2');
const resultEasiest2 = document.getElementById('resultEasiest2');

const STORAGE_KEY = 'founderToolkitFeedbackRecords';

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getStoredRecords() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return [];
  }

  try {
    return JSON.parse(saved) || [];
  } catch (error) {
    console.error('Could not parse stored records', error);
    return [];
  }
}

function saveRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function createRecord(data) {
  return {
    createdAt: new Date().toISOString(),
    problem: data.problem,
    stakeholder1: {
      resonate: data.resonate1,
      aspects: data.aspects1,
      concerns: data.concerns1,
      missing: data.missing1,
      alternative: data.alternative1,
      easiest: data.easiest1,
    },
    stakeholder2: {
      resonate: data.resonate2,
      aspects: data.aspects2,
      concerns: data.concerns2,
      missing: data.missing2,
      alternative: data.alternative2,
      easiest: data.easiest2,
    },
  };
}

function renderRecords() {
  const records = getStoredRecords();

  if (!records.length) {
    recordsList.innerHTML = '<p class="empty-state">No saved feedback records yet.</p>';
    return;
  }

  recordsList.innerHTML = records.map((record, index) => {
    return `
      <article class="record-card">
        <div class="record-header">
          <h3>Record ${records.length - index}</h3>
          <span>${new Date(record.createdAt).toLocaleString()}</span>
        </div>
        <div class="record-field">
          <p class="record-label">Problem</p>
          <p>${escapeHTML(record.problem)}</p>
        </div>
        <div class="record-field">
          <p class="record-label">Stakeholder 1</p>
          <p><strong>Resonate:</strong> ${escapeHTML(record.stakeholder1.resonate)}</p>
          <p><strong>Aspects:</strong> ${escapeHTML(record.stakeholder1.aspects)}</p>
          <p><strong>Concerns:</strong> ${escapeHTML(record.stakeholder1.concerns)}</p>
          <p><strong>Missing:</strong> ${escapeHTML(record.stakeholder1.missing)}</p>
          <p><strong>Alternative:</strong> ${escapeHTML(record.stakeholder1.alternative)}</p>
          <p><strong>Easiest:</strong> ${escapeHTML(record.stakeholder1.easiest)}</p>
        </div>
        <div class="record-field">
          <p class="record-label">Stakeholder 2</p>
          <p><strong>Resonate:</strong> ${escapeHTML(record.stakeholder2.resonate)}</p>
          <p><strong>Aspects:</strong> ${escapeHTML(record.stakeholder2.aspects)}</p>
          <p><strong>Concerns:</strong> ${escapeHTML(record.stakeholder2.concerns)}</p>
          <p><strong>Missing:</strong> ${escapeHTML(record.stakeholder2.missing)}</p>
          <p><strong>Alternative:</strong> ${escapeHTML(record.stakeholder2.alternative)}</p>
          <p><strong>Easiest:</strong> ${escapeHTML(record.stakeholder2.easiest)}</p>
        </div>
      </article>
    `;
  }).join('');
}

feedbackForm.addEventListener('submit', event => {
  event.preventDefault();

  const problem = document.getElementById('problemInput').value.trim();
  const resonate1 = document.getElementById('resonate1').value.trim();
  const aspects1 = document.getElementById('aspects1').value.trim();
  const concerns1 = document.getElementById('concerns1').value.trim();
  const missing1 = document.getElementById('missing1').value.trim();
  const alternative1 = document.getElementById('alternative1').value.trim();
  const easiest1 = document.getElementById('easiest1').value.trim();
  const resonate2 = document.getElementById('resonate2').value.trim();
  const aspects2 = document.getElementById('aspects2').value.trim();
  const concerns2 = document.getElementById('concerns2').value.trim();
  const missing2 = document.getElementById('missing2').value.trim();
  const alternative2 = document.getElementById('alternative2').value.trim();
  const easiest2 = document.getElementById('easiest2').value.trim();

  if (!problem || !resonate1 || !aspects1 || !concerns1 || !missing1 || !alternative1 || !easiest1 || !resonate2 || !aspects2 || !concerns2 || !missing2 || !alternative2 || !easiest2) {
    window.alert('Please fill in the problem and all feedback fields from both stakeholders before saving.');
    return;
  }

  resultProblem.textContent = problem;
  resultResonate1.textContent = resonate1;
  resultAspects1.textContent = aspects1;
  resultConcerns1.textContent = concerns1;
  resultMissing1.textContent = missing1;
  resultAlternative1.textContent = alternative1;
  resultEasiest1.textContent = easiest1;
  resultResonate2.textContent = resonate2;
  resultAspects2.textContent = aspects2;
  resultConcerns2.textContent = concerns2;
  resultMissing2.textContent = missing2;
  resultAlternative2.textContent = alternative2;
  resultEasiest2.textContent = easiest2;

  const newRecord = createRecord({
    problem,
    resonate1,
    aspects1,
    concerns1,
    missing1,
    alternative1,
    easiest1,
    resonate2,
    aspects2,
    concerns2,
    missing2,
    alternative2,
    easiest2,
  });

  const records = getStoredRecords();
  records.unshift(newRecord);
  saveRecords(records);
  renderRecords();

  resultSection.classList.remove('hidden');
  feedbackForm.classList.add('hidden');
});

resetButton.addEventListener('click', () => {
  feedbackForm.reset();
  resultSection.classList.add('hidden');
  feedbackForm.classList.remove('hidden');
});

renderRecords();
