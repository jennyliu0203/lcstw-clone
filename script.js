// Minimal interactivity: hamburger menu is inert (no verified menu content in evidence),
// but toggles an aria-expanded state so it's not a dead control.
document.addEventListener('DOMContentLoaded', function () {
  var menuBtn = document.getElementById('menuToggle');
  if (menuBtn) {
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.addEventListener('click', function () {
      var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
    });
  }

  // Heart / cart icon buttons: visual toggle only, no cart logic (inert commerce action).
  document.querySelectorAll('.heart-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      btn.classList.toggle('active');
      btn.style.color = btn.classList.contains('active') ? '#d0111a' : '';
    });
  });
});
