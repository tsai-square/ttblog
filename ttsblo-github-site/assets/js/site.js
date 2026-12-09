
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.querySelector('.back-top');
  if (btn) {
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
