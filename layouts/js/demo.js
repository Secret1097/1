
document.addEventListener('submit', function (e) {
  var f = e.target;
  if (!f.classList.contains('demo-form')) return;
  e.preventDefault();
  var m = f.querySelector('.form-msg');
  if (m) m.textContent = f.querySelector('#cert') ? 'No record found. This demo site issues no certificates.' : 'Demo only: nothing was sent or saved.';
});
