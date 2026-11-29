/* Entry point: wires the modules together */
(function () {
  LF.load();
  LF.categories.forEach((c) => {
    document.querySelector('#cat').add(new Option(c, c));
    document.querySelector('#category').add(new Option(c, c));
  });
  LF.ui.initNav();
  LF.form.init();
  LF.filter.init();
  const refresh = () => { LF.filter.render(); LF.ui.renderSummary(); };
  LF.subscribe(refresh);
  refresh();
})();
