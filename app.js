// بيانات قابلة للتخصيص؛ اسم المنصة معتمد حاليًا: كنوز لغتي.
const siteConfig = {
  platformName: 'كنوز لغتي',
  teacherName: 'يُضاف اسم المعلمة',
  schoolName: 'يُضاف اسم المدرسة'
};

document.querySelectorAll('[data-config]').forEach((element) => {
  const key = element.dataset.config;
  if (siteConfig[key]) element.textContent = siteConfig[key];
});
document.getElementById('year').textContent = new Date().getFullYear();

// قائمة الجوال
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});
mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

// نافذة الرسائل للموارد التجريبية
const dialog = document.getElementById('infoDialog');
const dialogTitle = document.getElementById('dialogTitle');
const dialogText = document.getElementById('dialogText');
function showDialog(title, message) {
  dialogTitle.textContent = title;
  dialogText.textContent = message;
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else window.alert(`${title}\n\n${message}`);
}
document.getElementById('dialogClose').addEventListener('click', () => dialog.close());
document.getElementById('dialogOk').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
document.querySelectorAll('[data-coming]').forEach((button) => button.addEventListener('click', () => showDialog(
  button.dataset.coming,
  'هذا القسم ضمن خطة التطوير. ستضاف إليه أدوات ومحتويات فعلية في المراحل القادمة.'
)));
document.querySelectorAll('[data-resource]').forEach((button) => button.addEventListener('click', () => showDialog(
  button.dataset.resource,
  'هذه معاينة تجريبية لتصميم بطاقة المورد. ستُستبدل بدرس أو ملف تعليمي حقيقي عند إضافة محتواكِ.'
)));

// البحث والتصفية في المكتبة
const searchInput = document.getElementById('resourceSearch');
const filterButtons = [...document.querySelectorAll('.filter-chip')];
const resourceCards = [...document.querySelectorAll('.resource-card')];
const emptyState = document.getElementById('emptyState');
let selectedFilter = 'الكل';
function updateResources() {
  const query = searchInput.value.trim().toLocaleLowerCase('ar');
  let shown = 0;
  resourceCards.forEach((card) => {
    const categoryMatch = selectedFilter === 'الكل' || card.dataset.category === selectedFilter;
    const searchText = `${card.dataset.search} ${card.innerText}`.toLocaleLowerCase('ar');
    const visible = categoryMatch && (!query || searchText.includes(query));
    card.hidden = !visible;
    if (visible) shown += 1;
  });
  emptyState.hidden = shown > 0;
}
searchInput.addEventListener('input', updateResources);
filterButtons.forEach((button) => button.addEventListener('click', () => {
  selectedFilter = button.dataset.filter;
  filterButtons.forEach((item) => item.classList.toggle('selected', item === button));
  updateResources();
}));

