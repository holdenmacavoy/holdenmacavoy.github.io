// The menu stays expanded on phones until its button is ready.
const menu = document.querySelector('.menu');
const mast = document.querySelector('.mast');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
});
mast.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
mast.addEventListener('focusout', event => {
  if (event.relatedTarget && !mast.contains(event.relatedTarget)) closeMenu();
});
document.addEventListener('click', event => {
  if (!mast.contains(event.target)) closeMenu();
});
menu.classList.add('ready');

// Both charts are present in the HTML. The first becomes the interactive plot.
const experiment = document.querySelector('.experiment');
if (experiment) {
  const samples = [...experiment.querySelectorAll('.sample')];
  const choices = experiment.querySelector('.choices');
  const graph = samples[0].querySelector('.graph');
  const result = samples[0].querySelector('.result');
  const visibleRows = [...graph.querySelectorAll('.row')];
  const states = samples.map(sample => ({
    description: sample.querySelector('.graph').getAttribute('aria-label'),
    result: sample.querySelector('.result').textContent,
    rows: [...sample.querySelectorAll('.row')].map(row => ({
      values: row.getAttribute('style'),
      valuesNode: row.querySelector('.values').cloneNode(true)
    }))
  }));
  function select(index) {
    experiment.classList.toggle('moving', !document.hidden && matchMedia('(prefers-reduced-motion: no-preference)').matches && !matchMedia('print').matches);
    const next = states[index];
    next.rows.forEach((item, i) => {
      const row = visibleRows[i];
      const previous = row.style.getPropertyValue('--estimate');
      row.setAttribute('style', item.values);
      row.style.setProperty('--previous', previous);
      row.querySelector('.trace').hidden = false;
      row.querySelector('.values').replaceWith(item.valuesNode.cloneNode(true));
    });
    graph.setAttribute('aria-label', next.description);
    result.textContent = next.result;
    experiment.querySelector('.legend span:last-child').hidden = false;
  }
  result.setAttribute('role', 'status');
  result.setAttribute('aria-atomic', 'true');
  choices.addEventListener('change', event => select(event.target.value));
  choices.querySelector('input').checked = true;
  experiment.classList.add('interactive');
  samples[1].hidden = true;
  choices.hidden = false;
  const original = samples[0].cloneNode(true);
  original.classList.add('print-only');
  original.hidden = true;
  experiment.insertBefore(original, samples[0]);
  samples[0].classList.add('screen-only');
}

// Follow the section in view. Short final sections may not reach the top.
const toc = document.querySelector('.toc');
if (toc) {
  const links = [...toc.querySelectorAll('a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const compact = matchMedia('(max-width: 960px)');
  const setOpen = () => { toc.open = !compact.matches; };
  setOpen();
  compact.addEventListener('change', setOpen);
  function markSection() {
    const boundary = Math.min(150, innerHeight * .23);
    let current = -1;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= boundary) current = i;
    });
    if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      current = links.length - 1;
    }
    links.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    const label = current < 0 ? '' : links[current].textContent;
    const indicator = toc.querySelector('.current');
    if (indicator.textContent !== label) indicator.textContent = label;
  }
  toc.addEventListener('click', event => {
    if (compact.matches && event.target.closest('a')) toc.open = false;
  });
  toc.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      toc.open = false;
      toc.querySelector('summary').focus();
    }
  });
  addEventListener('scroll', markSection, {passive:true});
  addEventListener('resize', markSection);
  addEventListener('hashchange', markSection);
  addEventListener('pageshow', markSection);
  addEventListener('load', markSection);
  markSection();
}

const calc = document.querySelector('[data-rental-calc]');
if (calc) {
  const inputs = [...calc.querySelectorAll('input')];
  const [capacity, months, rate] = inputs;
  const output = calc.querySelector('[data-gross]');
  const formula = calc.querySelector('[data-formula]');
  const presets = [...calc.querySelectorAll('[data-preset]')];
  function money(millions) {
    if (millions >= 1000) return '$' + (millions / 1000).toFixed(millions % 1000 === 0 ? 0 : 1) + 'B';
    return '$' + millions.toFixed(millions % 1 === 0 ? 0 : 1) + 'M';
  }
  function update() {
    const invalid = inputs.find(input => !input.validity.valid);
    presets.forEach(button => {
      button.setAttribute('aria-pressed', capacity.value === button.dataset.mw && months.value === button.dataset.months);
    });
    if (invalid) {
      output.textContent = '—';
      formula.textContent = invalid.validationMessage;
      return;
    }
    const c = capacity.valueAsNumber;
    const m = months.valueAsNumber;
    const r = rate.valueAsNumber;
    output.textContent = money(c * r * (m / 12));
    formula.textContent = c.toLocaleString('en-US') + ' MW × $' + r + ' million per MW-year × ' + m + ' ÷ 12 = ' + output.textContent + ' gross rental revenue.';
  }
  inputs.forEach(input => {
    input.required = true;
    input.disabled = false;
    input.addEventListener('input', update);
  });
  presets.forEach(button => {
    button.addEventListener('click', () => {
      capacity.value = button.dataset.mw;
      months.value = button.dataset.months;
      update();
    });
  });
  calc.classList.add('ready');
  update();
}
