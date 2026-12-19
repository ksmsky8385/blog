for (const group of document.querySelectorAll('.post-nav details')) {
  const key = 'post-nav:' + group.dataset.chapter;
  function restore() {
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) group.open = saved === 'open';
    } catch {
      // Native disclosure controls still work without storage.
    }
  }
  restore();
  window.addEventListener('pageshow', restore);
  group.querySelector('summary').addEventListener('click', () => {
    // Capture only user choices, never the page's initial open state.
    const next = group.open ? 'closed' : 'open';
    try {
      localStorage.setItem(key, next);
    } catch {
      // Storage may be disabled.
    }
  });
}
