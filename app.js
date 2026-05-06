// ===== GEMINI API KEY =====
// 👇 ضع هنا الـ API Key بتاعك من: https://aistudio.google.com/app/apikey
const GEMINI_API_KEY = 'AIzaSyCizWVTffN6pPAol-N2JFs0IGcyqAxPNtk';

// ===== STATE =====
let currentUser = null;
let currentLang = 'ar';
let currentTheme = 'light';
let userPoints = 0;
let currentPage = 'home';
let sharedFiles = JSON.parse(localStorage.getItem('sciFiles') || '[]');
let currentQuiz = null;
let currentQ = 0;
let quizScore = 0;
let activeVideoTab = 'all';
let activeCourse = 'programming';
let cameraStream = null;
let aiCameraMode = false;

// ===== DATA =====
const DEPARTMENTS = [
  { id: 'math', name: 'رياضيات', nameEn: 'Mathematics', icon: '📐', color: 'linear-gradient(135deg,#6c63ff,#4a42cc)', shuab: ['إحصاء', 'جبر', 'تفاضل وتكامل'], students: 312, files: 87 },
  { id: 'physics', name: 'فيزياء', nameEn: 'Physics', icon: '⚛️', color: 'linear-gradient(135deg,#00c9a7,#00897b)', shuab: ['ميكانيكا', 'كهرباء', 'ضوء'], students: 245, files: 63 },
  { id: 'chemistry', name: 'كيمياء', nameEn: 'Chemistry', icon: '🧪', color: 'linear-gradient(135deg,#f9a825,#e65100)', shuab: ['عضوية', 'غير عضوية', 'فيزيائية'], students: 198, files: 54 },
  { id: 'biology', name: 'أحياء', nameEn: 'Biology', icon: '🔬', color: 'linear-gradient(135deg,#e91e63,#880e4f)', shuab: ['خلية', 'وراثة', 'بيئة'], students: 267, files: 71 },
  { id: 'geology', name: 'جيولوجيا', nameEn: 'Geology', icon: '🪨', color: 'linear-gradient(135deg,#795548,#4e342e)', shuab: ['معادن', 'صخور', 'تربة'], students: 134, files: 39 },
  { id: 'cs', name: 'علوم الحاسب', nameEn: 'Computer Science', icon: '💻', color: 'linear-gradient(135deg,#2196f3,#0d47a1)', shuab: ['برمجة', 'شبكات', 'ذكاء اصطناعي'], students: 289, files: 95 },
  { id: 'env', name: 'علوم بيئية', nameEn: 'Environmental Science', icon: '🌱', color: 'linear-gradient(135deg,#4caf50,#1b5e20)', shuab: ['تلوث', 'مناخ', 'توازن بيئي'], students: 156, files: 42 },
  { id: 'biochem', name: 'كيمياء حيوية', nameEn: 'Biochemistry', icon: '🧬', color: 'linear-gradient(135deg,#9c27b0,#4a148c)', shuab: ['بروتينات', 'إنزيمات', 'DNA'], students: 178, files: 51 },
];

const QUIZZES = [
  { id: 1, title: 'اختبار الكيمياء العضوية', titleEn: 'Organic Chemistry Quiz', dept: 'chemistry', type: 'mcq', typeName: 'اختيارات', color: '#f9a825', questions: 5, points: 50,
    qs: [
      { q: 'ما صيغة الميثان؟', opts: ['CH₄','C₂H₆','C₃H₈','C₄H₁₀'], ans: 0, type:'mcq' },
      { q: 'ما نوع الرابطة في جزيء الإيثيلين؟', opts: ['أحادية','ثنائية','ثلاثية','أيونية'], ans: 1, type:'mcq' },
      { q: 'البنزين صيغته C₆H₆ — هل هذا صحيح؟', opts: ['صحيح','خطأ'], ans: 0, type:'tf' },
      { q: 'الإيثانول يحتوي على مجموعة OH — هل هذا صحيح؟', opts: ['صحيح','خطأ'], ans: 0, type:'tf' },
      { q: 'ما أهمية التفاعلات العضوية في الصناعة؟', type:'essay' },
    ]
  },
  { id: 2, title: 'اختبار قوانين نيوتن', titleEn: 'Newton\'s Laws Quiz', dept: 'physics', type: 'mcq', typeName: 'اختيارات', color: '#00c9a7', questions: 4, points: 40,
    qs: [
      { q: 'القانون الأول لنيوتن يسمى قانون...؟', opts: ['القصور الذاتي','الزخم','الفعل ورد الفعل','التسارع'], ans: 0, type:'mcq' },
      { q: 'وحدة القوة في النظام الدولي هي؟', opts: ['نيوتن','جول','واط','باسكال'], ans: 0, type:'mcq' },
      { q: 'كلما زادت الكتلة زادت قوة الجاذبية — هل هذا صحيح؟', opts: ['صحيح','خطأ'], ans: 0, type:'tf' },
      { q: 'اشرح مفهوم قانون الفعل ورد الفعل بمثال واقعي.', type:'essay' },
    ]
  },
  { id: 3, title: 'اختبار الرياضيات — التفاضل', titleEn: 'Calculus Quiz', dept: 'math', type: 'tf', typeName: 'صح وخطأ', color: '#6c63ff', questions: 4, points: 40,
    qs: [
      { q: 'مشتقة x² هي 2x — هل هذا صحيح؟', opts: ['صحيح','خطأ'], ans: 0, type:'tf' },
      { q: 'تكامل 1 هو x + C — هل هذا صحيح؟', opts: ['صحيح','خطأ'], ans: 0, type:'tf' },
      { q: 'مشتقة الثابت صفر — هل هذا صحيح؟', opts: ['صحيح','خطأ'], ans: 0, type:'tf' },
      { q: 'اشرح الفرق بين المشتقة والتكامل بمثال.', type:'essay' },
    ]
  },
  { id: 4, title: 'اختبار الأحياء — الخلية', titleEn: 'Cell Biology Quiz', dept: 'biology', type: 'mixed', typeName: 'مختلط', color: '#e91e63', questions: 4, points: 50,
    qs: [
      { q: 'ما وظيفة الميتوكوندريا في الخلية؟', opts: ['إنتاج الطاقة','تصنيع البروتين','حفظ المعلومات الوراثية','الهضم'], ans: 0, type:'mcq' },
      { q: 'الخلايا النباتية تحتوي على جدار خلوي — هل هذا صحيح؟', opts: ['صحيح','خطأ'], ans: 0, type:'tf' },
      { q: 'الـ DNA يوجد في...؟', opts: ['الريبوسوم','النواة','الغشاء الخلوي','الجهاز الهضمي'], ans: 1, type:'mcq' },
      { q: 'اشرح مراحل الانقسام الخيطي (Mitosis).', type:'essay' },
    ]
  },
];

