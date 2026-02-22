function renderClassic(data) {
  const { personal, summary, education, skills, experience, projects, certifications, languages, achievements, hobbies, activeSections } = data;

  const skillList = (skills || []).join(' • ');
  const langList = (languages || []).join(' • ');

  const educationHTML = (education || []).map(e => `
    <div class="rt-entry">
      <div class="classic-entry-row">
        <strong>${e.level || e.degree || ''}</strong>
        <span class="classic-date">${e.year || ''}</span>
      </div>
      <div class="classic-sub">${e.institution || ''}${e.board ? ' | ' + e.board : ''}${e.cgpa || e.gpa ? ' | ' + (e.cgpa || e.gpa) : ''}</div>
      ${e.details ? `<div class="classic-desc">${e.details}</div>` : ''}
    </div>`).join('');

  const experienceHTML = (experience || []).map(e => `
    <div class="rt-entry">
      <div class="classic-entry-row">
        <strong>${e.role || ''}</strong>
        <span class="classic-date">${e.duration || ''}</span>
      </div>
      <div class="classic-sub">${e.company || ''}${e.location ? ' | ' + e.location : ''}</div>
      ${e.description ? `<ul class="rt-bullets">${e.description.split('\n').filter(l => l.trim()).map(l => `<li>${l.replace(/^[-•]\s*/, '')}</li>`).join('')}</ul>` : ''}
    </div>`).join('');

  const projectsHTML = (projects || []).map(p => `
    <div class="rt-entry">
      <div class="classic-entry-row">
        <strong>${p.name || ''}${p.link ? ' — <a href="' + p.link + '" class="rt-link">' + p.link + '</a>' : ''}</strong>
        <span class="classic-date">${p.date || ''}</span>
      </div>
      ${p.techStack ? `<div class="classic-sub">${p.techStack}</div>` : ''}
      ${p.description ? `<ul class="rt-bullets">${p.description.split('\n').filter(l => l.trim()).map(l => `<li>${l.replace(/^[-•]\s*/, '')}</li>`).join('')}</ul>` : ''}
    </div>`).join('');

  const certsHTML = (certifications || []).map(c => `
    <div class="rt-entry">
      <div class="classic-entry-row">
        <strong>${c.name || ''}</strong>
        <span class="classic-date">${c.date || ''}</span>
      </div>
      <div class="classic-sub">${c.issuer || ''}</div>
    </div>`).join('');

  const achievementsHTML = (achievements || []).map(a => `
    <div class="rt-entry">
      <div class="classic-entry-row">
        <strong>${a.title || ''}</strong>
        <span class="classic-date">${a.date || ''}</span>
      </div>
      ${a.description ? `<div class="classic-desc">${a.description}</div>` : ''}
    </div>`).join('');

  const contactLine = [personal.email, personal.phone, personal.location, personal.linkedin, personal.github, personal.website].filter(Boolean).join(' | ');

  return `
  <div class="classic-resume">
    <div class="classic-header">
      <div class="classic-name">${personal.name || 'Your Name'}</div>
      ${personal.title ? `<div class="classic-title-line">${personal.title}</div>` : ''}
      <div class="classic-contact">${contactLine}</div>
    </div>
    <hr class="classic-divider"/>

    ${summary ? `
    <div class="classic-section">
      <div class="classic-section-title">PROFESSIONAL SUMMARY</div>
      <hr class="classic-title-rule"/>
      <div class="classic-desc">${summary}</div>
    </div>` : ''}

    ${educationHTML ? `
    <div class="classic-section">
      <div class="classic-section-title">EDUCATION</div>
      <hr class="classic-title-rule"/>
      ${educationHTML}
    </div>` : ''}

    ${skills && skills.length ? `
    <div class="classic-section">
      <div class="classic-section-title">SKILLS</div>
      <hr class="classic-title-rule"/>
      <div class="classic-desc">${skillList}</div>
    </div>` : ''}

    ${activeSections.languages && langList ? `
    <div class="classic-section">
      <div class="classic-section-title">LANGUAGES</div>
      <hr class="classic-title-rule"/>
      <div class="classic-desc">${langList}</div>
    </div>` : ''}

    ${activeSections.experience && experienceHTML ? `
    <div class="classic-section">
      <div class="classic-section-title">WORK EXPERIENCE</div>
      <hr class="classic-title-rule"/>
      ${experienceHTML}
    </div>` : ''}

    ${activeSections.projects && projectsHTML ? `
    <div class="classic-section">
      <div class="classic-section-title">PROJECTS</div>
      <hr class="classic-title-rule"/>
      ${projectsHTML}
    </div>` : ''}

    ${activeSections.certifications && certsHTML ? `
    <div class="classic-section">
      <div class="classic-section-title">CERTIFICATIONS</div>
      <hr class="classic-title-rule"/>
      ${certsHTML}
    </div>` : ''}

    ${activeSections.achievements && achievementsHTML ? `
    <div class="classic-section">
      <div class="classic-section-title">ACHIEVEMENTS</div>
      <hr class="classic-title-rule"/>
      ${achievementsHTML}
    </div>` : ''}

    ${hobbies ? `
    <div class="classic-section">
      <div class="classic-section-title">HOBBIES &amp; INTERESTS</div>
      <hr class="classic-title-rule"/>
      <div class="classic-desc">${hobbies}</div>
    </div>` : ''}
  </div>`;
}
