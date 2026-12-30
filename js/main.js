document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }

  document.querySelectorAll('.faq-item h4').forEach(function (q) {
    q.addEventListener('click', function () {
      q.parentElement.classList.toggle('open');
    });
  });

  var form = document.querySelector('.contact-form form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var original = btn.textContent;
      btn.textContent = 'Message Sent ✓';
      form.reset();
      setTimeout(function () { btn.textContent = original; }, 2500);
    });
  }

  var nl = document.querySelector('.newsletter');
  if (nl) {
    nl.querySelector('button').addEventListener('click', function (e) {
      e.preventDefault();
      var input = nl.querySelector('input');
      if (input.value.trim()) {
        input.value = '';
        input.placeholder = 'Subscribed ✓';
      }
    });
  }
});
