// Общее поведение трёх вариантов: шапка прячется вниз и возвращается вверх, блоки проявляются при подходе.
(() => {
  const d = document.documentElement; d.classList.add('js');
  const shapka = document.querySelector('.top'); let bylo = scrollY, zhdem = false;
  const shag = () => {
    zhdem = false; const y = Math.max(0, scrollY);
    shapka.classList.toggle('na-fone', y > 24);
    if (Math.abs(y - bylo) > 6) { shapka.classList.toggle('spryatana', y > bylo && y > 160); bylo = y; }
  };
  addEventListener('scroll', () => { if (!zhdem) { zhdem = true; requestAnimationFrame(shag); } }, { passive: true }); shag();
  const io = new IntersectionObserver((z) => z.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vidno'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach((e) => io.observe(e));
  const tabs = [...document.querySelectorAll('.tab a')];
  const bl = new IntersectionObserver((z) => z.forEach((e) => { if (e.isIntersecting) tabs.forEach((a) => a.toggleAttribute('data-tut', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('section[id]').forEach((s) => bl.observe(s));
})();
