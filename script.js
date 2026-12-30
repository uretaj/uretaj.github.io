'use strict';

const filters = document.querySelector('.topic-filters');
const projectList = document.querySelector('#project-list');

if (filters && projectList) {
  const buttons = [...filters.querySelectorAll('button[data-filter]')];
  const projects = [...projectList.querySelectorAll('.project[data-topic]')];

  function showTopic(topic) {
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === topic));
    });
    projects.forEach(project => {
      project.hidden = topic !== 'all' && !project.dataset.topic.split(/\s+/).includes(topic);
    });
    projectList.classList.toggle('is-filtered', topic !== 'all');
  }

  buttons.forEach(button => {
    button.addEventListener('click', () => showTopic(button.dataset.filter));
  });

  filters.hidden = false;
  showTopic('all');
}

// On a user GitHub Pages website, the hostname is the GitHub username.
const githubProfile = document.querySelector('#github-profile');
const match = location.hostname.match(/^([a-z0-9](?:[a-z0-9-]*[a-z0-9])?)\.github\.io$/i);
if (githubProfile) {
  if (githubProfile.hasAttribute('href')) {
    githubProfile.hidden = false;
  } else if (match) {
    githubProfile.href = 'https://github.com/' + match[1];
    githubProfile.hidden = false;
  }
}
