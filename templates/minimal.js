function renderMinimal(data) {
  const { personal, summary, education, skills, experience, projects, certifications, languages, achievements, hobbies, activeSections } = data;

  const skillList = (skills || []).join(', ');
  const langList = (languages || []).join(', ');

  const educationHTML = (education || []).map(e => `
    <div class="min-entry">
      <div class="min-entry-row">
        <span class="min-entry-title">${e.level || e.degree || ''}</span>
        <span class="min-entry-date">${e.year || ''}</span>
      </div>
      <div class="min-entry-sub">${e.institution || ''}${e.board ? ' — ' + e.board : ''}${e.cgpa || e.gpa ? ' — ' + (e.cgpa || e.gpa) : ''}</div>
    </div>`).join('');

  const experienceHTML = (experience || []).map(e => `
    <div class="min-entry">
      <div class="min-entry-row">
        <span class="min-entry-title">${e.role || ''}</span>
        <span class="min-entry-date">${e.duration || ''}</span>
      </div>
      <div class="min-entry-sub">${e.company || ''}${e.location ? ' — ' + e.location : ''}</div>
      ${e.description ? `<ul class="min-bullets">${e.description.split('\n').filter(l => l.trim()).map(l => `<li>${l.replace(/^[-•]\s*/, '')}</li>`).join('')}</ul>` : ''}
    </div>`).join('');

  const projectsHTML = (projects || []).map(p => `
    <div class="min-entry">
      <div class="min-entry-row">
        <span class="min-entry-title">${p.name || ''}${p.link ? ' — <a href="' + p.link + '" class="rt-link">' + p.link + '</a>' : ''}</span>
        <span class="min-entry-date">${p.date || ''}</span>
      </div>
      ${p.techStack ? `<div class="min-entry-sub">${p.techStack}</div>` : ''}
      ${p.description ? `<ul class="min-bullets">${p.description.split('\n').filter(l => l.trim()).map(l => `<li>${l.replace(/^[-•]\s*/, '')}</li>`).join('')}</ul>` : ''}
    </div>`).join('');

  const certsHTML = (certifications || []).map(c => `
    <div class="min-entry">
      <div class="min-entry-row">
        <span class="min-entry-title">${c.name || ''}</span>
        <span class="min-entry-date">${c.date || ''}</span>
      </div>
      <div class="min-entry-sub">${c.issuer || ''}</div>
    </div>`).join('');

  const achievementsHTML = (achievements || []).map(a => `
    <div class="min-entry">
      <div class="min-entry-row">
        <span class="min-entry-title">${a.title || ''}</span>
        <span class="min-entry-date">${a.date || ''}</span>
      </div>
      ${a.description ? `<div class="min-entry-desc">${a.description}</div>` : ''}
    </div>`).join('');

  const contactParts = [
    personal.email ? `<a class="rt-link">${personal.email}</a>` : '',
    personal.phone ? personal.phone : '',
    personal.location ? personal.location : '',
    personal.linkedin ? `<a class="rt-link">${personal.linkedin}</a>` : '',
    personal.github ? `<a class="rt-link">${personal.github}</a>` : '',
    personal.website ? `<a class="rt-link">${personal.website}</a>` : '',
  ].filter(Boolean).join(' &nbsp;·&nbsp; ');

  return `
  <div class="minimal-resume">
    <div class="min-header">
      <div class="min-name">${personal.name || 'Your Name'}</div>
      ${personal.title ? `<div class="min-subtitle">${personal.title}</div>` : ''}
      <div class="min-contact">${contactParts}</div>
    </div>

    ${summary ? `<div class="min-section"><div class="min-section-title">About</div><div class="min-entry-desc">${summary}</div></div>` : ''}
    ${educationHTML ? `<div class="min-section"><div class="min-section-title">Education</div>${educationHTML}</div>` : ''}
    ${skills && skills.length ? `<div class="min-section"><div class="min-section-title">Skills</div><div class="min-entry-desc">${skillList}</div></div>` : ''}
    ${activeSections.languages && langList ? `<div class="min-section"><div class="min-section-title">Languages</div><div class="min-entry-desc">${langList}</div></div>` : ''}
    ${activeSections.experience && experienceHTML ? `<div class="min-section"><div class="min-section-title">Experience</div>${experienceHTML}</div>` : ''}
    ${activeSections.projects && projectsHTML ? `<div class="min-section"><div class="min-section-title">Projects</div>${projectsHTML}</div>` : ''}
    ${activeSections.certifications && certsHTML ? `<div class="min-section"><div class="min-section-title">Certifications</div>${certsHTML}</div>` : ''}
    ${activeSections.achievements && achievementsHTML ? `<div class="min-section"><div class="min-section-title">Achievements</div>${achievementsHTML}</div>` : ''}
    ${hobbies ? `<div class="min-section"><div class="min-section-title">Hobbies &amp; Interests</div><div class="min-entry-desc">${hobbies}</div></div>` : ''}
  </div>`;
}
