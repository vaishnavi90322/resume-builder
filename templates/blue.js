function renderBlue(data) {
    const { personal, summary, education, skills, experience, projects, certifications, languages, achievements, hobbies, activeSections } = data;

    const contactLine = [
        personal.email ? `<span>✉ ${personal.email}</span>` : '',
        personal.phone ? `<span>☏ ${personal.phone}</span>` : '',
        personal.location ? `<span>📍 ${personal.location}</span>` : '',
        personal.linkedin ? `<span>in ${personal.linkedin}</span>` : '',
        personal.github ? `<span>⌥ ${personal.github}</span>` : '',
        personal.website ? `<span>🌐 ${personal.website}</span>` : '',
    ].filter(Boolean).join('');

    // ── Education Table ───────────────────────────────
    const educationTableRows = (education || []).map(e => `
    <tr>
      <td>${e.level || e.degree || ''}</td>
      <td>${e.institution || ''}</td>
      <td>${e.board || ''}</td>
      <td>${e.year || ''}</td>
      <td>${e.marks || ''}</td>
      <td>${e.cgpa || e.gpa || ''}</td>
    </tr>`).join('');

    const educationTable = educationTableRows ? `
    <table class="blue-edu-table">
      <thead>
        <tr>
          <th>Level</th>
          <th>Institution</th>
          <th>Board / Sem</th>
          <th>Year</th>
          <th>Marks</th>
          <th>% / CGPA</th>
        </tr>
      </thead>
      <tbody>${educationTableRows}</tbody>
    </table>` : '';

    // ── Skills (multi-category) ────────────────────────
    const techSkills = (skills || []).filter(s => s.trim()).map(s =>
        `<span class="blue-skill-badge">${s}</span>`).join('');

    const langBadges = (languages || []).map(l =>
        `<span class="blue-skill-badge blue-lang-badge">${l}</span>`).join('');

    // ── Experience ────────────────────────────────────
    const experienceHTML = (experience || []).map(e => `
    <div class="blue-entry">
      <div class="blue-entry-row">
        <strong>${e.role || ''}</strong>
        <span class="blue-date">${e.duration || ''}</span>
      </div>
      <div class="blue-entry-sub">${e.company || ''}${e.location ? ' · ' + e.location : ''}</div>
      ${e.description ? `<ul class="blue-bullets">${e.description.split('\n').filter(l => l.trim()).map(l => `<li>${l.replace(/^[-•]\s*/, '')}</li>`).join('')}</ul>` : ''}
    </div>`).join('');

    // ── Projects ─────────────────────────────────────
    const projectsHTML = (projects || []).map(p => `
    <div class="blue-entry">
      <div class="blue-entry-row">
        <strong>${p.name || ''}</strong>${p.link ? ` <a href="${p.link}" class="blue-link">&nbsp;${p.link}</a>` : ''}
        <span class="blue-date">${p.date || ''}</span>
      </div>
      ${p.techStack ? `<div class="blue-entry-sub">${p.techStack}</div>` : ''}
      ${p.description ? `<ul class="blue-bullets">${p.description.split('\n').filter(l => l.trim()).map(l => `<li>${l.replace(/^[-•]\s*/, '')}</li>`).join('')}</ul>` : ''}
    </div>`).join('');

    // ── Certifications & Achievements ─────────────────
    const certsHTML = (certifications || []).map(c => `
    <div class="blue-entry">
      <div class="blue-entry-row">
        <strong>${c.name || ''}</strong>
        <span class="blue-date">${c.date || ''}</span>
      </div>
      <div class="blue-entry-sub">${c.issuer || ''}</div>
    </div>`).join('');

    const achievementsHTML = (achievements || []).map(a => `
    <div class="blue-entry">
      <div class="blue-entry-row">
        <strong>${a.title || ''}</strong>
        <span class="blue-date">${a.date || ''}</span>
      </div>
      ${a.description ? `<div class="blue-entry-desc">${a.description}</div>` : ''}
    </div>`).join('');

    // Combined certs + achievements block
    const certAchHTML = [
        activeSections.certifications ? certsHTML : '',
        activeSections.achievements ? achievementsHTML : '',
    ].filter(Boolean).join('');

    const hobbiesHTML = hobbies ? `
    <div class="blue-section">
      <div class="blue-section-title">HOBBIES &amp; INTERESTS</div>
      <div class="blue-entry-desc">${hobbies}</div>
    </div>` : '';

    return `
  <div class="blue-resume">

    <!-- ── HEADER ── -->
    <div class="blue-header">
      <div class="blue-name">${personal.name || 'Your Name'}</div>
      ${personal.title ? `<div class="blue-title">${personal.title}</div>` : ''}
      <div class="blue-contact">${contactLine}</div>
    </div>

    <!-- ── BODY ── -->
    <div class="blue-body">

      ${summary ? `
      <div class="blue-section">
        <div class="blue-section-title">OBJECTIVE / ABOUT ME</div>
        <div class="blue-entry-desc">${summary}</div>
      </div>` : ''}

      ${educationTable ? `
      <div class="blue-section">
        <div class="blue-section-title">EDUCATION</div>
        ${educationTable}
      </div>` : ''}

      ${(skills && skills.length) || (activeSections.languages && languages && languages.length) ? `
      <div class="blue-section">
        <div class="blue-section-title">SKILLS</div>
        ${skills && skills.length ? `<div class="blue-skill-group"><span class="blue-skill-label">Technical:</span><div class="blue-skill-wrap">${techSkills}</div></div>` : ''}
        ${activeSections.languages && langBadges ? `<div class="blue-skill-group"><span class="blue-skill-label">Languages:</span><div class="blue-skill-wrap">${langBadges}</div></div>` : ''}
      </div>` : ''}

      ${activeSections.experience && experienceHTML ? `
      <div class="blue-section">
        <div class="blue-section-title">WORK EXPERIENCE</div>
        ${experienceHTML}
      </div>` : ''}

      ${activeSections.projects && projectsHTML ? `
      <div class="blue-section">
        <div class="blue-section-title">PROJECTS</div>
        ${projectsHTML}
      </div>` : ''}

      ${certAchHTML ? `
      <div class="blue-section">
        <div class="blue-section-title">CERTIFICATIONS &amp; ACHIEVEMENTS</div>
        ${certAchHTML}
      </div>` : ''}

      ${hobbiesHTML}

    </div>
  </div>`;
}
