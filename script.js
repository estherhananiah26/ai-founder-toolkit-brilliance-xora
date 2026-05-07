const feedbackForm = document.getElementById('feedbackForm');
const resultSection = document.getElementById('result');
const resetButton = document.getElementById('resetButton');
const resultProblem = document.getElementById('resultProblem');
const resultStakeholder1Name = document.getElementById('resultStakeholder1Name');
const resultStakeholder2Name = document.getElementById('resultStakeholder2Name');
const resultResonate1 = document.getElementById('resultResonate1');
const resultAspects1 = document.getElementById('resultAspects1');
const resultConcerns1 = document.getElementById('resultConcerns1');
const resultMissing1 = document.getElementById('resultMissing1');
const resultResonate2 = document.getElementById('resultResonate2');
const resultAspects2 = document.getElementById('resultAspects2');
const resultConcerns2 = document.getElementById('resultConcerns2');
const resultMissing2 = document.getElementById('resultMissing2');

feedbackForm.addEventListener('submit', event => {
  event.preventDefault();

  const problem = document.getElementById('problemInput').value.trim();
  const stakeholder1Name = document.getElementById('stakeholder1Name').value.trim() || 'Stakeholder 1';
  const resonate1 = document.getElementById('resonate1').value.trim();
  const aspects1 = document.getElementById('aspects1').value.trim();
  const concerns1 = document.getElementById('concerns1').value.trim();
  const missing1 = document.getElementById('missing1').value.trim();
  const stakeholder2Name = document.getElementById('stakeholder2Name').value.trim() || 'Stakeholder 2';
  const resonate2 = document.getElementById('resonate2').value.trim();
  const aspects2 = document.getElementById('aspects2').value.trim();
  const concerns2 = document.getElementById('concerns2').value.trim();
  const missing2 = document.getElementById('missing2').value.trim();

  if (!problem || !resonate1 || !aspects1 || !concerns1 || !missing1 || !resonate2 || !aspects2 || !concerns2 || !missing2) {
    window.alert('Please fill in the problem and all feedback fields from both stakeholders before saving.');
    return;
  }

  resultProblem.textContent = problem;
  resultStakeholder1Name.textContent = stakeholder1Name;
  resultResonate1.textContent = resonate1;
  resultAspects1.textContent = aspects1;
  resultConcerns1.textContent = concerns1;
  resultMissing1.textContent = missing1;
  resultStakeholder2Name.textContent = stakeholder2Name;
  resultResonate2.textContent = resonate2;
  resultAspects2.textContent = aspects2;
  resultConcerns2.textContent = concerns2;
  resultMissing2.textContent = missing2;

  resultSection.classList.remove('hidden');
  feedbackForm.classList.add('hidden');
});

resetButton.addEventListener('click', () => {
  feedbackForm.reset();
  resultSection.classList.add('hidden');
  feedbackForm.classList.remove('hidden');
});
