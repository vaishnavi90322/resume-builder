// =====================================================
//  RESUME BUILDER – app.js
// =====================================================

// ── State ──────────────────────────────────────────
let activeTemplate = 'modern';
let skills = [];
let languages = [];
let educationList = [];
let experienceList = [];
let projectsList = [];
let certificationsList = [];
let achievementsList = [];
let hobbies = '';

let activeSections = {
  experience: false,       // off by default for students
  projects: true,
  certifications: true,
  languages: false,
  achievements: false,
  hobbies: false,
};

// ── DOM Ready ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initSectionChips();
  initTemplatePicker();
  initCollapsibles();
  initSkillsInput();
  initLanguagesInput();
  addEducation(true);
  addProject(true);
  bindAllInputs();
  renderPreview();
});

// ── Section Toggle Chips ────────────────────────────
function initSectionChips() {
  document.querySelectorAll('.section-chip').forEach(chip => {
    const section = chip.dataset.section;
    if (activeSections[section]) chip.classList.add('active');
    chip.addEventListener('click', () => {
      activeSections[section] = !activeSections[section];
      chip.classList.toggle('active', activeSections[section]);
      // Show/hide the corresponding sidebar group
      const group = document.getElementById(`group-${section}`);
      if (group) {
        if (activeSections[section]) {
          group.style.display = '';
          group.classList.add('open');
        } else {
          group.style.display = 'none';
        }
      }
      renderPreview();
    });
    // Sync initial visibility
    const group = document.getElementById(`group-${section}`);
    if (group && !activeSections[section]) group.style.display = 'none';
  });
}

// ── Template Picker ─────────────────────────────────
function initTemplatePicker() {
  document.querySelectorAll('.template-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.template-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      activeTemplate = card.dataset.template;
      renderPreview();
    });
  });
}

// ── Collapsible Groups ───────────────────────────────
function initCollapsibles() {
  document.querySelectorAll('.sidebar-group-header').forEach(header => {
    header.addEventListener('click', () => {
      header.parentElement.classList.toggle('open');
    });
  });
}

// ── Skills Input ──────────────────────────────────────
function initSkillsInput() {
  const input = document.getElementById('skill-input');
  const btn = document.querySelector('.skills-add-btn');
  if (!input || !btn) return;
  btn.addEventListener('click', () => addSkill(input.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(input.value); } });
}
function addSkill(val, isLang = false) {
  val = val.trim();
  if (!val) return;
  if (isLang) {
    if (!languages.includes(val)) { languages.push(val); renderLanguageTags(); }
    const li = document.getElementById('lang-input'); if (li) li.value = '';
  } else {
    if (!skills.includes(val)) { skills.push(val); renderSkillTags(); }
    const si = document.getElementById('skill-input'); if (si) si.value = '';
  }
  renderPreview();
}
function removeSkill(val) { skills = skills.filter(s => s !== val); renderSkillTags(); renderPreview(); }
function renderSkillTags() {
  const wrap = document.getElementById('skills-tags');
  if (!wrap) return;
  wrap.innerHTML = skills.map(s => `<span class="skill-tag">${s}<span class="remove-skill" onclick="removeSkill('${s.replace(/'/g, "\\'")}')">✕</span></span>`).join('');
}

// ── Languages Input ───────────────────────────────────
function initLanguagesInput() {
  const input = document.getElementById('lang-input');
  const btn = document.querySelector('.langs-add-btn');
  if (!input || !btn) return;
  btn.addEventListener('click', () => addSkill(input.value, true));
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(input.value, true); } });
}
function removeLang(val) { languages = languages.filter(l => l !== val); renderLanguageTags(); renderPreview(); }
function renderLanguageTags() {
  const wrap = document.getElementById('langs-tags');
  if (!wrap) return;
  wrap.innerHTML = languages.map(l => `<span class="skill-tag">${l}<span class="remove-skill" onclick="removeLang('${l.replace(/'/g, "\\'")}')">✕</span></span>`).join('');
}

// ── Dynamic Lists ─────────────────────────────────────

