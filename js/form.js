/* Student 1: report form with validation */
LF.form = (() => {
  const form = document.querySelector('#report-form');
  const f = form.elements;
  const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);

  // Each rule returns true, or an error message.
  const rules = {
    item: (v) => v.length >= 3 || 'Enter at least 3 characters, for example "Blue water bottle".',
    category: (v) => !!v || 'Choose a category.',
    description: (v) => v.length >= 10 || 'Add at least 10 characters: colour, brand, marks.',
    location: (v) => v.length >= 3 || 'Say where it was lost or found.',
    date: (v) => !v ? 'Pick the date.' : (v <= today() || 'The date cannot be in the future.'),
    contact: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^\d{10}$/.test(v.replace(/[\s-]/g, '')) || 'Enter a valid email or a 10-digit phone number.'
  };

  function check(name) {
    const res = rules[name](f[name].value.trim());
    const ok = res === true;
    document.querySelector('#err-' + name).textContent = ok ? '' : res;
    f[name].setAttribute('aria-invalid', String(!ok));
    return ok;
  }
  function clearErrors() {
    Object.keys(rules).forEach((n) => { document.querySelector('#err-' + n).textContent = ''; f[n].removeAttribute('aria-invalid'); });
  }

  function init() {
    f.date.max = today();
    form.addEventListener('focusout', (e) => { if (rules[e.target.name]) check(e.target.name); });
    form.addEventListener('input', (e) => {
      if (rules[e.target.name] && e.target.getAttribute('aria-invalid') === 'true') check(e.target.name);
    });
    form.addEventListener('reset', () => setTimeout(clearErrors));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const bad = Object.keys(rules).filter((n) => !check(n));
      if (bad.length) { f[bad[0]].focus(); return; }
      const type = f.type.value;
      const ok = await LF.ui.confirm({
        title: 'Post this report?',
        message: `"${f.item.value.trim()}" will be listed as ${type} and visible to everyone on campus.`,
        okLabel: 'Post report'
      });
      if (!ok) return;
      LF.add({
        type, item: f.item.value.trim(), category: f.category.value, description: f.description.value.trim(),
        location: f.location.value.trim(), date: f.date.value, contact: f.contact.value.trim()
      });
      form.reset();
      LF.ui.setView('browse');
      LF.ui.toast('Report posted. Thank you!');
    });
  }
  return { init };
})();
