/* Student 2: item card component. create(item, props) -> DOM node; render(container, list, props) */
LF.cards = (() => {
  const fmt = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  // props: { onReturn(item) } - callback passed down from the parent
  function create(item, props = {}) {
    const card = el('article', `card ${item.type}${item.status === 'returned' ? ' returned' : ''}`);
    const head = el('div', 'card-head');
    head.append(el('span', 'badge', item.type === 'lost' ? 'Lost' : 'Found'), el('span', 'cat', item.category));
    card.append(head, el('h3', '', item.item), el('p', 'desc', item.description));

    const meta = el('ul', 'meta');
    [['Where', item.location], ['When', fmt(item.date)], ['Contact', item.contact]].forEach(([k, v]) => {
      const li = el('li');
      li.append(el('b', '', k + ': '), document.createTextNode(v));
      meta.append(li);
    });
    card.append(meta);

    if (item.status === 'returned') {
      card.append(el('p', 'returned-tag', 'Returned to owner'));
    } else if (props.onReturn) {
      const b = el('button', 'btn small', 'Mark as returned');
      b.type = 'button';
      b.addEventListener('click', () => props.onReturn(item));
      card.append(b);
    }
    return card;
  }

  function render(container, items, props) {
    container.replaceChildren(...items.map((i) => create(i, props)));
  }
  return { create, render };
})();