// بنك أسئلة أولي. تستبدل الأمثلة لاحقًا بأسئلة المنهج والصفوف التي تحددينها.
const questionBank = [
  { id: 1, grade: 'الرابع الابتدائي', skill: 'القواعد اللغوية', lesson: 'اللام الشمسية والقمرية', question: 'أي الكلمات الآتية تبدأ بلام شمسية؟', answer: 'الشمس', choices: ['الشمس', 'القمر', 'الكتاب', 'الباب'] },
  { id: 2, grade: 'الرابع الابتدائي', skill: 'الإملاء', lesson: 'التاء المربوطة', question: 'أي الكلمات الآتية تنتهي بتاء مربوطة؟', answer: 'مدرسة', choices: ['مدرسة', 'بيت', 'صوت', 'نبات'] },
  { id: 3, grade: 'الرابع الابتدائي', skill: 'القواعد اللغوية', lesson: 'أنواع الفعل', question: 'أي الكلمات الآتية فعل ماضٍ؟', answer: 'كتبَ', choices: ['يكتبُ', 'اكتبْ', 'كتبَ', 'كاتب'] },
  { id: 4, grade: 'الرابع الابتدائي', skill: 'الأساليب وعلامات الترقيم', lesson: 'علامات الترقيم', question: 'ما علامة الترقيم المناسبة في نهاية السؤال؟', answer: '؟', choices: ['.', '،', '؟', '!'] },
  { id: 5, grade: 'الخامس الابتدائي', skill: 'الإملاء', lesson: 'المد بالألف', question: 'أي الكلمات الآتية تحتوي على مد بالألف؟', answer: 'باب', choices: ['بِنت', 'باب', 'قلم', 'عِلْم'] },
  { id: 6, grade: 'الخامس الابتدائي', skill: 'القواعد اللغوية', lesson: 'التنوين', question: 'أي الكلمات الآتية منونة بالضم؟', answer: 'كتابٌ', choices: ['كتابًا', 'كتابٍ', 'كتابٌ', 'الكتاب'] },
  { id: 7, grade: 'السادس الابتدائي', skill: 'الإملاء', lesson: 'همزة الوصل والقطع', question: 'أي الكلمات الآتية تبدأ بهمزة وصل؟', answer: 'استخرج', choices: ['أحمد', 'إكرام', 'استخرج', 'أمانة'] },
  { id: 8, grade: 'السادس الابتدائي', skill: 'القراءة والفهم', lesson: 'الفكرة الرئيسة', question: 'ما المقصود بالفكرة الرئيسة في النص؟', answer: 'المعنى العام الذي يدور حوله النص', choices: ['اسم الكاتب فقط', 'المعنى العام الذي يدور حوله النص', 'أطول كلمة في النص', 'آخر جملة فقط'] }
];
const bankGrid = document.getElementById('bankGrid');
const gradeFilter = document.getElementById('gradeFilter');
const skillFilter = document.getElementById('skillFilter');
const bankSearch = document.getElementById('bankSearch');
const bankCount = document.getElementById('bankCount');
const bankEmpty = document.getElementById('bankEmpty');
function renderQuestionBank() {
  const grade = gradeFilter.value;
  const skill = skillFilter.value;
  const query = bankSearch.value.trim().toLocaleLowerCase('ar');
  const filtered = questionBank.filter((item) => {
    const text = `${item.lesson} ${item.question} ${item.skill} ${item.grade}`.toLocaleLowerCase('ar');
    return (grade === 'الكل' || item.grade === grade) && (skill === 'الكل' || item.skill === skill) && (!query || text.includes(query));
  });
  bankGrid.innerHTML = filtered.map((item) => `
    <article class="bank-card">
      <div class="bank-card-top"><span>${item.grade}</span><span>${item.skill}</span></div>
      <small>${item.lesson}</small>
      <h3>${item.question}</h3>
      <details><summary>عرض الإجابة</summary><p>${item.answer}</p></details>
    </article>
  `).join('');
  bankCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'سؤال' : 'أسئلة'} متاحة`;
  bankEmpty.hidden = filtered.length > 0;
}
[gradeFilter, skillFilter].forEach((el) => el.addEventListener('change', renderQuestionBank));
bankSearch.addEventListener('input', renderQuestionBank);
renderQuestionBank();

// اختبار تفاعلي قصير مع تصحيح فوري.
const quizQuestions = [
  { text: 'أي الكلمات الآتية تبدأ بلام شمسية؟', choices: ['القمر', 'الشمس', 'الكتاب', 'الباب'], answer: 'الشمس', explain: 'الشمس تبدأ بلام شمسية؛ لأن اللام لا تُنطق عند القراءة.' },
  { text: 'أي الكلمات الآتية تنتهي بتاء مربوطة؟', choices: ['بيت', 'صوت', 'مدرسة', 'نبات'], answer: 'مدرسة', explain: 'كلمة مدرسة تنتهي بتاء مربوطة.' },
  { text: 'أي الكلمات الآتية فعل ماضٍ؟', choices: ['يكتبُ', 'اكتبْ', 'كاتب', 'كتبَ'], answer: 'كتبَ', explain: 'كتبَ فعل ماضٍ يدل على حدث وقع في الزمن الماضي.' },
  { text: 'ما علامة الترقيم المناسبة في نهاية السؤال؟', choices: ['.', '،', '؟', '!'], answer: '؟', explain: 'توضع علامة الاستفهام (؟) في نهاية السؤال.' },
  { text: 'أي الكلمات الآتية تبدأ بهمزة وصل؟', choices: ['أحمد', 'إكرام', 'استخرج', 'أمانة'], answer: 'استخرج', explain: 'استخرج تبدأ بهمزة وصل؛ لأنها فعل ماضٍ سداسي.' }
];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
const quizIntro = document.getElementById('quizIntro');
const quizPanel = document.getElementById('quizPanel');
const quizResult = document.getElementById('quizResult');
const quizProgressText = document.getElementById('quizProgressText');
const quizScoreText = document.getElementById('quizScoreText');
const quizProgressBar = document.getElementById('quizProgressBar');
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizFeedback = document.getElementById('quizFeedback');
const quizNext = document.getElementById('quizNext');
function showQuizQuestion() {
  const item = quizQuestions[quizIndex];
  quizAnswered = false;
  quizProgressText.textContent = `السؤال ${quizIndex + 1} من ${quizQuestions.length}`;
  quizScoreText.textContent = `النتيجة: ${quizScore}`;
  quizProgressBar.style.width = `${(quizIndex / quizQuestions.length) * 100}%`;
  quizQuestion.textContent = item.text;
  quizFeedback.hidden = true;
  quizNext.disabled = true;
  quizNext.innerHTML = quizIndex === quizQuestions.length - 1 ? 'عرض النتيجة' : 'السؤال التالي <span>←</span>';
  quizOptions.innerHTML = '';
  item.choices.forEach((choice) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-option';
    button.textContent = choice;
    button.addEventListener('click', () => chooseQuizAnswer(button, choice));
    quizOptions.appendChild(button);
  });
}
function chooseQuizAnswer(button, choice) {
  if (quizAnswered) return;
  quizAnswered = true;
  const item = quizQuestions[quizIndex];
  const correct = choice === item.answer;
  if (correct) quizScore += 1;
  [...quizOptions.children].forEach((option) => {
    option.disabled = true;
    if (option.textContent === item.answer) option.classList.add('correct');
    else if (option === button && !correct) option.classList.add('incorrect');
  });
  quizFeedback.hidden = false;
  quizFeedback.className = `quiz-feedback ${correct ? 'is-correct' : 'is-incorrect'}`;
  quizFeedback.textContent = `${correct ? 'إجابة صحيحة! ' : 'ليست الإجابة الصحيحة. '}${item.explain}`;
  quizScoreText.textContent = `النتيجة: ${quizScore}`;
  quizNext.disabled = false;
}
function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  quizIntro.hidden = true;
  quizResult.hidden = true;
  quizPanel.hidden = false;
  showQuizQuestion();
}
function finishQuiz() {
  quizPanel.hidden = true;
  quizResult.hidden = false;
  quizProgressBar.style.width = '100%';
  document.getElementById('quizResultText').textContent = `حصلتِ على ${quizScore} من ${quizQuestions.length}. ${quizScore === quizQuestions.length ? 'رائع! إجاباتكِ كلها صحيحة.' : 'راجعي الإجابات وحاولي مرة أخرى لاكتساب مزيد من المهارة.'}`;
}
document.getElementById('startQuiz').addEventListener('click', startQuiz);
document.getElementById('retryQuiz').addEventListener('click', startQuiz);
quizNext.addEventListener('click', () => {
  if (!quizAnswered) return;
  if (quizIndex < quizQuestions.length - 1) { quizIndex += 1; showQuizQuestion(); }
  else finishQuiz();
});
document.getElementById('quizExit').addEventListener('click', () => {
  quizPanel.hidden = true;
  quizResult.hidden = true;
  quizIntro.hidden = false;
});
