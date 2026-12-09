(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const selector = '.date-choice, .ios-button, .spacing-button, #demo-action, #confirm, .panel button.secondary, .chip';
  const timers = new WeakMap();
  function prepare(button) {
    button.dataset.spring = '';
    if (!button.querySelector(':scope > .spring-label')) {
      const label = document.createElement('span');
      label.className = 'spring-label';
      label.append(...button.childNodes);
      button.append(label);
    }
  }
  document.querySelectorAll(selector).forEach(prepare);
  document.addEventListener('pointerdown', event => {
    const button = event.target.closest('button[data-spring]');
    if (button) {
      clearTimeout(timers.get(button));
      button.classList.remove('is-bouncing');
    }
  });
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    if (button.matches(selector)) {
      // Date/chip handlers replace their text; keep the visual label layer intact.
      prepare(button);
      if (reduceMotion.matches) return;
      clearTimeout(timers.get(button));
      button.classList.remove('is-bouncing');
      void button.offsetWidth;
      button.classList.add('is-bouncing');
      timers.set(button, setTimeout(() => button.classList.remove('is-bouncing'), 560));
    } else if (!reduceMotion.matches && button.matches('.frost-pill, .liquid-pill-button')) {
      const surface = button.closest('.aceternity-pill') || button;
      surface.animate([
        { scale: '.96 .90' }, { scale: '1.06 1.08', offset: .36 },
        { scale: '.98 .97', offset: .62 }, { scale: '1.015 1.02', offset: .82 },
        { scale: '1' }
      ], { duration: 560, easing: 'ease-out' });
    } else if (!reduceMotion.matches && button.matches('.vote button, .goo-send')) {
      const icon = button.querySelector('img, svg');
      icon?.animate([
        { scale: '.90' }, { scale: '1.13', offset: .36 },
        { scale: '.97', offset: .65 }, { scale: '1' }
      ], { duration: 500, easing: 'ease-out' });
    }
  });
})();
