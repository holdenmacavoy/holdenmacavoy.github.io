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

// Both examples are readable without scripts and in print.
const power = document.querySelector('.power');
if (power) {
  const choices = power.querySelector('.choices');
  const scenarios = power.querySelectorAll('.scenario');
  function showScenario() {
    const selected = choices.querySelector('input:checked').value;
    scenarios.forEach(scenario => {
      scenario.hidden = scenario.dataset.years !== selected;
    });
  }
  choices.addEventListener('change', showScenario);
  showScenario();
  choices.hidden = false;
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

// Gross six-month rent in billions of dollars, before operating expenses.
const probes = document.querySelector('.probes');
if (probes) {
  const rent = probes.closest('figure');
  const fmt = millions => '$' + (millions / 1000).toLocaleString('en-US', {maximumFractionDigits: 2}) + 'B';
  function compute() {
    const mw = Number(probes.querySelector(':checked').value);
    for (const row of rent.querySelectorAll('[data-fee]')) {
      const gross = mw * Number(row.dataset.fee) * 0.5;
      row.querySelectorAll('td').forEach((cell, i) => {
        cell.textContent = fmt(gross * [0.5, 0.75, 1][i]);
      });
    }
    const gross = mw * 40 * 0.5;
    rent.querySelector('.interpret').textContent = 'At an assumed $40M per MW per year, leasing 75% of the block reduces gross rent from ' + fmt(gross) + ' to ' + fmt(0.75 * gross) + '.';
    rent.querySelector('#math').textContent = mw.toLocaleString('en-US') + ' MW × $40M per MW per year × ½ year × 75% = ' + fmt(gross * 0.75) + '.';
  }
  probes.addEventListener('change', compute);
  compute();
  probes.hidden = false;
}

// A one-item example. Keep each sale at its original price.
const register = document.querySelector('.register');
if (register) {
  const field = id => register.querySelector('#' + id);
  const code = field('scan-code');
  const product = code.defaultValue;
  const initialStock = 4;
  const sales = [];
  let price = 4;

  function display(message) {
    const left = initialStock - sales.length;
    field('stock').textContent = left + ' in stock';
    field('sell').textContent = 'Sell one for $' + price;
    field('change-price').textContent = 'Set price to $' + (price === 4 ? 5 : 4);
    field('sale-result').textContent = message;
    field('sales').textContent = sales.length ? sales.map(value => '$' + value).join(' + ') : 'No sales yet';
    field('total').textContent = '$' + sales.reduce((sum, value) => sum + value, 0);
  }

  // A UPC-A code includes its check digit in the twelfth position.
  function validCode(value) {
    if (!/^\d{12}$/.test(value)) return false;
    const sum = [...value].reduce((total, digit, i) => total + Number(digit) * (i % 2 === 0 ? 3 : 1), 0);
    return sum % 10 === 0;
  }

  function sell(value) {
    if (!validCode(value)) {
      display('Invalid barcode ' + value.slice(0, 16) + '. Check the 12 digits. Inventory and sales are unchanged.');
    } else if (value !== product) {
      display('Valid barcode, but this item isn’t in stock. Try ' + product + '.');
    } else if (sales.length === initialStock) {
      display('Sold out. Reset to restock the notebook.');
    } else {
      sales.push(price);
      display('Sold one notebook for $' + price + '.' + (sales.length === initialStock ? ' Sold out. Reset to restock.' : ''));
    }
  }

  field('checkout').addEventListener('submit', event => {
    event.preventDefault();
    sell(code.value.trim());
  });
  field('change-price').addEventListener('click', () => {
    price = price === 4 ? 5 : 4;
    display('The next notebook costs $' + price + '. Previous sales keep their original prices.');
  });
  field('invalid').addEventListener('click', () => {
    sell('012345678906');
  });
  field('restart').addEventListener('click', () => {
    price = 4;
    sales.length = 0;
    code.value = product;
    display('I’d suggest selling the first notebook for $4 and the second for $5. How much did the register say you made?');
  });
  register.hidden = false;
}

// Keep the values in the table as the source of both chart series.
const comparison = document.querySelector('.comparison');
if (comparison) {
  const bench = comparison.querySelector('.bench');
  const table = comparison.querySelector('table');
  function compare() {
    const column = Number(bench.querySelector(':checked').value);
    for (const row of table.rows) {
      row.cells[2].hidden = column !== 2;
      row.cells[3].hidden = column !== 3;
      if (row.parentElement === table.tHead) continue;
      const gap = parseFloat(row.cells[column].textContent.replace('−', '-'));
      const bar = row.querySelector('.plot span');
      bar.style.width = (Math.abs(gap) / 160 * 100) + '%';
      bar.style.left = (50 + Math.min(0, gap) / 160 * 100) + '%';
    }
  }
  bench.addEventListener('change', compare);
  compare();
  bench.hidden = false;
  comparison.classList.add('chart');
}

const pulse = document.querySelector('.pulse');
if (pulse) {
  const town = pulse.querySelector('#town');
  function compareTowns() {
    for (const cell of pulse.querySelectorAll('[data-town]')) {
      cell.hidden = cell.dataset.town !== town.value;
    }
    const rent = pulse.querySelector('tbody tr');
    const dollars = cell => Number(cell.textContent.replace(/[$,]/g, ''));
    const local = rent.querySelector('[data-town]:not([hidden])');
    const place = pulse.querySelector('thead [data-town]:not([hidden])');
    const difference = dollars(local) - dollars(rent.cells[1]);
    pulse.querySelector('.reading').textContent = 'Median monthly rent was $' +
      difference + ' higher in ' + place.textContent + ' than in Marshfield.';
  }
  town.addEventListener('change', compareTowns);
  compareTowns();
  pulse.querySelector('.town-choice').hidden = false;
}

// Section VI of Certainty of Uncertainty. The simulation is run in Python.
// Each row gives initial demand CV in %, annual savings in millions, MW
// committed now under each plan, and the % of cases with no later order.
const chart = document.querySelector('.savings');
if (chart) {
  const scenarios = [[0, 0.0, 1000, 1000, 100.0], [10, 6.09993591932219, 1050, 1000, 62.31], [20, 14.506567796956036, 1100, 1050, 68.80199999999999], [30, 22.8479865122048, 1150, 1050, 66.12700000000001], [40, 31.371049566981807, 1200, 1050, 65.686], [50, 40.07108541852743, 1250, 1000, 62.107], [75, 59.279622276767086, 1250, 950, 62.507999999999996], [100, 73.55205442874983, 1250, 900, 63.690000000000005]];
  const count = n => n.toLocaleString('en-US');
  const dollars = n => '$' + n.toFixed(2);
  const pv = (annual, rate, years) => rate === 0 ? annual * years :
    annual * (1 - Math.pow(1 + rate, -years)) / rate;
  const plot = chart.querySelector('.curve');
  const graph = chart.querySelector('.graph');
  const points = [...graph.querySelectorAll('.point')];
  const buttons = [...chart.querySelectorAll('[data-step]')];
  const drill = document.querySelector('[data-explore]');
  const outputs = document.querySelector('.valuation');
  const rows = [...document.querySelectorAll('tr[data-level]')];
  const discount = document.querySelector('#discount');
  const duration = document.querySelector('#term');
  const reset = document.querySelector('.reset-case');
  const initial = 3;
  let chosen = initial;
  function valueOption() {
    if (!outputs) return;
    const rate = Number(discount.value) / 100;
    const years = Number(duration.value);
    const v = pv(scenarios[chosen][1], rate, years);
    const today = v / Math.pow(1 + rate, 11);
    document.querySelector('#discount-value').textContent = discount.value + '%';
    document.querySelector('#term-value').textContent = years;
    document.querySelector('#pv-start').textContent = dollars(v) + 'M';
    document.querySelector('#pv-now').textContent = dollars(today) + 'M';
    discount.setAttribute('aria-valuetext', discount.value + ' percent');
    duration.setAttribute('aria-valuetext', years + (years === 1 ? ' year' : ' years'));
  }
  function draw(index) {
    chosen = Math.max(0, Math.min(scenarios.length - 1, index));
    const [level, annual, early, hybrid, unused] = scenarios[chosen];
    const description = 'At ' + level + '% uncertainty, estimated annual savings are ' + dollars(annual) + ' million.';
    plot.setAttribute('aria-valuenow', level);
    plot.setAttribute('aria-valuetext', description);
    chart.querySelector('.money').textContent = dollars(annual);
    chart.querySelector('.uncertainty').textContent = level + '%';
    chart.querySelector('.guide').style.left = level + '%';
    chart.querySelector('.reading-line .sr').textContent = description + ' ';
    let sentence = 'Amazon commits to ' + count(hybrid) + ' MW up front instead of ' + count(early) +
      ' MW. In ' + unused.toFixed(1) + '% of the simulations it never buys the extra capacity.';
    if (!level) sentence = 'With demand known, both plans buy exactly 1,000 MW in 2026. There’s no advantage to waiting.';
    chart.querySelector('.result').textContent = sentence;
    points.forEach((dot, i) => dot.classList.toggle('chosen', chosen === i));
    buttons[0].disabled = chosen === 0;
    buttons[1].disabled = chosen === scenarios.length - 1;
    if (drill) {
      drill.dataset.uncertainty = level;
      if (!drill.getAttribute('href').startsWith('#')) {
        drill.setAttribute('href', 'flexibility.html' + (chosen === initial ? '' : '?u=' + level));
      }
    }
    if (outputs) {
      rows.forEach((row, i) => {
        row.classList.toggle('current-case', chosen === i);
        row.querySelector('button').setAttribute('aria-pressed', chosen === i);
      });
      const detail = document.querySelector('#case-detail');
      if (detail) detail.textContent = chosen === initial ?
        'At 30% uncertainty, Amazon buys 1,050 MW up front and adds an average of 86.9 MW in 2036, including cases in which it buys nothing more.' :
        (level ? 'At ' + level + '% uncertainty, keeping the option to buy later reduces the initial order by ' +
        count(early - hybrid) + ' MW. The average annual saving is ' + dollars(annual) + ' million.' : sentence);
      valueOption();
    }
  }
  buttons.forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      draw(chosen + Number(button.dataset.step));
      if (button.disabled) plot.focus({preventScroll: true});
    });
  });
  plot.removeAttribute('aria-hidden');
  plot.tabIndex = 0;
  plot.setAttribute('role','slider');
  plot.setAttribute('aria-label','Demand uncertainty. Use arrow keys to compare eight scenarios.');
  plot.setAttribute('aria-valuemin','0');
  plot.setAttribute('aria-valuemax','100');
  plot.addEventListener('keydown', e => {
    const steps = {ArrowLeft: -1, ArrowDown: -1, ArrowUp: 1, ArrowRight: 1,
      Home: -8, End: 8, PageUp: 2, PageDown: -2};
    if (!Object.hasOwn(steps, e.key)) return;
    e.preventDefault();
    draw(chosen + steps[e.key]);
  });
  function selectPoint(event) {
    const box = graph.getBoundingClientRect();
    const x = 100 * (event.clientX - box.left) / box.width;
    const next = scenarios.reduce((best, row, i) =>
      Math.abs(row[0] - x) < Math.abs(scenarios[best][0] - x) ? i : best, 0);
    if (next !== chosen) draw(next);
  }
  plot.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    plot.setPointerCapture(event.pointerId);
    selectPoint(event);
  });
  plot.addEventListener('pointermove', event => {
    if (plot.hasPointerCapture(event.pointerId)) selectPoint(event);
  });
  if (outputs) {
    outputs.querySelector('.adjust').hidden = false;
    discount.addEventListener('input', valueOption);
    duration.addEventListener('input', valueOption);
    reset.hidden = false;
    reset.addEventListener('click', () => {
      discount.value = '7';
      duration.value = '20';
      draw(initial);
    });
    rows.forEach((row, i) => {
      const label = row.querySelector('th');
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label.textContent;
      button.setAttribute('aria-label', 'Show ' + label.textContent + ' uncertainty');
      button.addEventListener('click', () => draw(i));
      label.replaceChildren(button);
    });
    const query = new URLSearchParams(location.search).get('u');
    const selected = outputs.dataset.fromHome || query;
    const found = scenarios.findIndex(row => String(row[0]) === selected);
    if (found !== -1) chosen = found;
  }
  draw(chosen);
}
