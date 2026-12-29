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
    display('Make a sale, change the price, then sell another notebook.');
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

const scanner = document.querySelector('.scanner');
if (scanner) {
  const volume = scanner.querySelector('#volume');
  function updateCost() {
    const scans = volume.valueAsNumber;
    const fixed = 2000000 / scans;
    const dollars = n => '$' + Math.round(n).toLocaleString('en-US');
    scanner.querySelector('#scans').value = scans.toLocaleString('en-US');
    scanner.querySelector('#fixed').textContent = dollars(fixed);
    scanner.querySelector('#average').textContent = dollars(fixed + 200);
  }
  volume.addEventListener('input', updateCost);
  updateCost();
  scanner.hidden = false;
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
