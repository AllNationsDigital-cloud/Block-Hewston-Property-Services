(function () {
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? 'Close' : 'Menu';
      document.documentElement.classList.toggle('nav-open', open);
    };
    btn.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    window.matchMedia('(min-width:900px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
  }
  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();

  var form = document.getElementById('estimate-form');
  if (!form) return;
  var msg = form.querySelector('.form-msg');
  var thanks = 'Thanks. Nico will call you within one business day. Need it sooner? Call ' + form.dataset.phone + '.';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.dataset.formspree !== '1') {
      // mailto mode: build the message ourselves so it opens cleanly in the mail app
      var to = (form.getAttribute('action') || '').replace('mailto:', '');
      var lines = [], d = new FormData(form);
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || el.name === '_gotcha') return;
        var label = el.closest('label'), name = label ? label.firstChild.textContent.trim() : el.name;
        lines.push(name + ': ' + (d.get(el.name) || ''));
      });
      window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Walkthrough request: ' + d.get('address')) + '&body=' + encodeURIComponent(lines.join('\n'));
      msg.className = 'form-msg ok';
      msg.textContent = 'Press send in your email app to finish. ' + thanks;
      return;
    }
    var b = form.querySelector('button'); b.disabled = true; msg.textContent = 'Sending…';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error();
        form.reset(); msg.className = 'form-msg ok'; msg.textContent = thanks;
      })
      .catch(function () { msg.className = 'form-msg err'; msg.textContent = 'Something went wrong. Please call ' + form.dataset.phone + ' or try again.'; })
      .then(function () { b.disabled = false; });
  });
})();
