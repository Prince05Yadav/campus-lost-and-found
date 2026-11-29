/* Student 4: navigation, confirmation popup, toast, summary */
LF.ui = (() => {
  const $ = (s) => document.querySelector(s);
  const views = { browse: $('#view-browse'), report: $('#view-report') };
  let timer;

  function setView(name) {
    if (!views[name]) name = 'browse';
    Object.entries(views).forEach(([k, el]) => { el.hidden = k !== name; });
    document.querySelectorAll('.navbtn').forEach((b) => b.toggleAttribute('aria-current', b.dataset.view === name));
    if (location.hash !== '#' + name) history.replaceState(null, '', '#' + name);
    window.scrollTo(0, 0);
  }

  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  // Returns a Promise<boolean>: true if the user confirms.
  function confirm({ title, message, okLabel = 'Confirm' }) {
    const dlg = $('#confirm');
    $('#c-title').textContent = title;
    $('#c-msg').textContent = message;
    $('#c-ok').textContent = okLabel;
    dlg.returnValue = '';
    dlg.showModal();
    return new Promise((resolve) =>
      dlg.addEventListener('close', () => resolve(dlg.returnValue === 'ok'), { once: true }));
  }

  function renderSummary() {
    const open = (t) => LF.items.filter((i) => i.type === t && i.status === 'active').length;
    const returned = LF.items.filter((i) => i.status === 'returned').length;
    $('#summary').innerHTML = [['Still lost', open('lost')], ['Waiting to be claimed', open('found')], ['Returned to owners', returned]]
      .map(([label, n]) => `<div><dt>${label}</dt><dd>${n}</dd></div>`).join('');
  }

  function initNav() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-view]');
      if (btn) setView(btn.dataset.view);
    });
    window.addEventListener('hashchange', () => setView(location.hash.slice(1)));
    setView(location.hash.slice(1));
  }

  return { setView, toast, confirm, renderSummary, initNav };
})();