// ─ Education ─
function addEducation(first = false) {
  const id = Date.now();
  educationList.push({ id, level: '', institution: '', board: '', year: '', marks: '', cgpa: '' });
  renderEducationList();
  if (!first) renderPreview();
}
function removeEducation(id) {
  educationList = educationList.filter(e => e.id !== id);
  renderEducationList();
  renderPreview();
}
function renderEducationList() {
  const container = document.getElementById('education-list');
  if (!container) return;
  container.innerHTML = educationList.map((e, i) => `
    <div class="dyn-item" data-id="${e.id}">
      <div class="dyn-item-header">
        <span class="dyn-item-num">Education ${i + 1}</span>
        ${educationList.length > 1 ? `<button class="btn-remove-item" onclick="removeEducation(${e.id})">✕ Remove</button>` : ''}
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Level / Degree</label>
          <input type="text" placeholder="e.g. 10th / School, 12th / Inter, B.Tech CSE" value="${e.level}" oninput="updateEdu(${e.id},'level',this.value)"/>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Institution</label>
          <input type="text" placeholder="School / College / University" value="${e.institution}" oninput="updateEdu(${e.id},'institution',this.value)"/>
        </div>
        <div class="form-group" style="max-width:100px">
          <label>Year</label>
          <input type="text" placeholder="2023" value="${e.year}" oninput="updateEdu(${e.id},'year',this.value)"/>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Board / University</label>
          <input type="text" placeholder="State / CBSE / JNTU" value="${e.board}" oninput="updateEdu(${e.id},'board',this.value)"/>
        </div>
        <div class="form-group" style="max-width:110px">
          <label>Marks / Score</label>
          <input type="text" placeholder="585/600" value="${e.marks}" oninput="updateEdu(${e.id},'marks',this.value)"/>
        </div>
        <div class="form-group" style="max-width:110px">
          <label>% / CGPA</label>
          <input type="text" placeholder="97.8%" value="${e.cgpa}" oninput="updateEdu(${e.id},'cgpa',this.value)"/>
        </div>
      </div>
    </div>`).join('');
}
function updateEdu(id, field, value) {
  const item = educationList.find(e => e.id === id);
  if (item) { item[field] = value; renderPreview(); }
}

// ─ Experience ─
function addExperience() {
  const id = Date.now();
  experienceList.push({ id, role: '', company: '', location: '', duration: '', description: '' });
  renderExperienceList();
}
function removeExperience(id) {
  experienceList = experienceList.filter(e => e.id !== id);
  renderExperienceList();
  renderPreview();
}
function renderExperienceList() {
  const container = document.getElementById('experience-list');
  if (!container) return;
  container.innerHTML = experienceList.map((e, i) => `
    <div class="dyn-item" data-id="${e.id}">
      <div class="dyn-item-header">
        <span class="dyn-item-num">Experience ${i + 1}</span>
        <button class="btn-remove-item" onclick="removeExperience(${e.id})">✕ Remove</button>
      </div>
      <div class="form-group">
        <label>Job Title / Role</label>
        <input type="text" placeholder="Software Engineering Intern" value="${e.role}" oninput="updateExp(${e.id},'role',this.value)"/>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Company</label>
          <input type="text" placeholder="Company Name" value="${e.company}" oninput="updateExp(${e.id},'company',this.value)"/>
        </div>
        <div class="form-group" style="max-width:120px">
          <label>Location</label>
          <input type="text" placeholder="Remote / City" value="${e.location}" oninput="updateExp(${e.id},'location',this.value)"/>
        </div>
      </div>
      <div class="form-group">
        <label>Duration</label>
        <input type="text" placeholder="Jun 2024 – Aug 2024" value="${e.duration}" oninput="updateExp(${e.id},'duration',this.value)"/>
      </div>
      <div class="form-group">
        <label>Responsibilities (one per line)</label>
        <textarea placeholder="- Built REST API endpoints using Node.js&#10;- Improved page load time by 40%" oninput="updateExp(${e.id},'description',this.value)">${e.description}</textarea>
      </div>
    </div>`).join('');
}
function updateExp(id, field, value) {
  const item = experienceList.find(e => e.id === id);
  if (item) { item[field] = value; renderPreview(); }
}

