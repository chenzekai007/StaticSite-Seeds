// Copy to clipboard helper with feedback
function copyText(selector) {
  const el = document.querySelector(selector);
  if (!el) return;
  const text = el.innerText || el.value || '';
  navigator.clipboard.writeText(text).then(() => {
    el.setAttribute('data-copied', 'true');
    setTimeout(() => el.removeAttribute('data-copied'), 1200);
  });
}

