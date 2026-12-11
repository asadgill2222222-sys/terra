const menu = document.querySelector('#menu');
const trigger = document.querySelector('.toggle');
trigger.addEventListener('click', () => {
  menu.showModal();
  trigger.setAttribute('aria-expanded', 'true');
});
menu.querySelector('.dismiss').onclick = () => menu.close();
menu.addEventListener('close', () => {
  trigger.setAttribute('aria-expanded', 'false');
  trigger.focus();
});
menu.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const items = menu.querySelectorAll('button,a');
  const first = items[0], last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first || !event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
});
const floating = document.querySelector('.float');
const hero = document.querySelector('.hero');
const booking = document.querySelector('.closing .primary');
const observer = new IntersectionObserver(() => {
  const box = booking.getBoundingClientRect();
  floating.hidden = floating.inert = hero.getBoundingClientRect().bottom > 0 || (box.bottom > 0 && box.top < innerHeight);
});
observer.observe(hero);
observer.observe(booking);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const steps = [...document.querySelectorAll('.step')];
  function updateSteps() {
    for (const step of steps) {
      const box = step.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (innerHeight - box.top) / box.height));
      step.style.setProperty('--progress', progress);
    }
  }
  if (steps.length) {
    addEventListener('scroll', updateSteps, {passive:true});
    updateSteps();
  }
}
const artDirectedHero = document.querySelector('[data-wide-alt]');
if (artDirectedHero) {
  const wide = matchMedia('(min-width:720px)');
  const describeHero = () => {
    artDirectedHero.alt = wide.matches ? artDirectedHero.dataset.wideAlt : artDirectedHero.dataset.mobileAlt;
  };
  describeHero();
  wide.addEventListener('change', describeHero);
}