// ─ Projects ─
function addProject(first = false) {
  const id = Date.now();
  projectsList.push({ id, name: '', techStack: '', date: '', link: '', description: '' });
  renderProjectsList();
  if (!first) renderPreview();
}
function removeProject(id) {
  projectsList = projectsList.filter(p => p.id !== id);
  renderProjectsList();
  renderPreview();
}
function renderProjectsList() {
  const container = document.getElementById('projects-list');
  if (!container) return;
  container.innerHTML = projectsList.map((p, i) => `
    <div class="dyn-item" data-id="${p.id}">
      <div class="dyn-item-header">
        <span class="dyn-item-num">Project ${i + 1}</span>
        ${projectsList.length > 1 ? `<button class="btn-remove-item" onclick="removeProject(${p.id})">✕ Remove</button>` : ''}
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Project Name</label>
          <input type="text" placeholder="My Awesome Project" value="${p.name}" oninput="updateProj(${p.id},'name',this.value)"/>
        </div>
        <div class="form-group" style="max-width:110px">
          <label>Date</label>
          <input type="text" placeholder="Jan 2025" value="${p.date}" oninput="updateProj(${p.id},'date',this.value)"/>
        </div>
      </div>
      <div class="form-group">
        <label>Tech Stack / Technologies</label>
        <input type="text" placeholder="React, Node.js, MongoDB" value="${p.techStack}" oninput="updateProj(${p.id},'techStack',this.value)"/>
      </div>
      <div class="form-group">
        <label>Link (GitHub / Live URL)</label>
        <input type="text" placeholder="https://github.com/…" value="${p.link}" oninput="updateProj(${p.id},'link',this.value)"/>
      </div>
      <div class="form-group">
        <label>Description (one per line)</label>
        <textarea placeholder="- Built a full-stack app with React&#10;- Deployed on Vercel" oninput="updateProj(${p.id},'description',this.value)">${p.description}</textarea>
      </div>
    </div>`).join('');
}
function updateProj(id, field, value) {
  const item = projectsList.find(p => p.id === id);
  if (item) { item[field] = value; renderPreview(); }
}

// ─ Certifications ─
function addCertification() {
  const id = Date.now();
  certificationsList.push({ id, name: '', issuer: '', date: '' });
  renderCertsList();
}
function removeCertification(id) {
  certificationsList = certificationsList.filter(c => c.id !== id);
  renderCertsList();
  renderPreview();
}
function renderCertsList() {
  const container = document.getElementById('certifications-list');
  if (!container) return;
  container.innerHTML = certificationsList.map((c, i) => `
    <div class="dyn-item" data-id="${c.id}">
      <div class="dyn-item-header">
        <span class="dyn-item-num">Cert ${i + 1}</span>
        <button class="btn-remove-item" onclick="removeCertification(${c.id})">✕ Remove</button>
      </div>
      <div class="form-group">
        <label>Certificate Name</label>
        <input type="text" placeholder="AWS Cloud Practitioner" value="${c.name}" oninput="updateCert(${c.id},'name',this.value)"/>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Issuer</label>
          <input type="text" placeholder="Amazon Web Services" value="${c.issuer}" oninput="updateCert(${c.id},'issuer',this.value)"/>
        </div>
        <div class="form-group" style="max-width:110px">
          <label>Date</label>
          <input type="text" placeholder="Mar 2024" value="${c.date}" oninput="updateCert(${c.id},'date',this.value)"/>
        </div>
      </div>
    </div>`).join('');
}
function updateCert(id, field, value) {
  const item = certificationsList.find(c => c.id === id);
  if (item) { item[field] = value; renderPreview(); }
}

