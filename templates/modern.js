function renderModern(data) {
    const { personal, summary, education, skills, experience, projects, certifications, languages, achievements, hobbies, activeSections } = data;

    const skillTags = (skills || []).map(s => `<span class="rt-skill-tag">${s}</span>`).join('');
    const langTags = (languages || []).map(l => `<span class="rt-skill-tag rt-lang-tag">${l}</span>`).join('');

    const educationHTML = (education || []).map(e => `
    <div class="rt-entry">
      <div class="rt-entry-header">
        <span class="rt-entry-title">${e.level || e.degree || ''}</span>
        <span class="rt-entry-date">${e.year || ''}</span>
      </div>
      <div class="rt-entry-sub">${e.institution || ''}${e.board ? ' · ' + e.board : ''}${e.cgpa || e.gpa ? ' · ' + (e.cgpa || e.gpa) : ''}</div>
      ${e.details ? `<div class="rt-entry-desc">${e.details}</div>` : ''}
    </div>`).join('');

    const experienceHTML = (experience || []).map(e => `
    <div class="rt-entry">
      <div class="rt-entry-header">
        <span class="rt-entry-title">${e.role || ''}</span>
        <span class="rt-entry-date">${e.duration || ''}</span>
      </div>
      <div class="rt-entry-sub">${e.company || ''}${e.location ? ' &bull; ' + e.location : ''}</div>
      ${e.description ? `<ul class="rt-bullets">${e.description.split('\n').filter(l => l.trim()).map(l => `<li>${l.replace(/^[-•]\s*/, '')}</li>`).join('')}</ul>` : ''}
    </div>`).join('');

    const projectsHTML = (projects || []).map(p => `
    <div class="rt-entry">
      <div class="rt-entry-header">
        <span class="rt-entry-title">${p.name || ''}${p.link ? ` <a href="${p.link}" class="rt-link">${p.link}</a>` : ''}</span>
        <span class="rt-entry-date">${p.date || ''}</span>
      </div>
      ${p.techStack ? `<div class="rt-entry-sub">${p.techStack}</div>` : ''}
      ${p.description ? `<ul class="rt-bullets">${p.description.split('\n').filter(l => l.trim()).map(l => `<li>${l.replace(/^[-•]\s*/, '')}</li>`).join('')}</ul>` : ''}
    </div>`).join('');

    const certsHTML = (certifications || []).map(c => `
    <div class="rt-entry">
      <div class="rt-entry-header">
        <span class="rt-entry-title">${c.name || ''}</span>
        <span class="rt-entry-date">${c.date || ''}</span>
      </div>
      <div class="rt-entry-sub">${c.issuer || ''}</div>
    </div>`).join('');

    const achievementsHTML = (achievements || []).map(a => `
    <div class="rt-entry">
      <div class="rt-entry-header">
        <span class="rt-entry-title">${a.title || ''}</span>
        <span class="rt-entry-date">${a.date || ''}</span>
      </div>
      ${a.description ? `<div class="rt-entry-desc">${a.description}</div>` : ''}
    </div>`).join('');

    const contactLine = [
        personal.email ? `<span>✉ ${personal.email}</span>` : '',
        personal.phone ? `<span>📞 ${personal.phone}</span>` : '',
        personal.location ? `<span>📍 ${personal.location}</span>` : '',
        personal.linkedin ? `<span>🔗 ${personal.linkedin}</span>` : '',
        personal.github ? `<span>💻 ${personal.github}</span>` : '',
        personal.website ? `<span>🌐 ${personal.website}</span>` : '',
    ].filter(Boolean).join('');

    return `
  <div class="modern-resume">
    <div class="modern-header">
      <div class="modern-header-name">${personal.name || 'Your Name'}</div>
      <div class="modern-header-title">${personal.title || ''}</div>
      <div class="modern-contact-bar">${contactLine}</div>
    </div>
    <div class="modern-body">

      <!-- LEFT: Skills, Languages -->
      <div class="modern-left">
        ${skills && skills.length ? `
        <div class="rt-section">
          <div class="rt-section-title modern-section-title">Skills</div>
          <div class="rt-skill-wrap">${skillTags}</div>
        </div>` : ''}

        ${activeSections.languages && langTags ? `
        <div class="rt-section">
          <div class="rt-section-title modern-section-title">Languages</div>
          <div class="rt-skill-wrap">${langTags}</div>
        </div>` : ''}

        ${hobbies ? `
        <div class="rt-section">
          <div class="rt-section-title modern-section-title">Hobbies</div>
          <div class="rt-entry-desc" style="font-size:0.75rem">${hobbies}</div>
        </div>` : ''}
      </div>

      <!-- RIGHT: Summary, Education, Experience, Projects, Certs, Achievements -->
      <div class="modern-right">
        ${summary ? `
        <div class="rt-section">
          <div class="rt-section-title modern-section-title">Profile</div>
          <div class="rt-entry-desc">${summary}</div>
        </div>` : ''}

        ${educationHTML ? `
        <div class="rt-section">
          <div class="rt-section-title modern-section-title">Education</div>
          ${educationHTML}
        </div>` : ''}

        ${activeSections.experience && experienceHTML ? `
        <div class="rt-section">
          <div class="rt-section-title modern-section-title">Experience</div>
          ${experienceHTML}
        </div>` : ''}

        ${activeSections.projects && projectsHTML ? `
        <div class="rt-section">
          <div class="rt-section-title modern-section-title">Projects</div>
          ${projectsHTML}
        </div>` : ''}

        ${activeSections.certifications && certsHTML ? `
        <div class="rt-section">
          <div class="rt-section-title modern-section-title">Certifications</div>
          ${certsHTML}
        </div>` : ''}

        ${activeSections.achievements && achievementsHTML ? `
        <div class="rt-section">
          <div class="rt-section-title modern-section-title">Achievements</div>
          ${achievementsHTML}
        </div>` : ''}
      </div>
    </div>
  </div>`;
}