const VIDEOS = [
  { dept: 'math', title: 'شرح التفاضل والتكامل من الصفر', channel: 'أكاديمية خان', thumb: 'https://img.youtube.com/vi/WsQQvHm4lSw/0.jpg', url: 'https://www.youtube.com/watch?v=WsQQvHm4lSw', views: '2.1M' },
  { dept: 'physics', title: 'قوانين نيوتن للحركة شرح مبسط', channel: 'Science in Arabic', thumb: 'https://img.youtube.com/vi/kKKM8Y-u7ds/0.jpg', url: 'https://www.youtube.com/watch?v=kKKM8Y-u7ds', views: '890K' },
  { dept: 'chemistry', title: 'الكيمياء العضوية — المقدمة', channel: 'كيمياء بالعربي', thumb: 'https://img.youtube.com/vi/YVkB8_3MuAc/0.jpg', url: 'https://www.youtube.com/watch?v=YVkB8_3MuAc', views: '560K' },
  { dept: 'biology', title: 'الخلية ومكوناتها', channel: 'Biology For All', thumb: 'https://img.youtube.com/vi/URUJD5NEXC8/0.jpg', url: 'https://www.youtube.com/watch?v=URUJD5NEXC8', views: '1.3M' },
  { dept: 'cs', title: 'أساسيات البرمجة للمبتدئين', channel: 'Tech Arabic', thumb: 'https://img.youtube.com/vi/zOjov-2OZ0E/0.jpg', url: 'https://www.youtube.com/watch?v=zOjov-2OZ0E', views: '3.2M' },
  { dept: 'math', title: 'الجبر الخطي — المصفوفات', channel: 'Math Academy', thumb: 'https://img.youtube.com/vi/fNk_zzaMoSs/0.jpg', url: 'https://www.youtube.com/watch?v=fNk_zzaMoSs', views: '2.8M' },
  { dept: 'physics', title: 'الكهرباء والمغناطيسية', channel: 'Physics World', thumb: 'https://img.youtube.com/vi/MC0tq6fNRwU/0.jpg', url: 'https://www.youtube.com/watch?v=MC0tq6fNRwU', views: '670K' },
  { dept: 'geology', title: 'مقدمة في علم الصخور', channel: 'Geo Science', thumb: 'https://img.youtube.com/vi/S5LgU5P-Uik/0.jpg', url: 'https://www.youtube.com/watch?v=S5LgU5P-Uik', views: '410K' },
];

