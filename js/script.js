(function () {
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* Dock scroll-spy: gold-highlight the icon of the section in view */
    var dockLinks = Array.prototype.slice.call(document.querySelectorAll(".dock a[data-spy]"));
    function setActiveDock(id) {
      dockLinks.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + id);
      });
    }
    var spyIds = ["about", "services", "projects", "skills", "experience", "process"];
    var spyTicking = false;
    function runSpy() {
      spyTicking = false;
      var y = window.scrollY + window.innerHeight * 0.4;
      var current = "top";
      spyIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      });
      setActiveDock(current);
    }
    window.addEventListener("scroll", function () {
      if (!spyTicking) { spyTicking = true; requestAnimationFrame(runSpy); }
    }, { passive: true });
    dockLinks.forEach(function (a) {
      a.addEventListener("click", function () { setActiveDock(a.getAttribute("href").slice(1)); });
    });
    runSpy();

    /* Reveal on scroll */
    var revealEls = document.querySelectorAll(".reveal");
    if (reduced || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(function (el) { io.observe(el); });
    }

    /* Stat count-up */
    var counters = document.querySelectorAll(".count");
    function runCount(el) {
      var to = parseInt(el.getAttribute("data-to"), 10) || 0;
      if (reduced) { el.textContent = to; return; }
      var start = null, dur = 1100;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if ("IntersectionObserver" in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { cio.observe(el); });
    } else {
      counters.forEach(runCount);
    }
  })();
