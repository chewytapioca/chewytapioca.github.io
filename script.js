const buttons = document.querySelectorAll('[data-filter]');
const entries = document.querySelectorAll('[data-type]');
document.querySelector('.filters').hidden = false;

for (const button of buttons) {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    for (const option of buttons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    for (const entry of entries) {
      entry.hidden = filter !== 'all' && filter !== entry.dataset.type;
    }
  });
}

const motion = document.querySelector('#motion');
const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
function syncMotion() {
  motion.hidden = preference.matches;
  motion.textContent = document.documentElement.classList.contains('paused')
    ? 'Resume motion' : 'Pause motion';
}
motion.addEventListener('click', () => {
  document.documentElement.classList.toggle('paused');
  syncMotion();
});
preference.addEventListener('change', syncMotion);
syncMotion();