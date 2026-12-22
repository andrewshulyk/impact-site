/* Банери на головній impact.ua, телефон: гортаються самі.
   Числа для зміни, у мілісекундах: KOZHNI (раз на скільки міняється банер), PEREKHID (як довго він їде).
   Свайп пальцем лишається швидким. На інших сторінках файл нічого не робить. */
(function () {
  var KOZHNI = 4000, PEREKHID = 1100, SVAIP = 350;
  if (!/^\/(en\/?|ua\/?)?$/.test(location.pathname)) return;
  var sprob = 0, chekaj = setInterval(function () {
    var el = document.querySelector('.banners--3x .j-banner-adaptive'), s = el && el.swiper;
    if (!s || !s.params.autoplay || !s.autoplay) { if (++sprob > 60) clearInterval(chekaj); return; }
    clearInterval(chekaj);
    var ruh = s.wrapperEl || (s.$wrapperEl && s.$wrapperEl[0]);
    function temp(ms, kryva) { s.params.speed = ms; if (ruh) ruh.style.transitionTimingFunction = kryva; }
    function plavno() { temp(PEREKHID, 'cubic-bezier(.6,0,.2,1)'); }
    plavno();
    s.on('touchStart', function () { temp(SVAIP, 'ease-out'); });
    s.on('transitionEnd', plavno);
    s.params.autoplay.delay = KOZHNI - PEREKHID;
    if (s.autoplay.running) { s.autoplay.stop(); s.autoplay.start(); }
  }, 300);
})();
