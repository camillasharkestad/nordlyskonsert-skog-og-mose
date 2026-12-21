/* Toppfeltet og menyen, felles for alle sidene.
   · Toppfeltet får mørk bakgrunn når man har rullet forbi toppen.
   · Menyknappen åpner fullskjermsmenyen på smale skjermer.
   · Elementer med klassen «vis» tones inn når de kommer til syne. */
(function () {
  var rot = document.documentElement;
  var topp = document.getElementById("topp");
  var stilleBevegelse = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (topp) {
    var oppdaterTopp = function () {
      topp.classList.toggle("er-rullet", window.scrollY > 40);
    };
    oppdaterTopp();
    window.addEventListener("scroll", oppdaterTopp, { passive: true });
  }

  var knapp = document.querySelector(".menyknapp");
  var meny = document.getElementById("meny");
  if (knapp && meny) {
    var knappTekst = knapp.querySelector(".menyknapp-tekst");

    var settMeny = function (aapen) {
      knapp.setAttribute("aria-expanded", aapen ? "true" : "false");
      /* Teksten hentes fra data-aapen / data-lukket, som språkvelgeren oversetter */
      knappTekst.textContent = aapen ? knappTekst.dataset.aapen : knappTekst.dataset.lukket;
      rot.classList.toggle("meny-aapen", aapen);
      /* Innholdet bak menyen skal ikke kunne nås med tastaturet mens menyen er åpen */
      document.querySelectorAll("main, footer").forEach(function (del) { del.inert = aapen; });
      if (aapen) {
        meny.hidden = false;
        requestAnimationFrame(function () { meny.classList.add("er-aapen"); });
        var forste = meny.querySelector("a");
        if (forste) { forste.focus({ preventScroll: true }); }
      } else {
        meny.classList.remove("er-aapen");
        setTimeout(function () {
          if (!meny.classList.contains("er-aapen")) { meny.hidden = true; }
        }, stilleBevegelse ? 0 : 450);
      }
    };

    knapp.addEventListener("click", function () {
      settMeny(knapp.getAttribute("aria-expanded") !== "true");
    });
    meny.querySelectorAll("a").forEach(function (lenke) {
      lenke.addEventListener("click", function () { settMeny(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && knapp.getAttribute("aria-expanded") === "true") {
        /* Er en nedtrekksliste for språk åpen i menyen, lukker Escape bare den */
        if (meny.querySelector('.lang-current[aria-expanded="true"]')) { return; }
        settMeny(false);
        knapp.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1180 && knapp.getAttribute("aria-expanded") === "true") { settMeny(false); }
    });
    /* Når språket byttes (i18n.js), får knappen «Meny»/«Lukk» på det nye språket */
    document.addEventListener("sprak-endret", function () {
      var aapen = knapp.getAttribute("aria-expanded") === "true";
      knappTekst.textContent = aapen ? knappTekst.dataset.aapen : knappTekst.dataset.lukket;
    });
  }

  /* Myk inntoning av elementer når de kommer til syne */
  var synlige = document.querySelectorAll(".vis");
  if (stilleBevegelse || !("IntersectionObserver" in window)) {
    synlige.forEach(function (el) { el.classList.add("er-synlig"); });
  } else {
    var observator = new IntersectionObserver(function (oppforinger) {
      oppforinger.forEach(function (o) {
        if (o.isIntersecting) {
          o.target.classList.add("er-synlig");
          observator.unobserve(o.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    synlige.forEach(function (el) { observator.observe(el); });
  }
})();

/* Påmelding til nyhetsbrev nederst på alle sidene (se nyhetsbrev.js) */
(function () {
  var s = document.createElement("script");
  s.src = "nyhetsbrev.js?v=20261221a";
  s.defer = true;
  document.body.appendChild(s);
})();
