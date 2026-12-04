const layout = document.querySelector('[data-bubble-layout]');
const panel = layout.querySelector('.bubble-preview');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const templates = new Map(
  [...layout.querySelectorAll('template[data-preview]')].map((template) => [template.dataset.preview, template])
);
let active;
let revision = 0;

function finishClose(trigger) {
  panel.hidden = true;
  panel.inert = false;
  panel.replaceChildren();
  panel.removeAttribute('aria-labelledby');
  delete layout.dataset.expanded;
  delete panel.dataset.phase;
  if (document.activeElement === trigger) {
    trigger.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
}

function close() {
  if (!active) return;
  const token = ++revision;
  const trigger = active;
  active = undefined;
  trigger.setAttribute('aria-expanded', 'false');
  trigger.focus({ preventScroll: true });
  panel.inert = true;
  panel.dataset.phase = 'closing';
  const transitions = panel.getAnimations().map((animation) => animation.finished);
  if (reducedMotion.matches || !transitions.length) {
    finishClose(trigger);
  } else {
    Promise.allSettled(transitions).then(() => {
      if (revision === token) finishClose(trigger);
    });
  }
}

function open(button) {
  if (active === button) {
    close();
    return;
  }

  const token = ++revision;
  const sectionId = button.dataset.bubble;
  if (panel.hidden) {
    for (const trigger of layout.querySelectorAll('button[data-bubble]')) {
      trigger.dataset.diameter = trigger.getBoundingClientRect().width;
    }
  }
  active?.setAttribute('aria-expanded', 'false');
  active = button;
  active.setAttribute('aria-expanded', 'true');

  layout.dataset.expanded = sectionId;
  panel.style.setProperty('--target-diameter', Math.round(2 * Number(button.dataset.diameter)) + 'px');
  panel.replaceChildren(templates.get(sectionId).content.cloneNode(true));
  panel.setAttribute('aria-labelledby', 'preview-title');
  panel.inert = false;
  panel.dataset.phase = reducedMotion.matches ? 'open' : 'entering';
  panel.hidden = false;
  const heading = panel.querySelector('h2');
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  // Commit the starting styles before triggering the transition.
  panel.getBoundingClientRect();
  requestAnimationFrame(() => {
    if (revision === token) panel.dataset.phase = 'open';
  });
}

for (const link of layout.querySelectorAll('a[data-bubble]')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = link.className;
  button.dataset.bubble = link.dataset.bubble;
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-controls', panel.id);
  button.append(...link.childNodes);
  button.addEventListener('click', () => open(button));
  link.replaceWith(button);
}

panel.addEventListener('click', (event) => {
  if (event.target.closest('.preview-close')) close();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !event.defaultPrevented && active) {
    event.preventDefault();
    close();
  }
});
window.addEventListener('pageshow', (event) => {
  if (event.persisted && active) close();
});
