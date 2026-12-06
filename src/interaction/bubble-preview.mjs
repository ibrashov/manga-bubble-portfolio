import { mountBubblePhysics } from './bubble-physics.mjs?v=1.0.2';

const layout = document.querySelector('[data-bubble-layout]');
const panel = layout.querySelector('.bubble-preview');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const templates = new Map(
  [...layout.querySelectorAll('template[data-preview]')].map((template) => [template.dataset.preview, template])
);

let active;
let revision = 0;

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

const triggers = [...layout.querySelectorAll('button[data-bubble]')];
const buttonById = new Map(triggers.map((btn) => [btn.dataset.bubble, btn]));

const physicsController = mountBubblePhysics(layout, triggers, {
  onContentReveal(token) {
    if (token === revision) panel.dataset.phase = 'revealing';
  },
  onTransitionComplete({ type, id, token, viaKeyboard }) {
    if (token !== revision) return;
    if (type === 'open') {
      const li = buttonById.get(id)?.parentElement;
      if (li) li.dataset.bubbleState = 'expanded';
      panel.dataset.phase = 'open';
    } else if (type === 'close') {
      const trigger = buttonById.get(id);
      if (trigger) finishClose(trigger, { restoreFocus: true, viaKeyboard });
    }
  }
});

// Expose read-only inspection & diagnostic hooks for verification and troubleshooting.
layout.__bubblePhysics = physicsController;
window.__bubbleDiagnostics = () => physicsController.getDiagnostics();
if (new URLSearchParams(location.search).get('debug') === 'physics') {
  console.info('[bubble-physics diagnostics]', physicsController.getDiagnostics());
}

