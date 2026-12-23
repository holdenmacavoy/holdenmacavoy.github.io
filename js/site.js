(function () {
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var addr = btn.getAttribute("data-copy-email");
      var original = btn.textContent;
      function done() {
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = original; }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addr).then(done, function () {
          btn.textContent = addr;
        });
      } else {
        btn.textContent = addr;
      }
    });
  });

  document.querySelectorAll("details.toc").forEach(function (toc) {
    if (window.matchMedia("(max-width: 900px)").matches) toc.removeAttribute("open");
  });

  var calc = document.querySelector("[data-rental-calc]");
  if (calc) {
    var mw = calc.querySelector("[name=capacity]");
    var months = calc.querySelector("[name=months]");
    var rate = calc.querySelector("[name=rate]");
    var out = calc.querySelector("[data-gross]");
    var formula = calc.querySelector("[data-formula]");
    function money(millions) {
      if (millions >= 1000) return "$" + (millions / 1000).toFixed(millions % 1000 === 0 ? 0 : 1) + "B";
      return "$" + millions.toFixed(millions % 1 === 0 ? 0 : 1) + "M";
    }
    function update() {
      var c = Number(mw.value);
      var m = Number(months.value);
      var r = Number(rate.value);
      var gross = c * r * (m / 12);
      out.textContent = money(gross);
      formula.textContent = c.toLocaleString() + " MW × $" + r + " million per MW-year × " + m + " ÷ 12 = " + money(gross) + " gross rental revenue.";
    }
    calc.querySelectorAll("input").forEach(function (el) {
      el.addEventListener("input", update);
    });
    calc.querySelectorAll("[data-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        mw.value = btn.getAttribute("data-mw");
        months.value = btn.getAttribute("data-months");
        update();
      });
    });
    update();
  }
})();
