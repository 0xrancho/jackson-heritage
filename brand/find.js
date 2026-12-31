/* Narrows the list on the search page, and the timeline by side. Everything it hides is on the page without it. */
(function () {
  var q = document.getElementById('q');
  if (q) {
    var rows = [].slice.call(document.querySelectorAll('.flist li')), groups = [].slice.call(document.querySelectorAll('.fgroup')), count = document.getElementById('count');
    var run = function () {
      var words = q.value.toLowerCase().replace(/[^a-z0-9&' ]+/g, ' ').split(' ').filter(Boolean), n = 0;
      rows.forEach(function (r) { var hit = words.every(function (w) { return r.getAttribute('data-k').indexOf(w) > -1; }); r.hidden = !hit; if (hit) n++; });
      groups.forEach(function (g) { var k = g.querySelectorAll('li:not([hidden])').length; g.hidden = !k; g.querySelector('small').textContent = k; });
      count.textContent = words.length ? (n ? n + (n === 1 ? ' thing' : ' things') + ' found.' : 'Nothing found. Try one word, or another spelling: Scearcy is also written Searcy.') : 'Everything on the site is listed below.';
    };
    q.value = new URLSearchParams(location.search).get('q') || '';
    q.addEventListener('input', run); q.form.addEventListener('submit', function (e) { e.preventDefault(); run(); q.blur(); }); run();
    var t = document.querySelector('.tryq'); t.hidden = false;
    t.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { q.value = b.getAttribute('data-q'); run(); } });
  }
  var pick = document.querySelector('.sidepick');
  if (pick) {
    pick.hidden = false;
    pick.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var s = b.getAttribute('data-pick');
      [].forEach.call(pick.children, function (x) { x.setAttribute('aria-pressed', x === b); });
      [].forEach.call(document.querySelectorAll('.tl li'), function (li) { li.hidden = !!s && li.getAttribute('data-side') !== s; });
    });
  }
})();
