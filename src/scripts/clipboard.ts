const timers = new WeakMap<HTMLElement, number>();

function resolveCopyText(button: HTMLElement): string | null {
  const direct = button.dataset.copy;
  if (direct !== undefined) return direct;

  const target = button.dataset.copyTarget;
  if (target === 'url') return window.location.href;
  if (target === 'code') {
    const pre = button.closest('[data-code-block]')?.querySelector('pre');
    return pre?.textContent ?? null;
  }

  return null;
}

function setCopiedState(button: HTMLElement, copied: boolean) {
  const idle = button.querySelector<HTMLElement>('[data-copy-idle]');
  const done = button.querySelector<HTMLElement>('[data-copy-done]');
  if (!idle || !done) return;

  if (copied) {
    idle.classList.add('hidden');
    done.classList.remove('hidden');
    done.classList.add('inline-flex');
  } else {
    done.classList.add('hidden');
    done.classList.remove('inline-flex');
    idle.classList.remove('hidden');
  }
}

function showQuipBubble(trigger: HTMLElement) {
  const bubble = trigger.querySelector<HTMLElement>('[data-quip-bubble]');
  if (!bubble) return;

  const existing = timers.get(trigger);
  if (existing) window.clearTimeout(existing);

  bubble.classList.remove('opacity-0', 'translate-y-1', 'pointer-events-none');
  bubble.classList.add('opacity-100', 'translate-y-0');

  const timer = window.setTimeout(() => {
    bubble.classList.remove('opacity-100', 'translate-y-0');
    bubble.classList.add('opacity-0', 'translate-y-1', 'pointer-events-none');
    timers.delete(trigger);
  }, 1600);
  timers.set(trigger, timer);
}

document.addEventListener('click', async (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const quipButton = target.closest<HTMLElement>('[data-quip]');
  if (quipButton) {
    showQuipBubble(quipButton);
    return;
  }

  const button = target.closest<HTMLElement>('[data-copy], [data-copy-target]');
  if (!button) return;

  const text = resolveCopyText(button);
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    const existing = timers.get(button);
    if (existing) window.clearTimeout(existing);

    setCopiedState(button, true);
    const duration = Number(button.dataset.copyMs) || 1800;
    const timer = window.setTimeout(() => {
      setCopiedState(button, false);
      timers.delete(button);
    }, duration);
    timers.set(button, timer);
  } catch {
    const fallback = button.dataset.copyFallbackHref;
    if (fallback) {
      window.location.href = fallback;
    }
  }
});