const COURSES = [
  { cat: 'programming', icon: '🐍', title: 'Python للمبتدئين — الكورس الكامل', titleEn: 'Python for Beginners', desc: 'تعلم البرمجة بلغة Python من الصفر حتى الاحتراف', url: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc', lessons: 65, hours: '11 ساعة', level: 'مبتدئ' },
  { cat: 'programming', icon: '🌐', title: 'تطوير الويب — HTML CSS JavaScript', titleEn: 'Web Development', desc: 'بناء مواقع ويب احترافية من الصفر', url: 'https://www.youtube.com/watch?v=mU6anWqZJcc', lessons: 120, hours: '20 ساعة', level: 'مبتدئ' },
  { cat: 'programming', icon: '🤖', title: 'الذكاء الاصطناعي وتعلم الآلة', titleEn: 'AI & Machine Learning', desc: 'أساسيات الذكاء الاصطناعي وتطبيقاته في العلوم', url: 'https://www.youtube.com/watch?v=GwIo3gDZCVQ', lessons: 45, hours: '8 ساعة', level: 'متوسط' },
  { cat: 'programming', icon: '📊', title: 'تحليل البيانات بـ Python', titleEn: 'Data Analysis', desc: 'Pandas, NumPy, Matplotlib للعلميين', url: 'https://www.youtube.com/watch?v=vmEHCJofslg', lessons: 40, hours: '7 ساعة', level: 'متوسط' },
  { cat: 'english', icon: '🇬🇧', title: 'الإنجليزية للمبتدئين — الكورس الشامل', titleEn: 'English for Beginners', desc: 'تعلم الإنجليزية من الصفر مع قواعد وتدريبات', url: 'https://www.youtube.com/watch?v=oeaKPBHFxS4', lessons: 50, hours: '12 ساعة', level: 'مبتدئ' },
  { cat: 'english', icon: '📖', title: 'القواعد الإنجليزية المتقدمة', titleEn: 'Advanced English Grammar', desc: 'تعمق في قواعد اللغة الإنجليزية', url: 'https://www.youtube.com/watch?v=2LBjxB5NyPg', lessons: 35, hours: '6 ساعة', level: 'متقدم' },
  { cat: 'english', icon: '🗣️', title: 'الإنجليزية الأكاديمية للعلميين', titleEn: 'Academic English for Scientists', desc: 'كتابة الأبحاث والعروض بالإنجليزية', url: 'https://www.youtube.com/watch?v=3EEp58Yb6_s', lessons: 28, hours: '5 ساعة', level: 'متوسط' },
  { cat: 'science', icon: '🧬', title: 'علم الوراثة الجزيئية', titleEn: 'Molecular Genetics', desc: 'DNA, RNA, والتعبير الجيني بعمق', url: 'https://www.youtube.com/watch?v=NWqgZUnJdAY', lessons: 30, hours: '6 ساعة', level: 'متقدم' },
  { cat: 'science', icon: '⚗️', title: 'الكيمياء الفيزيائية', titleEn: 'Physical Chemistry', desc: 'الديناميكا الحرارية والتوازنات الكيميائية', url: 'https://www.youtube.com/watch?v=aZXmVhyWBT0', lessons: 25, hours: '5 ساعة', level: 'متوسط' },
  { cat: 'science', icon: '🌌', title: 'الفيزياء النووية', titleEn: 'Nuclear Physics', desc: 'أساسيات الفيزياء النووية والطاقة الذرية', url: 'https://www.youtube.com/watch?v=iX0zgWBd8lA', lessons: 20, hours: '4 ساعة', level: 'متقدم' },
];

const LEADERBOARD = [
  { name: 'أحمد محمد', nameEn: 'Ahmed Mohamed', dept: 'فيزياء', pts: 2840, level: 'أستاذ', avatar: 'https://ui-avatars.com/api/?name=AM&background=6c63ff&color=fff' },
  { name: 'فاطمة علي', nameEn: 'Fatima Ali', dept: 'كيمياء', pts: 2510, level: 'عالم', avatar: 'https://ui-avatars.com/api/?name=FA&background=e91e63&color=fff' },
  { name: 'محمود حسن', nameEn: 'Mahmoud Hassan', dept: 'رياضيات', pts: 2280, level: 'عالم', avatar: 'https://ui-avatars.com/api/?name=MH&background=00c9a7&color=fff' },
  { name: 'نور إبراهيم', nameEn: 'Nour Ibrahim', dept: 'أحياء', pts: 1950, level: 'باحث', avatar: 'https://ui-avatars.com/api/?name=NI&background=f9a825&color=fff' },
  { name: 'عمر خالد', nameEn: 'Omar Khaled', dept: 'علوم الحاسب', pts: 1780, level: 'باحث', avatar: 'https://ui-avatars.com/api/?name=OK&background=2196f3&color=fff' },
];

const CHALLENGES = [
  { title: 'أكثر الملفات رفعاً', titleEn: 'Most Files Uploaded', desc: 'ارفع 10 ملفات هذا الأسبوع', reward: '200 نقطة' },
  { title: 'بطل الاختبارات', titleEn: 'Quiz Champion', desc: 'اجتز 5 اختبارات بدرجة 90%+', reward: '350 نقطة' },
  { title: 'المساعد المبدع', titleEn: 'Creative Helper', desc: 'شارك في 3 أقسام مختلفة', reward: '150 نقطة' },
];

// ===== INIT =====
window.onload = () => {
  createParticles();
  loadSavedUser();
};

function createParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 3;
    p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;animation-duration:${Math.random()*15+10}s;animation-delay:${Math.random()*10}s;opacity:${Math.random()*0.6+0.2}`;
    container.appendChild(p);
  }
}

function loadSavedUser() {
  const saved = localStorage.getItem('sciUser');
  if (saved) {
    currentUser = JSON.parse(saved);
    userPoints = parseInt(localStorage.getItem('sciPoints') || '0');
    showApp();
  }
}

// ===== AUTH =====
function loginDemo() {
  currentUser = {
    name: 'طالب تجريبي',
    nameEn: 'Demo Student',
    email: 'demo@scihub.edu',
    avatar: 'https://ui-avatars.com/api/?name=Demo&background=6c63ff&color=fff',
    dept: 'math'
  };
  saveAndShow();
}

function loginWithGoogle() {
  showToast(currentLang === 'ar' ? '⚙️ يتطلب Firebase — دخول تجريبي بدلاً منه' : '⚙️ Requires Firebase — using demo login');
  setTimeout(loginDemo, 1000);
}

function saveAndShow() {
  localStorage.setItem('sciUser', JSON.stringify(currentUser));
  showApp();
}

function showApp() {
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');
  updateUserUI();
  renderAll();
  navigate('home', null);
  addPoints(10);
}

function logout() {
  localStorage.removeItem('sciUser');
  localStorage.removeItem('sciPoints');
  currentUser = null;
  userPoints = 0;
  document.getElementById('loginScreen').classList.remove('hidden');
  document.getElementById('mainApp').classList.add('hidden');
}

// ===== UI UPDATE =====
function updateUserUI() {
  if (!currentUser) return;
  const name = currentLang === 'ar' ? currentUser.name : (currentUser.nameEn || currentUser.name);
  document.getElementById('sidebarName').textContent = name;
  document.getElementById('sidebarAvatar').src = currentUser.avatar;
  document.getElementById('topAvatar').src = currentUser.avatar;
  updatePoints();
}

function updatePoints() {
  document.getElementById('topPoints').textContent = userPoints;
  document.getElementById('statPoints').textContent = userPoints;
  const lvl = getLevel(userPoints);
  document.getElementById('levelName').textContent = lvl.name;
  document.getElementById('sidebarLevel').textContent = lvl.name;
  document.getElementById('levelPoints').textContent = `${userPoints} / ${lvl.next} نقطة`;
  document.getElementById('levelBar').style.width = `${Math.min(100, (userPoints/lvl.next)*100)}%`;
}

function getLevel(pts) {
  if (pts < 100) return { name: 'مبتدئ', next: 100 };
  if (pts < 500) return { name: 'باحث', next: 500 };
  if (pts < 1500) return { name: 'عالم', next: 1500 };
  return { name: 'أستاذ', next: 3000 };
}

function addPoints(n) {
  userPoints += n;
  localStorage.setItem('sciPoints', userPoints);
  updatePoints();
  if (n > 0) showToast(`+${n} نقطة! 🎉`);
}

// ===== NAVIGATION =====
function navigate(page, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  currentPage = page;
  const pageEl = document.getElementById(`page-${page}`);
  if (pageEl) pageEl.classList.add('active');
  if (el) el.classList.add('active');
  else {
    const nav = document.querySelector(`[data-page="${page}"]`);
    if (nav) nav.classList.add('active');
  }
  const crumbs = { home: 'الرئيسية', departments: 'الأقسام', files: 'الملفات', quizzes: 'الاختبارات', videos: 'الفيديوهات', courses: 'الكورسات', leaderboard: 'المتصدرين', ai: 'مساعد AI', 'dept-detail': 'تفاصيل القسم' };
  document.getElementById('pageBreadcrumb').textContent = crumbs[page] || page;
  if (window.innerWidth <= 768) document.getElementById('sidebar').classList.remove('open');
  window.scrollTo(0, 0);
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ===== THEME =====
function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  const icon = document.getElementById('themeIcon');
  icon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  localStorage.setItem('sciTheme', currentTheme);
}

// ===== LANGUAGE =====
function toggleLang() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  document.documentElement.setAttribute('data-lang', currentLang);
  document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
  document.getElementById('langText').textContent = currentLang === 'ar' ? 'English' : 'عربي';
  applyLang();
  renderAll();
  updateUserUI();
}

function applyLang() {
  document.querySelectorAll('[data-ar]').forEach(el => {
    if (el.tagName === 'INPUT') {
      el.placeholder = currentLang === 'ar' ? el.getAttribute('data-ar-placeholder') : el.getAttribute('data-en-placeholder');
    } else {
      const key = currentLang === 'ar' ? 'data-ar' : 'data-en';
      if (el.getAttribute(key)) el.textContent = el.getAttribute(key);
    }
  });
}

function toggleAILang() {
  toggleLang();
}

// ===== RENDER ALL =====
function renderAll() {
  renderDepts();
  renderFiles();
  renderQuizzes();
  renderVideos();
  renderCourses(activeCourse);
  renderLeaderboard();
  populateFileFilter();
}

// ===== DEPARTMENTS =====
function renderDepts() {
  const grid = document.getElementById('deptGrid');
  grid.innerHTML = DEPARTMENTS.map(d => `
    <div class="dept-card" onclick="openDept('${d.id}')">
      <div class="dept-header" style="background:${d.color}">
        <div class="dept-icon">${d.icon}</div>
        <div class="dept-name">${d.name}</div>
        <div class="dept-name-en">${d.nameEn}</div>
      </div>
      <div class="dept-body">
        <div class="dept-shuab">${d.shuab.map(s => `<span class="shuab-tag">${s}</span>`).join('')}</div>
        <div class="dept-stats">
          <span class="dept-stat"><i class="fas fa-users"></i> ${d.students}</span>
          <span class="dept-stat"><i class="fas fa-file-alt"></i> ${d.files}</span>
        </div>
      </div>
      <button class="dept-action" onclick="event.stopPropagation();openDept('${d.id}')">
        <i class="fas fa-arrow-left"></i> ${currentLang === 'ar' ? 'دخول القسم' : 'Enter Department'}
      </button>
    </div>
  `).join('');
}

function openDept(deptId) {
  const dept = DEPARTMENTS.find(d => d.id === deptId);
  const deptFiles = sharedFiles.filter(f => f.dept === deptId);
  const html = `
    <div class="dept-detail-header" style="background:${dept.color}">
      <div style="font-size:56px;margin-bottom:12px">${dept.icon}</div>
      <h2 style="font-size:2rem;font-weight:900;color:white">${dept.name} — ${dept.nameEn}</h2>
      <div style="color:rgba(255,255,255,0.7);margin-top:8px">${dept.students} طالب • ${dept.files} ملف</div>
    </div>
    <div class="dept-detail-tabs">
      <button class="dept-tab active" onclick="switchDeptTab('files','${deptId}',this)"><i class="fas fa-folder"></i> الملفات</button>
      <button class="dept-tab" onclick="switchDeptTab('camera','${deptId}',this)"><i class="fas fa-camera"></i> تصوير</button>
      <button class="dept-tab" onclick="switchDeptTab('info','${deptId}',this)"><i class="fas fa-info-circle"></i> معلومات</button>
    </div>
    <div id="deptTab-files" class="dept-tab-content active">
      <div class="dept-file-upload-area" onclick="triggerFileUpload('${deptId}')">
        <i class="fas fa-cloud-upload-alt"></i>
        <p style="font-weight:700;margin-bottom:4px">${currentLang === 'ar' ? 'ارفع ملفاً لمشاركته مع زملائك' : 'Upload a file to share with classmates'}</p>
        <p style="color:var(--text-muted);font-size:0.85rem">PDF, Word, PowerPoint, صور...</p>
      </div>
      <input type="file" id="fileInput-${deptId}" style="display:none" multiple onchange="handleFileUpload(event,'${deptId}')"/>
      <div class="files-grid">${deptFiles.length === 0 ? `<div class="empty-state" style="grid-column:1/-1"><i class="fas fa-folder-open"></i><p>${currentLang === 'ar' ? 'لا توجد ملفات بعد' : 'No files yet'}</p></div>` : deptFiles.map(f => renderFileCard(f)).join('')}</div>
    </div>
    <div id="deptTab-camera" class="dept-tab-content">
      <div class="dept-file-upload-area" onclick="openCamera()">
        <i class="fas fa-camera"></i>
        <p style="font-weight:700">افتح الكاميرا لتصوير الملاحظات</p>
      </div>
    </div>
    <div id="deptTab-info" class="dept-tab-content">
      <div class="level-card">
        <h3 style="margin-bottom:16px">${dept.icon} ${dept.name}</h3>
        <p style="color:var(--text-muted);line-height:1.8">قسم ${dept.name} يضم ${dept.students} طالب ويشمل تخصصات: ${dept.shuab.join('، ')}. يوجد في القسم ${dept.files} ملف مشترك.</p>
        <div class="dept-shuab" style="margin-top:16px">${dept.shuab.map(s => `<span class="shuab-tag">${s}</span>`).join('')}</div>
      </div>
    </div>
  `;
  document.getElementById('deptDetailContent').innerHTML = html;
  navigate('dept-detail', null);
}

function switchDeptTab(tab, deptId, btn) {
  document.querySelectorAll('.dept-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.dept-tab-content').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const tabEl = document.getElementById(`deptTab-${tab}`);
  if (tabEl) tabEl.classList.add('active');
}

// ===== FILES =====
function renderFileCard(f) {
  const icons = { pdf: '📄', doc: '📝', docx: '📝', ppt: '📊', pptx: '📊', xls: '📈', xlsx: '📈', jpg: '🖼️', jpeg: '🖼️', png: '🖼️', gif: '🎞️', mp4: '🎬', zip: '📦' };
  const ext = f.name.split('.').pop().toLowerCase();
  const icon = icons[ext] || '📁';
  const dept = DEPARTMENTS.find(d => d.id === f.dept);
  return `<div class="file-card">
    <div class="file-icon">${icon}</div>
    <div class="file-name">${f.name}</div>
    <div class="file-meta">
      <span><i class="fas fa-user"></i> ${f.uploader}</span>
      <span><i class="fas fa-calendar"></i> ${f.date}</span>
      ${dept ? `<span><i class="fas fa-building-columns"></i> ${dept.name}</span>` : ''}
    </div>
    <button class="file-download" onclick="downloadFile('${f.id}')">
      <i class="fas fa-download"></i> ${currentLang === 'ar' ? 'تحميل' : 'Download'}
    </button>
  </div>`;
}

function renderFiles() {
  const grid = document.getElementById('filesGrid');
  if (!grid) return;
  if (sharedFiles.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><i class="fas fa-folder-open"></i><p>${currentLang === 'ar' ? 'لا توجد ملفات مشتركة بعد — كن أول من يرفع!' : 'No shared files yet — be the first to upload!'}</p></div>`;
    return;
  }
  grid.innerHTML = sharedFiles.map(f => renderFileCard(f)).join('');
}

