{
  const nav = document.getElementById('nav'), menu = document.querySelector('.menu');
  const set = (li, on) => { li.classList.toggle('open', on); li.querySelector('button').setAttribute('aria-expanded', on); };
  const shut = () => nav.querySelectorAll('li.open').forEach(li => set(li, false));
  const toggle = on => { nav.classList.toggle('open', on); menu.setAttribute('aria-expanded', on); menu.textContent = on ? 'Close' : 'Menu'; };
  menu.addEventListener('click', () => toggle(!nav.classList.contains('open')));
  nav.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) { const li = b.parentElement, on = !li.classList.contains('open'); shut(); set(li, on); }
    else if (e.target.closest('a')) { shut(); toggle(false); }
  });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) shut(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { shut(); toggle(false); } });

  // Enquiry form: opens WhatsApp with the details filled in. Nothing is stored or sent elsewhere.
  const f = document.getElementById('enquiry');
  if (f) {
    const lists = JSON.parse(f.dataset.options), el = f.elements;
    const fill = () => {
      const wash = el.type.value === 'wash';
      el.product.replaceChildren(...lists[el.type.value].map(t => new Option(t, t)));
      document.getElementById('l-item').textContent = wash ? 'Wash package' : 'What do you need?';
      document.getElementById('l-vehicle').textContent = wash ? 'Vehicle model' : 'Vehicle or size, if known';
      document.getElementById('area-row').hidden = wash;
    };
    const q = new URLSearchParams(location.search);
    if (q.get('type') in lists) el.type.value = q.get('type');
    fill();
    if (lists[el.type.value].includes(q.get('item'))) el.product.value = q.get('item');
    f.querySelector('fieldset').addEventListener('change', fill);
    const d = new Date(), two = n => String(n).padStart(2, '0');
    el.date.min = `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
    f.addEventListener('submit', e => {
      e.preventDefault();
      const wash = el.type.value === 'wash', v = n => el[n].value.trim();
      const day = v('date') && new Date(v('date') + 'T12:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
      const rows = [
        ['Name', v('name')], ['Phone', v('phone')], [wash ? 'Package' : 'Product', v('product')], [wash ? 'Vehicle' : 'Vehicle / size', v('vehicle')],
        ['Delivery area', wash ? '' : v('area')], ['Preferred day', day], ['Note', v('note')],
      ].filter(r => r[1]).map(r => r.join(': '));
      const msg = [wash ? 'Hello IS Enterprises, I want to book a wash.' : 'Hello IS Enterprises, I have a product enquiry.', ...rows].join('\n');
      const url = `https://wa.me/${f.dataset.wa}?text=${encodeURIComponent(msg)}`;
      if (!window.open(url, '_blank')) location.href = url;
    });
  }
}
