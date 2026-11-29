/* Shared data store (localStorage). Used by every module. */
const LF = {
  KEY: 'campus-lost-found-v1',
  categories: ['Electronics', 'Books & Notes', 'ID & Cards', 'Keys', 'Bags', 'Clothing', 'Accessories', 'Other'],
  items: [],
  _subs: [],

  load() {
    let raw = null;
    try { raw = localStorage.getItem(this.KEY); } catch (e) { /* storage blocked */ }
    try { this.items = raw ? JSON.parse(raw) : seed(); } catch (e) { this.items = seed(); }
    if (!raw) this.save();
  },
  save() {
    try { localStorage.setItem(this.KEY, JSON.stringify(this.items)); } catch (e) { /* ignore */ }
    this._subs.forEach((fn) => fn());
  },
  subscribe(fn) { this._subs.push(fn); },
  add(data) {
    this.items.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), status: 'active', ...data });
    this.save();
  },
  markReturned(id) {
    const it = this.items.find((i) => i.id === id);
    if (it) { it.status = 'returned'; this.save(); }
  }
};

function seed() {
  const day = (n) => new Date(Date.now() - n * 864e5 - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const mk = (id, type, item, category, description, location, n, contact, status = 'active') =>
    ({ id, type, item, category, description, location, date: day(n), contact, status });
  return [
    mk('s1', 'lost', 'Black Dell laptop bag', 'Bags', 'Black backpack with a red zip and a Dell sticker. Charger inside.', 'Central Library, 2nd floor', 1, 'aman.k@campus.edu'),
    mk('s2', 'found', 'Student ID card', 'ID & Cards', 'ID card of a B.Tech 2nd year student. Handed to the security desk.', 'Main gate', 2, '9876501234'),
    mk('s3', 'lost', 'Casio scientific calculator', 'Electronics', 'Grey fx-991EX with initials "RS" on the back.', 'Block C, Room 204', 3, 'riya.s@campus.edu'),
    mk('s4', 'found', 'Hostel room keys', 'Keys', 'Three keys on a blue keychain with a small bell.', 'Cafeteria', 4, '9811122233'),
    mk('s5', 'lost', 'Blue steel water bottle', 'Accessories', 'Milton 750 ml bottle with a dent near the base.', 'Sports ground', 6, 'dev.p@campus.edu'),
    mk('s6', 'found', 'Grey hoodie', 'Clothing', 'Size M, no brand label, left on a bench.', 'Bus stop near Gate 2', 5, '9900112233', 'returned')
  ];
}
