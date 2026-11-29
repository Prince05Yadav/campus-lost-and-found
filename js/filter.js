/* Student 3: search, category/type filters, mark as returned */
LF.filter = (() => {
  const $ = (s) => document.querySelector(s);
  const state = { q: '', category: 'all', type: 'all', showReturned: false };

  function visible() {
    const q = state.q.trim().toLowerCase();
    return LF.items
      .filter((i) =>
        (state.showReturned || i.status !== 'returned') &&
        (state.type === 'all' || i.type === state.type) &&
        (state.category === 'all' || i.category === state.category) &&
        (!q || [i.item, i.description, i.location, i.category].join(' ').toLowerCase().includes(q)))
      .sort((a, b) => (a.status === 'returned') - (b.status === 'returned') || b.date.localeCompare(a.date));
  }

  async function handleReturn(item) {
    const ok = await LF.ui.confirm({
      title: 'Mark as returned?',
      message: `Confirm that "${item.item}" has gone back to its owner. This closes the report.`,
      okLabel: 'Yes, returned'
    });
    if (!ok) return;
    LF.markReturned(item.id);
    LF.ui.toast('Marked as returned.');
  }

  function render() {
    const list = visible();
    LF.cards.render($('#cards'), list, { onReturn: handleReturn });
    $('#empty').hidden = list.length > 0;
    $('#count').textContent = list.length ? `Showing ${list.length} item${list.length > 1 ? 's' : ''}` : '';
  }

  function init() {
    $('#q').addEventListener('input', (e) => { state.q = e.target.value; render(); });
    $('#cat').addEventListener('change', (e) => { state.category = e.target.value; render(); });
    $('#showReturned').addEventListener('change', (e) => { state.showReturned = e.target.checked; render(); });
    document.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => {
      state.type = b.dataset.type;
      document.querySelectorAll('.seg button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      render();
    }));
    $('.toolbar').addEventListener('submit', (e) => e.preventDefault());
  }
  return { init, render };
})();
