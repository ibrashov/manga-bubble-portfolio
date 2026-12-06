const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
const root = document.documentElement;
root.dataset.motion = reducedMotion ? 'reduced' : 'enhanced';

const vtStyle = document.createElement('style');
vtStyle.dataset.mangaVt = 'true';
vtStyle.textContent = '@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }';
vtStyle.disabled = reducedMotion;
document.head.appendChild(vtStyle);

function syncVisibility() {
  root.dataset.tabHidden = document.hidden ? 'true' : 'false';
}

syncVisibility();
document.addEventListener('visibilitychange', syncVisibility);

window.addEventListener('pagehide', () => {
  vtStyle.disabled = true;
});

window.addEventListener('pageshow', () => {
  syncVisibility();
  requestAnimationFrame(() => {
    vtStyle.disabled = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });
});

window.addEventListener('pageswap', (event) => {
  const transition = event.viewTransition;
  if (!transition) return;
  transition.ready?.catch(() => {});
  transition.finished?.catch(() => {});
  transition.updateCallbackDone?.catch(() => {});
  if (event.activation?.navigationType === 'traverse') {
    transition.skipTransition();
    return;
  }
  const nextUrl = event.activation?.entry?.url;
  if (nextUrl) {
    try {
      const nextPath = new URL(nextUrl).pathname;
      if (/^\/(?:en|ru|kk)\/?$/.test(nextPath)) {
        transition.skipTransition();
      }
    } catch {
      // Ignore malformed destination URLs and let native navigation proceed.
    }
  }
});

window.addEventListener('pagereveal', (event) => {
  const transition = event.viewTransition;
  if (!transition) return;
  transition.ready?.catch(() => {});
  transition.finished?.catch(() => {});
  transition.updateCallbackDone?.catch(() => {});
});

const revealTargets = [...document.querySelectorAll('[data-reveal]')];

function revealElement(element) {
  element.classList.remove('is-reveal-pending');
  element.classList.add('is-revealed');
}

function revealVisibleTargets() {
  const cutoff = (window.innerHeight || 800) * 0.96;
  for (const target of revealTargets) {
    if (!target.classList.contains('is-reveal-pending')) continue;
    const rect = target.getBoundingClientRect();
    if (rect.top <= cutoff) {
      revealElement(target);
    }
  }
}

if (reducedMotion || typeof IntersectionObserver !== 'function') {
  for (const target of revealTargets) {
    revealElement(target);
  }
} else {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting && entry.boundingClientRect.top > (window.innerHeight || 800)) continue;
      revealElement(entry.target);
      observer.unobserve(entry.target);
    }
  }, {
    rootMargin: '0px 0px -5% 0px',
    threshold: 0.06
  });

  const cutoff = (window.innerHeight || 800) * 0.94;
  for (const target of revealTargets) {
    const rect = target.getBoundingClientRect();
    if (rect.top <= cutoff) {
      revealElement(target);
    } else {
      target.classList.add('is-reveal-pending');
      observer.observe(target);
    }
  }

  window.addEventListener('scroll', revealVisibleTargets, { passive: true });
  window.addEventListener('hashchange', () => requestAnimationFrame(revealVisibleTargets));
  document.addEventListener('focusin', (event) => {
    let node = event.target instanceof Element ? event.target : null;
    while (node) {
      if (node.classList?.contains('is-reveal-pending')) revealElement(node);
      node = node.parentElement;
    }
  });
  window.addEventListener('pageshow', () => {
    syncVisibility();
    revealVisibleTargets();
  });
}

function initArchitectureDiagrams() {
  const diagrams = [...document.querySelectorAll('.case-diagram')];
  if (!diagrams.length) return;

  for (const diagram of diagrams) {
    const lanes = [...diagram.querySelectorAll('.diagram-lane')];
    const allNodes = [...diagram.querySelectorAll('.diagram-node')];
    const controls = diagram.querySelector('.diagram-controls');
    const replayButton = diagram.querySelector('.diagram-replay');
    const stageReadout = diagram.querySelector('.diagram-stage-status');
    if (!allNodes.length) continue;
    if (controls) controls.hidden = false;

    let timerId = 0;
    let activeStep = -1;
    let autoPlayed = false;

    const clearTimer = () => {
      if (timerId) {
        window.clearTimeout(timerId);
        timerId = 0;
      }
    };

    const highlightStage = (globalIndex) => {
      activeStep = globalIndex;
      for (let i = 0; i < allNodes.length; i++) {
        const node = allNodes[i];
        const active = i === globalIndex;
        const passed = i < globalIndex;
        node.classList.toggle('is-active-stage', active);
        node.classList.toggle('is-passed-stage', passed);
        node.setAttribute('aria-pressed', active ? 'true' : 'false');
      }
      if (stageReadout) {
        const stageLabel = stageReadout.dataset.stageLabel || 'Stage';
        const selectedNode = allNodes[globalIndex];
        const stepTitle = selectedNode?.querySelector('span')?.textContent?.trim() || '';
        stageReadout.textContent = selectedNode
          ? `${stageLabel} ${globalIndex + 1}/${allNodes.length}: ${stepTitle}`
          : stageReadout.dataset.hintLabel || '';
      }
    };

    const runSequence = () => {
      clearTimer();
      if (reducedMotion || document.hidden) {
        highlightStage(allNodes.length - 1);
        return;
      }
      diagram.classList.remove('is-playing');
      void diagram.offsetWidth;
      diagram.classList.add('is-playing');
      let cursor = 0;
      const stepNext = () => {
        if (document.hidden) return;
        highlightStage(cursor);
        cursor += 1;
        if (cursor < allNodes.length) {
          timerId = window.setTimeout(stepNext, 260);
        } else {
          timerId = window.setTimeout(() => {
            diagram.classList.remove('is-playing');
            timerId = 0;
          }, 320);
        }
      };
      stepNext();
    };

    for (let i = 0; i < allNodes.length; i++) {
      const node = allNodes[i];
      node.setAttribute('aria-pressed', 'false');
      node.addEventListener('click', () => {
        clearTimer();
        diagram.classList.remove('is-playing');
        highlightStage(i);
      });
    }

    if (replayButton) {
      replayButton.hidden = false;
      replayButton.addEventListener('click', () => {
        runSequence();
      });
    }

    if (reducedMotion || typeof IntersectionObserver !== 'function') {
      highlightStage(allNodes.length - 1);
    } else {
      const diagramObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || autoPlayed) continue;
          autoPlayed = true;
          diagramObserver.unobserve(diagram);
          runSequence();
        }
      }, { threshold: 0.25 });
      diagramObserver.observe(diagram);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearTimer();
    });

    for (const lane of lanes) {
      lane.dataset.stageCount = String(lane.querySelectorAll('.diagram-node').length);
    }
  }
}

initArchitectureDiagrams();

const interactiveLinks = document.querySelectorAll('.editorial-button, .project-navigation > a, .catalogue-entry a, .diagram-node');
for (const control of interactiveLinks) {
  control.addEventListener('pointerdown', () => {
    control.classList.add('is-pressed');
  });
  const clearPress = () => control.classList.remove('is-pressed');
  control.addEventListener('pointerup', clearPress);
  control.addEventListener('pointercancel', clearPress);
  control.addEventListener('pointerleave', clearPress);
}
