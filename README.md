# Marianne Juvik Sæbø – nettsiden («Skog og mose»)

Nettsiden til Marianne Juvik Sæbø i designet «Skog og mose – i blått og gull».

Publiseres på https://marianne.no (GitHub Pages, domenet ligger hos Webhuset; fila `CNAME` kobler domenet til siden).

Hentet ut fra designforslagene i `nordlyskonsert-forslag-3` (forslag C, `index-b.html`)
12.12.2026. Her ligger bare det denne siden trenger; de andre forslagene er ikke med.

## Filer

- `index.html` – forsiden (var `index-b.html` i forslagsprosjektet)
- `om-marianne.html`, `prosjekter.html` – Om Marianne og oversikt over konsertprogrammene
- `alfr.html`, `haugtussa.html`, `maria-magdalena.html`, `ord-og-draum.html`, `arv.html` – undersider per konsertprogram
- `om-marianne.css` – felles stil, `forslag-b.css` + `forslag-f.css` – «Skog og mose» i blått og gull
- `undersider.css` – det som trengs i tillegg for at undersidene skal få samme blå og gull som forsiden
- `topp.css` – toppfeltet, menyen og språkvelgeren, felles for alle sidene (grunnfargene står også her)
- Rekkefølgen i `<head>`: `om-marianne.css` → `forslag-b.css` → `forslag-f.css` → (`undersider.css`) → `topp.css`
- `style.css` + `alfr-bla-gull.css` – ÁLFR-siden; `alfr-bla-gull.css` gjør den om til blått og gull uten å endre `style.css`
- `meny.js` – toppfeltet og menyknappen (felles for alle sidene)
- `i18n.js`, `lang-*.js` – språkvalg (norsk, engelsk, tysk, fransk, spansk). Språkvelgeren står i menyen på alle sidene,
  og valget huskes fra side til side. ÁLFR-siden har engelsk som standard, de andre norsk.
- `effects.js` – små animasjoner
- Besøksstatistikk: Umami Cloud (umami.is, EU, uten informasjonskapsler). Koden står nederst i `<head>` på alle sidene
  og teller bare på marianne.no (`data-domains`), ikke ved lokal testing. Nye sider må få samme linje.
- Etter en endring i en CSS- eller JS-fil: bytt `?v=...` bak filnavnet i HTML-filene, så besøkende får den nye utgaven
- `images/`, `nye-bilder/`, `media/` – bilder, lyd og video
- `404.html` – «Fant ikke siden» (vises for alle adresser som ikke finnes; bruker derfor absolutte stier)
- `home/`, `contact/`, `author/`, `category/`, `prosjekter/`, `alfr-i-kipo-pa-askoy-lordag-19-sep/` – videresendinger
  fra adressene på den gamle WordPress-siden (før desember 2026) til de nye sidene
- `sitemap.xml` + `robots.txt` – liste over sidene til Google. Ny side = ny linje i `sitemap.xml`; oppdater `lastmod` ved større endringer
- `google29b66dfcefa32297.html` – bekrefter eierskapet i Google Search Console. Må ikke slettes
- `CNAME` – kobler siden til marianne.no