function populateFileFilter() {
  const sel = document.getElementById('fileFilterDept');
  if (!sel) return;
  const allOpt = currentLang === 'ar' ? 'كل الأقسام' : 'All Departments';
  sel.innerHTML = `<option value="all">${allOpt}</option>` + DEPARTMENTS.map(d => `<option value="${d.id}">${d.name}</option>`).join('');
}

function filterFiles() {
  const dept = document.getElementById('fileFilterDept').value;
  const search = document.getElementById('fileSearch').value.toLowerCase();
  let files = sharedFiles;
  if (dept !== 'all') files = files.filter(f => f.dept === dept);
  if (search) files = files.filter(f => f.name.toLowerCase().includes(search));
  const grid = document.getElementById('filesGrid');
  grid.innerHTML = files.length ? files.map(f => renderFileCard(f)).join('') : `<div class="empty-state" style="grid-column:1/-1"><i class="fas fa-search"></i><p>لا توجد نتائج</p></div>`;
}

function triggerFileUpload(context) {
  const input = document.getElementById(context === 'ai' ? 'aiFileInput' : context === 'general' ? 'fileUploadInput' : `fileInput-${context}`);
  if (input) input.click();
}

function handleFileUpload(event, dept) {
  const files = Array.from(event.target.files);
  if (!files.length) return;
  files.forEach(file => {
    const fileObj = {
      id: Date.now() + Math.random(),
      name: file.name,
      dept: dept === 'general' ? 'math' : dept,
      uploader: currentUser ? currentUser.name : 'طالب',
      date: new Date().toLocaleDateString('ar'),
      size: formatSize(file.size),
      dataUrl: null
    };
    const reader = new FileReader();
    reader.onload = e => {
      fileObj.dataUrl = e.target.result;
      sharedFiles.unshift(fileObj);
      localStorage.setItem('sciFiles', JSON.stringify(sharedFiles));
      renderFiles();
      renderDepts();
      document.getElementById('uploadFileName').textContent = file.name;
      document.getElementById('uploadModal').classList.add('active');
      addPoints(25);
      document.getElementById('statFiles').textContent = sharedFiles.length;
    };
    reader.readAsDataURL(file);
  });
  event.target.value = '';
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024*1024) return (bytes/1024).toFixed(1) + ' KB';
  return (bytes/(1024*1024)).toFixed(1) + ' MB';
}

