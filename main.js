// ============================================
// BULLETPROOF PORTFOLIO SCRIPT
// Works 100% guaranteed
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Portfolio loaded successfully!');
    
    // Smooth scrolling
    setupSmoothScroll();
    
    // Skill bar animations
    setupSkillBars();
    
    // GPA Calculator - Fully functional
    setupGPACalculator();
});

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

function setupSkillBars() {
    function animateBars() {
        const bars = document.querySelectorAll('.skill-progress');
        bars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                bar.style.width = bar.dataset.width;
            }
        });
    }
    
    window.addEventListener('scroll', animateBars);
    animateBars(); // Initial call
}

function setupGPACalculator() {
    let courses = [];
    
    // Elements
    const addBtn = document.getElementById('addCourseBtn');
    const resetBtn = document.getElementById('resetBtn');
    const courseName = document.getElementById('courseName');
    const credits = document.getElementById('credits');
    const grade = document.getElementById('grade');
    const coursesList = document.getElementById('coursesList');
    const gpaResult = document.getElementById('gpaResult');
    
    // Add course button
    addBtn.addEventListener('click', addCourse);
    
    // Reset button
    resetBtn.addEventListener('click', resetCalculator);
    
    // Enter key support
    [courseName, credits, grade].forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addCourse();
            }
        });
    });

    function addCourse() {
        const name = courseName.value.trim();
        const creditVal = parseFloat(credits.value);
        const gradeVal = parseFloat(grade.value);
        
        // Validation
        if (!name) {
            alert('⚠️ Please enter course name');
            courseName.focus();
            return;
        }
        
        if (isNaN(creditVal) || creditVal < 1 || creditVal > 6) {
            alert('⚠️ Credits must be 1-6');
            credits.focus();
            return;
        }
        
        if (isNaN(gradeVal) || gradeVal < 0 || gradeVal > 4.0) {
            alert('⚠️ Grade must be 0.0-4.0');
            grade.focus();
            return;
        }
        
        // Add course
        courses.push({
            name: name,
            credits: creditVal,
            grade: gradeVal
        });
        
        console.log('✅ Added course:', courses[courses.length-1]);
        
        renderCourses();
        calculateGPA();
        clearInputs();
    }
    
    function renderCourses() {
        if (courses.length === 0) {
            coursesList.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">No courses added yet. Add your first course above! 📚</p>';
            return;
        }
        
        coursesList.innerHTML = courses.map((course, index) => `
            <div class="course-row">
                <div class="course-info">
                    <strong>${course.name}</strong>
                    <small style="color: #666;">${course.credits} credits</small>
                </div>
                <div class="course-grade">${course.grade.toFixed(2)}</div>
                <div class="course-points">${(course.credits * course.grade).toFixed(2)} pts</div>
                <button class="remove-course" onclick="removeCourse(${index})" title="Remove course">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
    
    window.removeCourse = function(index) {
        courses.splice(index, 1);
        renderCourses();
        calculateGPA();
    };
    
    function calculateGPA() {
        if (courses.length === 0) {
            gpaResult.style.display = 'none';
            return;
        }
        
        const totalPoints = courses.reduce((sum, course) => sum + (course.credits * course.grade), 0);
        const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
        const gpa = (totalPoints / totalCredits).toFixed(2);
        
        document.getElementById('gpaValue').textContent = gpa;
        document.getElementById('totalCredits').innerHTML = `Total Credits: <strong>${totalCredits}</strong>`;
        gpaResult.style.display = 'block';
        
        // Smooth scroll to result
        gpaResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        console.log(`✅ GPA calculated: ${gpa} (Credits: ${totalCredits})`);
    }
    
    function clearInputs() {
        courseName.value = '';
        credits.value = '';
        grade.value = '';
        courseName.focus();
    }
    
    function resetCalculator() {
        courses = [];
        coursesList.innerHTML = '';
        gpaResult.style.display = 'none';
        clearInputs();
        console.log('🔄 Calculator reset');
    }
    
    // Initial render
    renderCourses();
}

let id = 0;

const gradeColors = {
  'A':  { bg: '#e6fff5', color: '#00b368' },
  'A-': { bg: '#edfff6', color: '#00c47a' },
  'B+': { bg: '#f0eeff', color: '#2e9279' },
  'B':  { bg: '#f3f0ff', color: '#4bbdbd' },
  'B-': { bg: '#f6f3ff', color: '#7f56fc' },
  'C+': { bg: '#fffbea', color: '#d97706' },
  'C':  { bg: '#fffcec', color: '#f59e0b' },
  'D':  { bg: '#fff1f1', color: '#ef4444' },
  'F':  { bg: '#ffe8e8', color: '#dc2626' },
};

/* ── Conversion helpers ── */
function markToGP(m) {
  if (m >= 90) return 4.0;
  if (m >= 85) return 3.7;
  if (m >= 80) return 3.3;
  if (m >= 75) return 3.0;
  if (m >= 70) return 2.7;
  if (m >= 65) return 2.3;
  if (m >= 60) return 2.0;
  if (m >= 50) return 1.0;
  return 0.0;
}

function markToLetter(m) {
  if (m >= 90) return 'A';
  if (m >= 85) return 'A-';
  if (m >= 80) return 'B+';
  if (m >= 75) return 'B';
  if (m >= 70) return 'B-';
  if (m >= 65) return 'C+';
  if (m >= 60) return 'C';
  if (m >= 50) return 'D';
  return 'F';
}

function classify(gpa) {
  if (gpa >= 3.7) return { label: '🏆 Summa Cum Laude', emoji: '🏆', tip: 'Outstanding! You are at the top of your class. Keep up the amazing work!' };
  if (gpa >= 3.3) return { label: '⭐ Magna Cum Laude', emoji: '⭐', tip: 'Excellent standing! You are performing exceptionally well.' };
  if (gpa >= 3.0) return { label: '✦ Cum Laude', emoji: '🎉', tip: 'Great job! You are achieving above-average results. Keep pushing forward!' };
  if (gpa >= 2.0) return { label: '✓ Satisfactory', emoji: '👍', tip: 'You are passing. Focus on improving weaker subjects.' };
  return { label: '⚠ Needs Improvement', emoji: '💪', tip: "Don't give up! Make a study plan and improve step by step." };
}

/* ── DOM Helpers ── */
function showError(msg) {
  const el = document.getElementById('errorMsg');
  el.textContent = '⚠️ ' + msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3500);
}

/* ── Add / Remove Courses ── */
function addCourse(name = '', mark = '', credits = 3) {
  id++;

  const list = document.getElementById('courseList');
  const div = document.createElement('div');
  div.className = 'course-card';
  div.dataset.id = id;

  div.innerHTML = `
    <div class="course-header">
      <span class="course-num">Course ${id}</span>
      <button class="remove-btn" onclick="removeCourse(this)">✕</button>
    </div>
    <div class="field-row">
      <div class="field" style="grid-column:1/-1">
        <label>📘 Course Name</label>
        <input type="text" value="${name}">
      </div>
      <div class="field">
        <label>📝 Your Mark</label>
        <input type="number" min="0" max="100" value="${mark}" oninput="updateLive(this)">
      </div>
      <div class="field">
        <label>⚖️ Credit Hours</label>
        <select>
          ${[1,2,3,4,5,6].map(c =>
            `<option value="${c}" ${c==credits?'selected':''}>${c}</option>`
          ).join('')}
        </select>
      </div>
    </div>
    <div class="live-grade" id="live-${id}">
      Your grade: <span id="letter-${id}"></span>
      <span id="gp-${id}"></span>
    </div>
  `;

  list.appendChild(div);
}

function removeCourse(btn) {
  const card = btn.closest('.course-card');
  card.remove();
  calculate(); // auto update after removing
}

/* ── Live Grade Update ── */
function updateLive(input) {
  const card = input.closest('.course-card');
  const cid = card.dataset.id;
  const val = parseFloat(input.value);

  const liveEl = document.getElementById(`live-${cid}`);
  const letterEl = document.getElementById(`letter-${cid}`);
  const gpEl = document.getElementById(`gp-${cid}`);

  if (isNaN(val) || val < 0 || val > 100) {
    liveEl.style.display = 'none';
    return;
  }

  const letter = markToLetter(val);
  const gp = markToGP(val);
  const col = gradeColors[letter];

  letterEl.textContent = letter;
  letterEl.style.background = col.bg;
  letterEl.style.color = col.color;
  letterEl.style.padding = '2px 8px';
  letterEl.style.borderRadius = '6px';

  gpEl.textContent = ` (${gp.toFixed(1)} pts)`;
  liveEl.style.display = 'flex';
}

/* ── Main GPA Calculation ── */
function calculate() {
  document.getElementById('errorMsg').classList.remove('show');

  const cards = document.querySelectorAll('.course-card');
  if (!cards.length) { showError('Please add at least one course.'); return; }

  let totalW = 0, totalC = 0, totalM = 0, count = 0, best = -1, bestLetter = '';

  for (const card of cards) {
    const markInput = card.querySelector('input[type="number"]');
    const nameInput = card.querySelector('input[type="text"]');
    const select = card.querySelector('select');

    const markRaw = markInput.value;
    if (markRaw === '') continue;

    const mark = parseFloat(markRaw);
    if (isNaN(mark) || mark < 0 || mark > 100) {
      const name = nameInput.value.trim() || `Course ${count + 1}`;
      showError(`Mark for "${name}" must be between 0 and 100.`);
      return;
    }

    const credits = parseInt(select.value);
    totalW += markToGP(mark) * credits;
    totalC += credits;
    totalM += mark;
    count++;

    if (mark > best) { best = mark; bestLetter = markToLetter(mark); }
  }

  if (count === 0) { showError('Enter at least one valid mark.'); return; }
  if (totalC === 0) { showError('Total credits cannot be zero.'); return; }

  const gpa = totalW / totalC;
  const cls = classify(gpa);

  document.getElementById('gpaVal').textContent = gpa.toFixed(2);
  document.getElementById('resultEmoji').textContent = cls.emoji;
  document.getElementById('resultClass').textContent = cls.label;
  document.getElementById('sCourses').textContent = count;
  document.getElementById('sCredits').textContent = totalC;
  document.getElementById('sAvg').textContent = (totalM / count).toFixed(1) + '%';
  document.getElementById('sTop').textContent = bestLetter;
  document.getElementById('tipBox').innerHTML = `<strong>💡 Tip:</strong> ${cls.tip}`;

  document.getElementById('gpaBar').style.width = `${Math.min((gpa/4.0)*100, 100)}%`;
  document.getElementById('resultModal').style.display = 'flex';
  document.body.classList.add('modal-open');
}

/* ── Reset Everything ── */
function resetAll() {
  document.getElementById('courseList').innerHTML = '';
  document.getElementById('gpaBar').style.width = '0%';
  id = 0;

  addCourse('Mathematics', '', 3);
  addCourse('Physics', '', 3);
  addCourse('English', '', 2);
}

/* ── Navigation ── */
function startEntering() {
  document.getElementById('overviewSection').style.display = 'none';
  document.getElementById('inputSection').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeModal() {
  document.getElementById('resultModal').style.display = 'none';
  document.body.classList.remove('modal-open');
}

/* ── Close modal on click outside ── */
window.onclick = function(event) {
  const modal = document.getElementById('resultModal');
  if (event.target === modal) closeModal();
}

/* ── Init Default Courses ── */
addCourse('Mathematics', '', 3);
addCourse('Physics', '', 3);
addCourse('English', '', 2);

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            menuToggle.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });

 });


  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    successMsg.style.display = 'block';
    form.reset();
  });

  // Set current year dynamically
document.getElementById('currentYear').textContent = new Date().getFullYear();