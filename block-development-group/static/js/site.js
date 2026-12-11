(function () {
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });
  }
  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();

  var form = document.getElementById('estimate-form');
  if (!form) return;
  var msg = form.querySelector('.form-msg');

  // Preselect the interest from ?interest=plan|one-time
  var want = new URLSearchParams(location.search).get('interest');
  var map = { plan: 'Maintenance plan', 'one-time': 'One-time service' };
  if (want && map[want]) form.querySelector('#interest').value = map[want];

  form.addEventListener('submit', function (e) {
    if (form.dataset.formspree !== '1') {
      // mailto mode: build the message ourselves so it opens cleanly in the mail app
      var to = (form.getAttribute('action') || '').replace('mailto:', '');
      if (!/@/.test(to)) { e.preventDefault(); msg.textContent = 'Email is not configured yet. Please call us instead.'; return; }
      e.preventDefault();
      var d = new FormData(form), body = [
        'Interested in: ' + d.get('interest'), 'Name: ' + d.get('name'), 'Company/Property: ' + d.get('company'),
        'Address: ' + d.get('address'), 'Property type: ' + d.get('property_type'), 'Lot size: ' + d.get('lot_size'),
        'Phone: ' + d.get('phone'), 'Email: ' + d.get('email'), '', 'Notes: ' + (d.get('notes') || '')
      ].join('\n');
      window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Quote Request (' + d.get('interest') + '): ' + d.get('company')) + '&body=' + encodeURIComponent(body);
      msg.textContent = 'Opening your email app. Just press send.';
      return;
    }
    e.preventDefault();
    var b = form.querySelector('button'); b.disabled = true; msg.textContent = 'Sending…';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error();
        form.reset(); msg.className = 'form-msg ok'; msg.textContent = 'Thank you. We received your request and will be in touch shortly.';
      })
      .catch(function () { msg.className = 'form-msg err'; msg.textContent = 'Something went wrong. Please call us or try again.'; })
      .then(function () { b.disabled = false; });
  });
})();