function downloadFile(id) {
  const file = sharedFiles.find(f => f.id == id);
  if (!file || !file.dataUrl) { showToast('لا يمكن التحميل حالياً'); return; }
  const a = document.createElement('a');
  a.href = file.dataUrl; a.download = file.name; a.click();
  addPoints(5);
}

function closeUploadModal() { document.getElementById('uploadModal').classList.remove('active'); }

// ===== QUIZZES =====
function renderQuizzes() {
  const list = document.getElementById('quizList');
  const colors = { mcq: '#6c63ff', tf: '#00c9a7', mixed: '#e91e63', essay: '#f9a825' };
  list.innerHTML = QUIZZES.map(q => `
    <div class="quiz-card" onclick="startQuiz(${q.id})">
      <span class="quiz-type-badge" style="background:${q.color}20;color:${q.color}">${q.typeName}</span>
      <h3>${q.title}</h3>
      <p>${currentLang === 'ar' ? `اختبر معلوماتك في ${DEPARTMENTS.find(d=>d.id===q.dept)?.name || q.dept}` : q.titleEn}</p>
      <div class="quiz-meta">
        <span><i class="fas fa-question-circle"></i> ${q.questions} سؤال</span>
        <span><i class="fas fa-coins"></i> ${q.points} نقطة</span>
      </div>
      <button class="start-quiz-btn"><i class="fas fa-play"></i> ${currentLang === 'ar' ? 'ابدأ الاختبار' : 'Start Quiz'}</button>
    </div>
  `).join('');
}

