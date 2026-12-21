/* Påmelding til nyhetsbrev (Brevo), felles for alle sidene.
   · Legger inn en påmeldingsboks rett over bunnfeltet (<footer>) på hver side.
   · Adressene sendes til Brevo-skjemaet «Nyhetsbrev marianne.no», som legger dem
     i listen «Nyhetsbrev» etter at de har bekreftet på e-post (dobbel bekreftelse).
   · Teksten følger språkvelgeren (hendelsen «sprak-endret» fra i18n.js). */
(function () {
  var BREVO_URL = "https://125d3599.sibforms.com/serve/MUIFAPC1mzj_9alztgfB5iWuC1r4DPWEmkdNkH_BmsXPSuzX8KRokKn2v9SAvXLv550pG31vFqTzphyz0VEMU-UQE8UWyrzKBgOkAby0Q3RITiKLQl1Un5Jt8bviwl8DFyDW3vZt_OiJeLxBx-P9mRHsQ0c2XKQY8A6sLWoI3BKF2kLZczu346mxD0Aks2wLj2uOOXsxi6LQY184lQ==";

  var TEKST = {
    no: {
      etikett: "Nyhetsbrev",
      tittel: "Hold deg oppdatert",
      ingress: "Få nyheter om konserter og prosjekter fra Marianne rett i innboksen.",
      felt: "E-postadresse",
      plass: "din@epost.no",
      knapp: "Meld meg på",
      sender: "Sender …",
      personvern: "Du får en e-post der du bekrefter påmeldingen. Adressen brukes bare til nyhetsbrevet, og du kan melde deg av når som helst.",
      takk: "Takk! Sjekk innboksen din og bekreft påmeldingen.",
      ugyldig: "E-postadressen ser ikke riktig ut. Sjekk den og prøv igjen.",
      feil: "Noe gikk galt, og påmeldingen ble ikke lagret. Prøv igjen."
    },
    en: {
      etikett: "Newsletter",
      tittel: "Stay in touch",
      ingress: "Get news about Marianne’s concerts and projects straight to your inbox.",
      felt: "Email address",
      plass: "you@email.com",
      knapp: "Sign me up",
      sender: "Sending …",
      personvern: "You will receive an email asking you to confirm. Your address is only used for the newsletter, and you can unsubscribe at any time.",
      takk: "Thank you! Check your inbox and confirm your subscription.",
      ugyldig: "That email address doesn’t look right. Please check it and try again.",
      feil: "Something went wrong and your subscription wasn’t saved. Please try again."
    },
    de: {
      etikett: "Newsletter",
      tittel: "Bleiben Sie auf dem Laufenden",
      ingress: "Neuigkeiten über Mariannes Konzerte und Projekte direkt in Ihr Postfach.",
      felt: "E-Mail-Adresse",
      plass: "ihre@email.de",
      knapp: "Anmelden",
      sender: "Wird gesendet …",
      personvern: "Sie erhalten eine E-Mail zur Bestätigung. Ihre Adresse wird nur für den Newsletter verwendet, und Sie können sich jederzeit abmelden.",
      takk: "Danke! Bitte prüfen Sie Ihr Postfach und bestätigen Sie die Anmeldung.",
      ugyldig: "Die E-Mail-Adresse scheint nicht zu stimmen. Bitte prüfen Sie sie.",
      feil: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut."
    },
    fr: {
      etikett: "Newsletter",
      tittel: "Restez informé",
      ingress: "Recevez les nouvelles des concerts et projets de Marianne directement dans votre boîte mail.",
      felt: "Adresse e-mail",
      plass: "vous@email.fr",
      knapp: "Je m’inscris",
      sender: "Envoi …",
      personvern: "Vous recevrez un e-mail de confirmation. Votre adresse sert uniquement à la newsletter, et vous pouvez vous désinscrire à tout moment.",
      takk: "Merci ! Vérifiez votre boîte mail et confirmez votre inscription.",
      ugyldig: "L’adresse e-mail ne semble pas correcte. Vérifiez-la et réessayez.",
      feil: "Une erreur s’est produite. Veuillez réessayer."
    },
    es: {
      etikett: "Boletín",
      tittel: "Mantente al día",
      ingress: "Recibe noticias de los conciertos y proyectos de Marianne directamente en tu correo.",
      felt: "Correo electrónico",
      plass: "tu@correo.es",
      knapp: "Suscribirme",
      sender: "Enviando …",
      personvern: "Recibirás un correo para confirmar la suscripción. Tu dirección solo se usa para el boletín y puedes darte de baja cuando quieras.",
      takk: "¡Gracias! Revisa tu correo y confirma la suscripción.",
      ugyldig: "La dirección de correo no parece correcta. Revísala e inténtalo de nuevo.",
      feil: "Algo salió mal y no se guardó la suscripción. Inténtalo de nuevo."
    }
  };

  var footer = document.querySelector("footer");
  if (!footer || document.getElementById("nyhetsbrev")) {
    return;
  }

  var stil = document.createElement("style");
  stil.textContent = [
    ".nyhetsbrev{background:var(--fjord-lys,#122134);border-top:1px solid var(--linje,rgba(200,169,110,.26));padding:clamp(48px,7vw,84px) var(--side,24px);color:var(--tekst,rgba(242,236,225,.84));font-family:var(--grotesk,'Jost',Arial,sans-serif);}",
    ".nyhetsbrev-inner{max-width:640px;margin:0 auto;text-align:center;}",
    ".nyhetsbrev-etikett{display:inline-flex;align-items:center;gap:14px;color:var(--gull,#c8a96e);font-size:.78rem;letter-spacing:.24em;text-transform:uppercase;margin:0 0 14px;}",
    ".nyhetsbrev-etikett::before,.nyhetsbrev-etikett::after{content:'';width:28px;height:1px;background:var(--gull-svak,rgba(200,169,110,.45));}",
    ".nyhetsbrev h2{font-family:var(--serif-vis,'Cormorant Garamond',serif);font-weight:300;font-size:clamp(2rem,4.4vw,2.9rem);line-height:1.1;color:var(--elfenben,#f2ece1);margin:0 0 12px;}",
    ".nyhetsbrev-ingress{font-size:1.02rem;line-height:1.6;margin:0 0 28px;}",
    ".nyhetsbrev-skjema{display:flex;gap:10px;max-width:520px;margin:0 auto;}",
    ".nyhetsbrev-skjema input[type=email]{flex:1;min-width:0;font:inherit;font-size:1rem;padding:14px 16px;background:rgba(8,17,27,.6);color:var(--elfenben,#f2ece1);border:1px solid var(--gull-svak,rgba(200,169,110,.45));border-radius:2px;}",
    ".nyhetsbrev-skjema input[type=email]::placeholder{color:var(--tekst-svak,rgba(242,236,225,.5));}",
    ".nyhetsbrev-skjema input[type=email]:focus{outline:2px solid var(--gull,#c8a96e);outline-offset:1px;}",
    ".nyhetsbrev-skjema button{font:inherit;font-size:.82rem;letter-spacing:.18em;text-transform:uppercase;padding:14px 22px;background:var(--gull,#c8a96e);color:var(--natt,#08111b);border:0;border-radius:2px;cursor:pointer;white-space:nowrap;transition:background .2s;}",
    ".nyhetsbrev-skjema button:hover,.nyhetsbrev-skjema button:focus-visible{background:var(--gull-lys,#e4cf9f);}",
    ".nyhetsbrev-skjema button[disabled]{opacity:.6;cursor:wait;}",
    ".nyhetsbrev-felle{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;}",
    ".nyhetsbrev-melding{min-height:1.5em;margin:16px 0 0;font-size:.98rem;color:var(--gull-lys,#e4cf9f);}",
    ".nyhetsbrev-melding.er-feil{color:#f3a99d;}",
    ".nyhetsbrev-personvern{font-size:.82rem;line-height:1.55;color:var(--tekst-svak,rgba(242,236,225,.66));margin:14px auto 0;max-width:520px;}",
    ".sr-only-nb{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0;}",
    "@media (max-width:560px){.nyhetsbrev-skjema{flex-direction:column;}.nyhetsbrev-skjema button{padding:15px;}}"
  ].join("\n");
  document.head.appendChild(stil);

  var seksjon = document.createElement("section");
  seksjon.className = "nyhetsbrev";
  seksjon.id = "nyhetsbrev";
  seksjon.setAttribute("aria-labelledby", "nyhetsbrev-tittel");
  seksjon.innerHTML =
    '<div class="nyhetsbrev-inner">' +
      '<p class="nyhetsbrev-etikett" data-nb="etikett"></p>' +
      '<h2 id="nyhetsbrev-tittel" data-nb="tittel"></h2>' +
      '<p class="nyhetsbrev-ingress" data-nb="ingress"></p>' +
      '<form class="nyhetsbrev-skjema" method="POST" action="' + BREVO_URL + '" target="_blank" novalidate>' +
        '<label class="sr-only-nb" for="nyhetsbrev-epost" data-nb="felt"></label>' +
        '<input type="email" id="nyhetsbrev-epost" name="EMAIL" autocomplete="email" required>' +
        '<input type="text" name="email_address_check" value="" class="nyhetsbrev-felle" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<input type="hidden" name="locale" value="en">' +
        '<input type="hidden" name="html_type" value="simple">' +
        '<button type="submit" data-nb="knapp"></button>' +
      '</form>' +
      '<p class="nyhetsbrev-melding" role="status" aria-live="polite"></p>' +
      '<p class="nyhetsbrev-personvern" data-nb="personvern"></p>' +
    '</div>';
  footer.parentNode.insertBefore(seksjon, footer);

  var skjema = seksjon.querySelector("form");
  var felt = seksjon.querySelector("#nyhetsbrev-epost");
  var knapp = seksjon.querySelector("button");
  var melding = seksjon.querySelector(".nyhetsbrev-melding");
  var sprak = "no";
  var sisteMelding = null;

  function t(noekkel) {
    return (TEKST[sprak] || TEKST.no)[noekkel];
  }

  function settSprak(kode) {
    sprak = TEKST[kode] ? kode : "no";
    seksjon.querySelectorAll("[data-nb]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-nb"));
    });
    felt.placeholder = t("plass");
    if (sisteMelding) {
      melding.textContent = t(sisteMelding);
    }
  }

  function visMelding(noekkel, erFeil) {
    sisteMelding = noekkel;
    melding.textContent = t(noekkel);
    melding.classList.toggle("er-feil", Boolean(erFeil));
  }

  var langNaa = (document.documentElement.lang || "no").slice(0, 2);
  settSprak(langNaa === "nb" || langNaa === "nn" ? "no" : langNaa);
  document.addEventListener("sprak-endret", function (e) {
    settSprak(e.detail && e.detail.lang);
  });

  skjema.addEventListener("submit", function (e) {
    e.preventDefault();
    var epost = felt.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(epost)) {
      visMelding("ugyldig", true);
      felt.focus();
      return;
    }
    knapp.disabled = true;
    knapp.textContent = t("sender");
    melding.textContent = "";

    fetch(BREVO_URL + "?isAjax=1", { method: "POST", body: new FormData(skjema) })
      .then(function (svar) { return svar.json(); })
      .then(function (data) {
        if (data && data.success) {
          skjema.hidden = true;
          visMelding("takk", false);
        } else {
          visMelding(data && data.errors ? "ugyldig" : "feil", true);
        }
      })
      .catch(function () {
        visMelding("feil", true);
      })
      .then(function () {
        knapp.disabled = false;
        knapp.textContent = t("knapp");
      });
  });
})();