function finishClose(trigger, { restoreFocus = false, viaKeyboard = false } = {}) {
  const li = trigger.parentElement;
  delete li.dataset.bubbleState;
  trigger.hidden = false;
  trigger.style.removeProperty('opacity');
  // Only hide/reset the shared preview panel if it still belongs to this closing bubble.
  if (panel.parentElement === li) {
    panel.hidden = true;
    panel.inert = false;
    panel.replaceChildren();
    panel.removeAttribute('aria-labelledby');
    delete layout.dataset.expanded;
    delete panel.dataset.phase;
    layout.append(panel);
  }
  if (restoreFocus || panel.contains(document.activeElement)) {
    trigger.dataset.focusRestore = viaKeyboard ? 'keyboard' : 'pointer';
    trigger.focus({ preventScroll: true });
    delete trigger.dataset.focusRestore;
    trigger.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
}

function restorePreviousTrigger(prevButton) {
  if (!prevButton) return;
  prevButton.setAttribute('aria-expanded', 'false');
  prevButton.hidden = false;
  prevButton.style.removeProperty('opacity');
  delete prevButton.parentElement.dataset.bubbleState;
}

function close({ viaKeyboard = false } = {}) {
  if (!active) return;
  const token = ++revision;
  const trigger = active;
  const sectionId = trigger.dataset.bubble;
  const li = trigger.parentElement;
  const hadFocusInside = panel.contains(document.activeElement);
  active = undefined;

  trigger.setAttribute('aria-expanded', 'false');
  // Keep trigger hidden during spatial collapse so <li> never renders two stacked circles.
  panel.inert = true;
  panel.dataset.phase = 'closing';
  li.dataset.bubbleState = 'collapsing';

  const result = physicsController.collapseBubble(sectionId, token, { viaKeyboard });

  if (reducedMotion.matches || result.immediate) {
    finishClose(trigger, { restoreFocus: hadFocusInside || viaKeyboard, viaKeyboard });
    return;
  }

  if (!result.spatial) {
    const transitions = panel.getAnimations().map((animation) => animation.finished);
    if (!transitions.length) {
      finishClose(trigger, { restoreFocus: hadFocusInside || viaKeyboard, viaKeyboard });
    } else {
      Promise.allSettled(transitions).then(() => {
        if (revision === token) finishClose(trigger, { restoreFocus: hadFocusInside || viaKeyboard, viaKeyboard });
      });
    }
  }
}

function open(button) {
  if (active === button) {
    close();
    return;
  }

  const token = ++revision;
  const sectionId = button.dataset.bubble;
  const li = button.parentElement;

  // Clean up any previously expanded or mid-closing bubble immediately on the DOM side
  // while physics smoothly collapses its body radius in collapsingMap.
  for (const other of triggers) {
    if (other !== button) {
      restorePreviousTrigger(other);
    }
  }

  active = button;
  active.setAttribute('aria-expanded', 'true');
  layout.dataset.expanded = sectionId;

  // Move the shared preview section inside the selected bubble's <li> so that
  // the bubble itself transforms in place with zero visual duplication.
  li.append(panel);
  panel.replaceChildren(templates.get(sectionId).content.cloneNode(true));
  panel.setAttribute('aria-labelledby', 'preview-title');
  panel.inert = false;
  panel.hidden = false;

  const result = physicsController.expandBubble(sectionId, token);

  if (reducedMotion.matches || (result.spatial && result.immediate)) {
    button.hidden = true;
    li.dataset.bubbleState = 'expanded';
    panel.dataset.phase = 'open';
  } else if (result.spatial) {
    button.hidden = true;
    li.dataset.bubbleState = 'expanding';
    panel.dataset.phase = 'entering';
  } else {
    // Mobile in-flow expansion inside its <li> slot
    button.hidden = true;
    li.dataset.bubbleState = 'expanding';
    panel.dataset.phase = 'entering';
    panel.getBoundingClientRect();
    requestAnimationFrame(() => {
      if (revision !== token) return;
      li.dataset.bubbleState = 'expanded';
      panel.dataset.phase = 'open';
    });
  }

  const heading = panel.querySelector('h2');
  heading.focus({ preventScroll: true });
  if (!result.spatial) {
    heading.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  } else {
    requestAnimationFrame(() => {
      const r = panel.getBoundingClientRect();
      if (r.width && (r.top < 56 || r.bottom > window.innerHeight)) {
        panel.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    });
  }
}

let outsidePress = null;

document.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary) {
    // Multi-touch / pinch gesture must never dismiss an expanded bubble.
    outsidePress = null;
    return;
  }
  if (!active || (event.pointerType === 'mouse' && event.button !== 0)) {
    outsidePress = null;
    return;
  }
  const insideInteractive = Boolean(
    event.target.closest('.bubble-preview, button[data-bubble], [data-motion-control], .site-header, .site-footer, a, button')
  );
  outsidePress = {
    x: event.clientX,
    y: event.clientY,
    scrollX: window.scrollX,
    scrollY: window.scrollY,
    startedOutside: !insideInteractive
  };
}, true);

document.addEventListener('click', (event) => {
  if (!active || event.defaultPrevented) {
    outsidePress = null;
    return;
  }
  if (event.target.closest('.bubble-preview, button[data-bubble], [data-motion-control], .site-header, .site-footer, a, button')) {
    outsidePress = null;
    return;
  }
  const selection = window.getSelection?.();
  if (selection && selection.toString().length > 0) {
    outsidePress = null;
    return;
  }
  const movedTooFar = outsidePress
    ? Math.hypot(event.clientX - outsidePress.x, event.clientY - outsidePress.y) >= 7
      || Math.hypot(window.scrollX - outsidePress.scrollX, window.scrollY - outsidePress.scrollY) >= 4
    : false;
  const validOutside = !outsidePress || (outsidePress.startedOutside && !movedTooFar);
  outsidePress = null;
  if (validOutside && event.detail > 0) {
    close({ viaKeyboard: false });
  }
});

panel.addEventListener('click', (event) => {
  if (event.target.closest('.preview-close')) close({ viaKeyboard: event.detail === 0 });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !event.defaultPrevented && active) {
    event.preventDefault();
    close({ viaKeyboard: true });
  }
});
window.addEventListener('pageshow', (event) => {
  if (event.persisted && active) close();
});
