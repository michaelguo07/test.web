// Mini terminal — reveals sections on command
(function () {
  const input = document.querySelector('.terminal-input');
  const output = document.querySelector('.terminal-output');

  function revealSection(id) {
    const el = document.getElementById(id);
    if (el && el.classList.contains('revealable')) {
      el.classList.add('revealed');
    }
    const navLink = document.querySelector(`.nav-revealable[data-section="${id}"]`);
    if (navLink) navLink.classList.add('nav-revealed');
  }

  const GITHUB_URL = 'https://github.com/michaelguo07';
  const LINKEDIN_URL = 'https://linkedin.com/in/michaelguo07';
  const INSTA_URL = 'https://www.instagram.com/guobropro/';

  const commands = {
    help: () =>
      `Available commands:\nabout, skills, projects, resume, contact\n  github, linkedin, insta\n  clear — clear terminal\n  help — show this message`,
    home: () => {
      document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return '→ Home';
    },
    about: () => {
      revealSection('about');
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return '→ About';
    },
    skills: () => {
      revealSection('skills');
      document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return '→ Skills';
    },
    projects: () => {
      revealSection('projects');
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return '→ Projects';
    },
    resume: () => {
      revealSection('resume');
      document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return '→ Resume';
    },
    contact: () => {
      revealSection('contact');
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return '→ Contact';
    },
    github: () => {
      window.open(GITHUB_URL, '_blank', 'noopener');
      return '→ Opening GitHub';
    },
    linkedin: () => {
      window.open(LINKEDIN_URL, '_blank', 'noopener');
      return '→ Opening LinkedIn';
    },
    insta: () => {
      window.open(INSTA_URL, '_blank', 'noopener');
      return '→ Opening Instagram';
    },
    clear: () => {
      output.innerHTML = '';
      return null;
    },
  };

  function appendOutput(text, isError = false) {
    const p = document.createElement('p');
    p.style.color = isError ? '#e57373' : 'var(--muted)';
    p.style.whiteSpace = 'pre-wrap';
    p.style.wordBreak = 'break-word';
    p.textContent = text;
    output.appendChild(p);
    output.scrollTop = output.scrollHeight;
  }

  function runCommand(cmd) {
    cmd = cmd.trim().toLowerCase();
    if (!cmd) return;

    const handler = commands[cmd];
    if (handler) {
      const result = handler();
      if (result) appendOutput(result);
    } else {
      appendOutput(`Command not found: ${cmd}\n  Type 'help' for available commands.`, true);
    }
  }

  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmd = input.value;
      appendOutput(`$ ${cmd}`, false);
      runCommand(cmd);
      input.value = '';
    }
  });

  window.revealAndScroll = function (id) {
    if (id && id !== 'hero') revealSection(id);
  };

  input?.focus();
})();
