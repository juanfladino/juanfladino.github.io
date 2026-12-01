// Abstracts start open so they stay readable without JavaScript; this collapses them and wires the "Abstract +" links.
document.querySelectorAll('[data-abstract-toggle]').forEach(function (btn) {
  var panel = document.getElementById(btn.getAttribute('aria-controls'));
  if (!panel) return;
  function set(open) {
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Abstract \u2013' : 'Abstract +';
  }
  btn.hidden = false;
  set(false);
  btn.addEventListener('click', function () { set(panel.hidden); });
});
