(function () {
  var els = Array.prototype.slice.call(document.querySelectorAll('[data-ar]'));
  var btn = document.getElementById('langBtn');
  var params = new URLSearchParams(location.search);
  var saved = null;
  try { saved = localStorage.getItem('mr_lang'); } catch (e) {}

  function apply(lang) {
    var en = lang === 'en';
    document.documentElement.lang = en ? 'en' : 'ar';
    document.documentElement.dir = en ? 'ltr' : 'rtl';
    document.body.classList.toggle('en', en);
    els.forEach(function (el) {
      var v = el.getAttribute(en ? 'data-en' : 'data-ar');
      if (v !== null) el.innerHTML = v;
    });
    if (btn) {
      btn.textContent = en ? 'ع' : 'EN';
      btn.setAttribute('aria-label', en ? 'التبديل إلى العربية' : 'Switch to English');
    }
  }

  var initial = params.get('lang') || saved || 'ar';
  apply(initial);

  if (btn) {
    btn.addEventListener('click', function () {
      var next = document.documentElement.lang === 'en' ? 'ar' : 'en';
      apply(next);
      try { localStorage.setItem('mr_lang', next); } catch (e) {}
    });
  }
})();
