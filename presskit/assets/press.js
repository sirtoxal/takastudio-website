document.addEventListener('click', async e => {
  const b = e.target.closest('.copy'); if (!b) return;
  const box = b.parentElement.querySelector('.txt'), text = [...box.querySelectorAll('p')].map(p => p.textContent).join('\n\n'), old = b.dataset.label || (b.dataset.label = b.textContent);
  try { await navigator.clipboard.writeText(text); b.textContent = b.dataset.done; setTimeout(() => b.textContent = old, 2200); }
  catch { const r = document.createRange(); r.selectNodeContents(box); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
});