function startQuiz(id) {
  currentQuiz = QUIZZES.find(q => q.id === id);
  currentQ = 0; quizScore = 0;
  document.getElementById('quizList').classList.add('hidden');
  document.getElementById('quizRunner').classList.remove('hidden');
  renderQuestion();
}

function renderQuestion() {
  const runner = document.getElementById('quizRunner');
  const q = currentQuiz.qs[currentQ];
  const total = currentQuiz.qs.length;
  let optionsHTML = '';
  if (q.type === 'mcq' || q.type === 'tf') {
    optionsHTML = `<div class="options-grid">${q.opts.map((o,i) => `<button class="option-btn" onclick="selectOption(${i})">${o}</button>`).join('')}</div>`;
  } else {
    optionsHTML = `<textarea class="essay-input" id="essayAns" placeholder="${currentLang === 'ar' ? 'اكتب إجابتك هنا...' : 'Write your answer here...'}"></textarea>`;
  }
  runner.innerHTML = `
    <div class="quiz-progress">
      <div class="quiz-progress-text"><span>${currentLang === 'ar' ? `سؤال ${currentQ+1} من ${total}` : `Question ${currentQ+1} of ${total}`}</span><span>${currentQuiz.title}</span></div>
      <div class="progress-bar-wrap"><div class="progress-bar" style="width:${((currentQ+1)/total)*100}%"></div></div>
    </div>
    <div class="q-text">${q.q}</div>
    ${optionsHTML}
    ${q.type === 'essay' ? `<button class="quiz-next-btn" onclick="nextQuestion(true)">${currentLang === 'ar' ? 'التالي' : 'Next'}</button>` : ''}
    <button class="btn-secondary" style="margin-top:12px" onclick="endQuiz()"><i class="fas fa-times"></i> ${currentLang === 'ar' ? 'إنهاء' : 'End'}</button>
  `;
}

function selectOption(idx) {
  const q = currentQuiz.qs[currentQ];
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach((b, i) => {
    b.disabled = true;
    if (i === q.ans) b.classList.add('correct');
    else if (i === idx && idx !== q.ans) b.classList.add('wrong');
  });
  if (idx === q.ans) quizScore++;
  setTimeout(nextQuestion, 1200);
}

function nextQuestion(force) {
  currentQ++;
  if (currentQ >= currentQuiz.qs.length) { endQuiz(); return; }
  renderQuestion();
}

function endQuiz() {
  const total = currentQuiz.qs.length;
  const pct = Math.round((quizScore/total)*100);
  const pts = Math.round((quizScore/total)*currentQuiz.points);
  addPoints(pts);
  document.getElementById('quizRunner').innerHTML = `
    <div class="quiz-result">
      <div class="result-score">${pct}%</div>
      <div class="result-msg">${pct >= 80 ? '🎉 ممتاز!' : pct >= 60 ? '👍 جيد!' : '📚 تحتاج مراجعة'}</div>
      <p style="margin-top:12px;color:var(--text-muted)">${currentLang==='ar'?`حصلت على ${pts} نقطة`:`You earned ${pts} points`}</p>
      <button class="btn-primary" style="margin:24px auto;display:flex" onclick="backToQuizList()"><i class="fas fa-list"></i> ${currentLang==='ar'?'قائمة الاختبارات':'Quiz List'}</button>
    </div>
  `;
}

function backToQuizList() {
  document.getElementById('quizList').classList.remove('hidden');
  document.getElementById('quizRunner').classList.add('hidden');
  document.getElementById('quizRunner').innerHTML = '';
}

// ===== VIDEOS =====
const VIDEO_TABS = ['all', 'math', 'physics', 'chemistry', 'biology', 'cs', 'geology'];
const VIDEO_TAB_NAMES = { all: 'الكل', math: 'رياضيات', physics: 'فيزياء', chemistry: 'كيمياء', biology: 'أحياء', cs: 'علوم الحاسب', geology: 'جيولوجيا' };

function renderVideos() {
  const tabs = document.getElementById('videoTabs');
  tabs.innerHTML = VIDEO_TABS.map(t => `<button class="video-tab ${t === activeVideoTab ? 'active' : ''}" onclick="filterVideos('${t}',this)">${VIDEO_TAB_NAMES[t]}</button>`).join('');
  renderVideoCards();
}

