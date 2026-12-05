/* =====================================================================
   CEIP Capitulaciones · Capa animada (prueba, dic-2026)
   - Foto de portada que respira (zoom muy lento) y se desplaza al bajar
   - Barra fina de progreso de lectura arriba
   - Tarjetas de proyectos que se inclinan con el ratón y brillan
   - Brillo que cruza la tarjeta «El cole en cifras»
   - Raya que se dibuja bajo los títulos al aparecer
   Todo respeta «reducir movimiento» y no tapa nada.
   ===================================================================== */
(function () {
  'use strict';
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var fino = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;

  var css = ''
    + '.ca-barra{position:fixed;left:0;top:0;height:3px;width:100%;transform-origin:0 50%;transform:scaleX(0);z-index:9500;pointer-events:none;'
    + 'background:linear-gradient(90deg,#1d6fd1,#ffd54a,#e2403b)}'
    + '.hero{overflow:hidden}'
    + '.hero .hero-img{animation:caRespira 26s ease-in-out infinite alternate;transform-origin:50% 40%;will-change:transform}'
    + '@keyframes caRespira{from{transform:scale(1) translateY(var(--ca-py,0px))}to{transform:scale(1.07) translateY(var(--ca-py,0px))}}'
    + '.proyecto-card{transition:transform .25s cubic-bezier(.2,.7,.2,1),box-shadow .25s;transform-style:preserve-3d;position:relative;overflow:hidden}'
    + '.proyecto-card.ca-tilt{box-shadow:0 18px 40px -14px rgba(15,44,92,.35)}'
    + '.proyecto-card::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .25s;'
    + 'background:radial-gradient(260px circle at var(--ca-mx,50%) var(--ca-my,50%),rgba(255,255,255,.55),transparent 60%)}'
    + '.proyecto-card.ca-tilt::after{opacity:1}'
    + '.proyecto-card .proyecto-icon{transition:transform .35s cubic-bezier(.2,.7,.2,1)}'
    + '.proyecto-card:hover .proyecto-icon{transform:translateY(-4px) rotate(-6deg) scale(1.08)}'
    + '.cifras-cole .cf-card{position:relative;overflow:hidden}'
    + '.cifras-cole .cf-card::before{content:"";position:absolute;top:0;bottom:0;left:-40%;width:35%;pointer-events:none;'
    + 'background:linear-gradient(100deg,transparent,rgba(255,255,255,.16),transparent);transform:skewX(-18deg);animation:caBrillo 7s ease-in-out infinite}'
    + '@keyframes caBrillo{0%,60%{left:-40%}100%{left:130%}}'
    + 'main section .card > h2{position:relative}'
    + 'main section .card > h2.ca-raya::after{content:"";display:block;height:3px;width:56px;margin-top:.45rem;border-radius:3px;'
    + 'background:linear-gradient(90deg,#1d6fd1,#ffd54a);transform:scaleX(0);transform-origin:0 50%;transition:transform .9s cubic-bezier(.16,1,.3,1) .15s}'
    + 'main section .card > h2[style*="center"].ca-raya::after,main section .card > h2.ca-centro.ca-raya::after{margin-left:auto;margin-right:auto;transform-origin:50% 50%}'
    + 'main section .card > h2.ca-raya.ca-vista::after{transform:scaleX(1)}';
  var st = document.createElement('style'); st.id = 'capi-animado'; st.textContent = css;
  document.head.appendChild(st);

  function listo(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }

  listo(function () {
    /* 0. En la página de prueba, quitar el nombre extra que se pone en las páginas internas */
    if (/index-prueba/.test(location.pathname)) {
      var mc = document.querySelector('.cd-marca'), h1m = mc && mc.querySelector('h1');
      if (h1m) { mc.parentNode.insertBefore(h1m, mc); mc.remove(); }
    }
    /* 1. Barra de progreso y desplazamiento suave de la foto */
    var barra = document.createElement('div'); barra.className = 'ca-barra'; barra.setAttribute('aria-hidden', 'true');
    document.body.appendChild(barra);
    var hero = document.querySelector('.hero'), img = hero && hero.querySelector('.hero-img'), pend = false;
    function alBajar() {
      pend = false;
      var max = document.documentElement.scrollHeight - innerHeight;
      barra.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
      if (img && scrollY < innerHeight * 1.2) img.style.setProperty('--ca-py', (scrollY * 0.18).toFixed(1) + 'px');
    }
    addEventListener('scroll', function () { if (!pend) { pend = true; requestAnimationFrame(alBajar); } }, { passive: true });
    alBajar();

    /* 2. Tarjetas de proyectos que se inclinan (solo con ratón) */
    if (fino) {
      document.querySelectorAll('.proyecto-card').forEach(function (c) {
        c.addEventListener('pointermove', function (e) {
          var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          c.style.transform = 'perspective(700px) rotateX(' + ((0.5 - y) * 8).toFixed(2) + 'deg) rotateY(' + ((x - 0.5) * 10).toFixed(2) + 'deg) translateY(-4px)';
          c.style.setProperty('--ca-mx', (x * 100).toFixed(1) + '%'); c.style.setProperty('--ca-my', (y * 100).toFixed(1) + '%');
          c.classList.add('ca-tilt');
        });
        c.addEventListener('pointerleave', function () { c.style.transform = ''; c.classList.remove('ca-tilt'); });
      });
    }

    /* 3. Raya bajo los títulos al aparecer */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('ca-vista'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -10% 0px' });
      document.querySelectorAll('main section .card > h2').forEach(function (h) {
        if (h.closest('.cifras-cole')) return;
        if (getComputedStyle(h).textAlign === 'center') h.classList.add('ca-centro');
        h.classList.add('ca-raya'); io.observe(h);
      });
    }
  });
})();