// ─ Achievements ─
function addAchievement() {
  const id = Date.now();
  achievementsList.push({ id, title: '', date: '', description: '' });
  renderAchievementsList();
}
function removeAchievement(id) {
  achievementsList = achievementsList.filter(a => a.id !== id);
  renderAchievementsList();
  renderPreview();
}
function renderAchievementsList() {
  const container = document.getElementById('achievements-list');
  if (!container) return;
  container.innerHTML = achievementsList.map((a, i) => `
    <div class="dyn-item" data-id="${a.id}">
      <div class="dyn-item-header">
        <span class="dyn-item-num">Achievement ${i + 1}</span>
        <button class="btn-remove-item" onclick="removeAchievement(${a.id})">✕ Remove</button>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Title</label>
          <input type="text" placeholder="National Hackathon Winner" value="${a.title}" oninput="updateAch(${a.id},'title',this.value)"/>
        </div>
        <div class="form-group" style="max-width:110px">
          <label>Date</label>
          <input type="text" placeholder="Nov 2024" value="${a.date}" oninput="updateAch(${a.id},'date',this.value)"/>
        </div>
      </div>
      <div class="form-group">
        <label>Description</label>
        <textarea placeholder="Won 1st place among 500+ teams…" oninput="updateAch(${a.id},'description',this.value)">${a.description}</textarea>
      </div>
    </div>`).join('');
}
function updateAch(id, field, value) {
  const item = achievementsList.find(a => a.id === id);
  if (item) { item[field] = value; renderPreview(); }
}

// ── Bind All Inputs ───────────────────────────────────
function bindAllInputs() {
  document.querySelectorAll('input[data-field], textarea[data-field]').forEach(el => {
    el.addEventListener('input', renderPreview);
    el.addEventListener('change', renderPreview);
  });
}

// ── Collect Form Data ─────────────────────────────────
function collectData() {
  const g = id => document.getElementById(id);
  return {
    personal: {
      name: g('p-name')?.value || '',
      title: g('p-title')?.value || '',
      email: g('p-email')?.value || '',
      phone: g('p-phone')?.value || '',
      location: g('p-location')?.value || '',
      linkedin: g('p-linkedin')?.value || '',
      github: g('p-github')?.value || '',
      website: g('p-website')?.value || '',
    },
    summary: g('summary')?.value || '',
    skills,
    languages,
    education: educationList,
    experience: experienceList,
    projects: projectsList,
    certifications: certificationsList,
    achievements: achievementsList,
    hobbies: g('hobbies')?.value || '',
    activeSections,
  };
}

// ── Render Preview ────────────────────────────────────
function renderPreview() {
  const data = collectData();
  let html = '';
  if (activeTemplate === 'modern') html = renderModern(data);
  if (activeTemplate === 'classic') html = renderClassic(data);
  if (activeTemplate === 'minimal') html = renderMinimal(data);
  if (activeTemplate === 'blue') html = renderBlue(data);
  const preview = document.getElementById('resume-preview');
  if (preview) preview.innerHTML = html;
}

// ── Download PDF ──────────────────────────────────────
function downloadPDF() {
  // Show a brief toast so the user knows what to do in the print dialog
  showPrintToast();

  // Small delay so toast renders before print dialog opens
  setTimeout(() => {
    window.print();
  }, 300);
}

function showPrintToast() {
  let toast = document.getElementById('print-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'print-toast';
    toast.style.cssText = [
      'position:fixed',
      'bottom:24px',
      'left:50%',
      'transform:translateX(-50%)',
      'background:#1e293b',
      'color:#f1f5f9',
      'padding:14px 22px',
      'border-radius:12px',
      'font-size:0.85rem',
      'font-weight:500',
      'z-index:10000',
      'box-shadow:0 8px 30px rgba(0,0,0,0.4)',
      'border:1px solid #334155',
      'display:flex',
      'align-items:center',
      'gap:10px',
      'white-space:nowrap',
      'opacity:0',
      'transition:opacity 0.2s',
    ].join(';');
    toast.innerHTML = '🖨️ &nbsp;In the print dialog &rarr; set <strong>Destination</strong> to <strong>"Save as PDF"</strong> &rarr; click <strong>Save</strong>';
    document.body.appendChild(toast);
  }
  // Fade in
  requestAnimationFrame(() => { toast.style.opacity = '1'; });
  // Fade out after 8s
  setTimeout(() => { toast.style.opacity = '0'; }, 8000);
}
