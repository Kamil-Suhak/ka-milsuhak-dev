window.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (
    document.activeElement instanceof HTMLInputElement ||
    document.activeElement instanceof HTMLTextAreaElement ||
    document.activeElement instanceof HTMLSelectElement
  ) {
    return;
  }

  const backLink = document.querySelector<HTMLAnchorElement>('[data-esc-back]');
  if (backLink?.href) {
    window.location.assign(backLink.href);
  }
});