function filterVideos(tab, btn) {
  activeVideoTab = tab;
  document.querySelectorAll('.video-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderVideoCards();
}

function renderVideoCards() {
  const videos = activeVideoTab === 'all' ? VIDEOS : VIDEOS.filter(v => v.dept === activeVideoTab);
  document.getElementById('videosGrid').innerHTML = videos.map(v => `
    <a href="${v.url}" target="_blank" class="video-card" onclick="addPoints(5)">
      <div class="video-thumb">
        <img src="${v.thumb}" alt="${v.title}" onerror="this.style.display='none'">
        <div class="video-play-icon"><i class="fab fa-youtube"></i></div>
      </div>
      <div class="video-info">
        <div class="video-title">${v.title}</div>
        <div class="video-meta">
          <span class="yt-badge">YouTube</span>
          <span><i class="fas fa-eye"></i> ${v.views}</span>
          <span><i class="fas fa-user"></i> ${v.channel}</span>
        </div>
      </div>
    </a>
  `).join('');
}

// ===== COURSES =====
function renderCourses(cat) {
  activeCourse = cat;
  const courses = COURSES.filter(c => c.cat === cat);
  document.getElementById('coursesGrid').innerHTML = courses.map(c => `
    <a href="${c.url}" target="_blank" class="course-card" onclick="addPoints(10)">
      <div class="course-banner"></div>
      <div class="course-body">
        <div class="course-icon">${c.icon}</div>
        <div class="course-title">${currentLang === 'ar' ? c.title : c.titleEn}</div>
        <div class="course-desc">${c.desc}</div>
        <div class="course-meta">
          <span><i class="fas fa-book-open"></i> ${c.lessons} درس</span>
          <span><i class="fas fa-clock"></i> ${c.hours}</span>
          <span><i class="fas fa-signal"></i> ${c.level}</span>
        </div>
      </div>
      <div class="course-link-btn"><i class="fab fa-youtube"></i> ${currentLang === 'ar' ? 'ابدأ التعلم' : 'Start Learning'}</div>
    </a>
  `).join('');
}

function filterCourses(cat, btn) {
  document.querySelectorAll('.course-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderCourses(cat);
}

// ===== LEADERBOARD =====
function renderLeaderboard() {
  const table = document.getElementById('leaderboardTable');
  const rankClass = i => i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : '';
  const rankIcon = i => i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i+1}`;
  const allUsers = [...LEADERBOARD, { name: currentUser?.name || 'أنت', dept: '—', pts: userPoints, level: getLevel(userPoints).name, avatar: currentUser?.avatar || 'https://ui-avatars.com/api/?name=Me&background=6c63ff&color=fff', isMe: true }].sort((a,b) => b.pts - a.pts);
  table.innerHTML = `
    <div class="lb-header">
      <div>${currentLang==='ar'?'الترتيب':'Rank'}</div>
      <div>${currentLang==='ar'?'الطالب':'Student'}</div>
      <div>${currentLang==='ar'?'النقاط':'Points'}</div>
      <div>${currentLang==='ar'?'المستوى':'Level'}</div>
    </div>
    ${allUsers.map((u,i) => `
      <div class="lb-row ${u.isMe ? 'current-user' : ''}">
        <div class="lb-rank ${rankClass(i)}">${rankIcon(i)}</div>
        <div class="lb-user"><img src="${u.avatar}" class="lb-avatar"/><div><div class="lb-name">${u.name}</div><div class="lb-dept">${u.dept}</div></div></div>
        <div class="lb-points">${u.pts.toLocaleString()}</div>
        <div class="lb-level">${u.level}</div>
      </div>
    `).join('')}
  `;
  const chal = document.getElementById('challengesGrid');
  chal.innerHTML = CHALLENGES.map(c => `
    <div class="challenge-card">
      <h4>🎯 ${currentLang==='ar'?c.title:c.titleEn}</h4>
      <p>${c.desc}</p>
      <div class="challenge-reward"><i class="fas fa-coins"></i> ${c.reward}</div>
    </div>
  `).join('');
}

// ===== GEMINI CONFIG =====
// ضع هنا الـ API Key بتاعك من Google AI Studio
// https://aistudio.google.com/app/apikey
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

// تاريخ المحادثة للـ AI
let chatHistory = [];

// ===== AI CHAT =====
async function sendMessage() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;

  // تحقق من الـ API Key
  if (GEMINI_API_KEY === 'ضع-الـ-API-Key-هنا' || GEMINI_API_KEY === '') {
    showToast('⚠️ ضع Gemini API Key في ملف app.js أولاً!');
    appendMsg('⚠️ يرجى إضافة Gemini API Key في ملف app.js — السطر: const GEMINI_API_KEY = "..."', 'ai');
    return;
  }

  input.value = '';
  appendMsg(msg, 'user');
  addPoints(2);

  // أضف رسالة المستخدم لتاريخ المحادثة
  chatHistory.push({ role: 'user', parts: [{ text: msg }] });

  const typing = appendTyping();

  const systemPrompt = currentLang === 'ar'
    ? 'أنت مساعد تعليمي ذكي اسمك "سايكو" لطلاب كلية العلوم. أجب دائماً بالعربية بشكل مختصر وواضح ومفيد. تخصصك في: الرياضيات، الفيزياء، الكيمياء، الأحياء، الجيولوجيا، علوم الحاسب. استخدم أمثلة عملية وبسيطة. إذا كان السؤال خارج نطاق العلوم، أجب بلطف وأعد توجيه الطالب للمواد العلمية.'
    : 'You are an intelligent educational AI assistant named "SciBot" for science faculty students. Always answer clearly and concisely. Your specialties: Mathematics, Physics, Chemistry, Biology, Geology, Computer Science. Use practical examples. If the question is outside science, politely redirect to scientific topics.';

  try {
    const res = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: chatHistory,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024,
        }
      })
    });

    const data = await res.json();
    removeTyping(typing);

    if (data.error) {
      const errMsg = data.error.message || 'خطأ غير معروف';
      appendMsg(`❌ خطأ من Gemini: ${errMsg}`, 'ai');
      chatHistory.pop(); // أزل آخر رسالة لو فشلت
      return;
    }

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text
      || (currentLang === 'ar' ? 'عذراً، لم أفهم السؤال. حاول مرة أخرى.' : 'Sorry, I could not understand. Please try again.');

    // أضف رد الـ AI لتاريخ المحادثة
    chatHistory.push({ role: 'model', parts: [{ text: reply }] });

    // حافظ على آخر 20 رسالة فقط (10 محادثات)
    if (chatHistory.length > 20) chatHistory = chatHistory.slice(-20);

    appendMsg(reply, 'ai');

  } catch (e) {
    removeTyping(typing);
    chatHistory.pop();
    appendMsg(
      currentLang === 'ar'
        ? '❌ تعذر الاتصال بـ Gemini. تحقق من الـ API Key والاتصال بالإنترنت.'
        : '❌ Could not connect to Gemini. Check your API Key and internet connection.',
      'ai'
    );
  }
}

function appendMsg(text, role) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `msg ${role}-msg`;
  const avatarIcon = role === 'ai' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
  div.innerHTML = `<div class="msg-avatar">${avatarIcon}</div><div class="msg-content">${text.replace(/\n/g,'<br>')}</div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return div;
}

function appendTyping() {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg ai-msg';
  div.innerHTML = `<div class="msg-avatar"><i class="fas fa-robot"></i></div><div class="msg-content"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return div;
}

function removeTyping(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }

function handleAIFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const container = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = 'msg user-msg';
    const isImg = file.type.startsWith('image/');
    div.innerHTML = `<div class="msg-avatar"><i class="fas fa-user"></i></div><div class="msg-content">${isImg ? `<img src="${e.target.result}" class="msg-img"/>` : `📎 ${file.name}`}</div>`;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    if (isImg) {
      appendMsg(currentLang === 'ar' ? 'شكراً! تلقيت الصورة. سأحتاج إلى وصف للمحتوى لمساعدتك.' : 'Thanks! I received the image. Please describe what you need help with.', 'ai');
    } else {
      appendMsg(currentLang === 'ar' ? `تلقيت الملف "${file.name}". كيف يمكنني مساعدتك؟` : `Received file "${file.name}". How can I help you?`, 'ai');
    }
    addPoints(5);
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}

// ===== CAMERA =====
async function openCamera() {
  aiCameraMode = false;
  document.getElementById('cameraModal').classList.add('active');
  document.getElementById('capturedImg').style.display = 'none';
  document.getElementById('cameraStream').style.display = 'block';
  document.getElementById('captureBtn').style.display = 'flex';
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({ video: true });
    document.getElementById('cameraStream').srcObject = cameraStream;
  } catch(e) { showToast(currentLang === 'ar' ? 'لا يمكن الوصول للكاميرا' : 'Cannot access camera'); closeCamera(); }
}

async function openCameraAI() {
  aiCameraMode = true;
  await openCamera();
}

function capturePhoto() {
  const video = document.getElementById('cameraStream');
  const canvas = document.getElementById('cameraCanvas');
  canvas.width = video.videoWidth; canvas.height = video.videoHeight;
  canvas.getContext('2d').drawImage(video, 0, 0);
  const dataUrl = canvas.toDataURL('image/jpeg');
  document.getElementById('cameraStream').style.display = 'none';
  document.getElementById('captureBtn').style.display = 'none';
  const imgDiv = document.getElementById('capturedImg');
  imgDiv.innerHTML = `<img src="${dataUrl}" style="width:100%;border-radius:12px"/><button class="btn-primary" style="margin-top:12px;width:100%" onclick="saveCapture('${dataUrl}')"><i class="fas fa-save"></i> حفظ</button>`;
  imgDiv.style.display = 'block';
  stopCamera();
  addPoints(10);
  if (aiCameraMode) {
    closeCamera();
    const container = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = 'msg user-msg';
    div.innerHTML = `<div class="msg-avatar"><i class="fas fa-user"></i></div><div class="msg-content"><img src="${dataUrl}" class="msg-img"/></div>`;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    appendMsg(currentLang === 'ar' ? 'استلمت الصورة! ما الذي تريد أن تعرفه عنها؟' : 'Got the photo! What would you like to know about it?', 'ai');
  }
}

function saveCapture(dataUrl) {
  const a = document.createElement('a'); a.href = dataUrl; a.download = `capture-${Date.now()}.jpg`; a.click();
  showToast(currentLang === 'ar' ? 'تم حفظ الصورة!' : 'Image saved!');
}

function stopCamera() { if (cameraStream) { cameraStream.getTracks().forEach(t => t.stop()); cameraStream = null; } }
function closeCamera() { stopCamera(); document.getElementById('cameraModal').classList.remove('active'); }

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

function showNotif() { showToast(currentLang === 'ar' ? '🔔 لا توجد إشعارات جديدة' : '🔔 No new notifications'); }

// ===== RESTORE THEME =====
const savedTheme = localStorage.getItem('sciTheme');
if (savedTheme) { currentTheme = savedTheme; document.documentElement.setAttribute('data-theme', savedTheme); }
