# Portfolio Design Direction

Dit document is de compacte visuele referentie voor het portfolio. De volledige onderbouwing staat in `docs/superpowers/specs/2026-08-26-portfolio-design.md`.

## Kerngevoel

Clean + professioneel + premium + creatief + interactief + smooth.

De basis is clean cinematic. Editorial accenten zorgen voor herkenbaarheid zonder de projecten of bruikbaarheid te overschaduwen. Richtverhouding: 70% clean cinematic, 30% editorial character.

## Positionering

Digital Experience Designer & Developer, met branding en UX/UI-productdesign als primaire focus.

## Kleurrollen

| Rol | Token en kleurcode | Gebruik |
| --- | --- | --- |
| Basis | `--color-canvas: #f3f0e8` | Hoofdachtergrond en rustige contentsecties |
| Oppervlak | `--color-surface: #e7e3da` | Secundaire vlakken en rustige media-achtergronden |
| Tekst | `--color-ink: #11110f` | Hoofdtekst, navigatie en grafische structuur |
| Secundaire tekst | `--color-muted: #68645d` | Metadata en ondersteunende tekst |
| Accent | `--color-accent: #e44727` | Grote accenten, selectie en bijzondere hero- of projectmomenten |
| Toegankelijk accent | `--color-accent-strong: #9f2918` | Kleine accenttekst en focusindicatoren |
| Donker hoofdstuk | `--color-dark: #151412` | Cinematografische hoofdstukken en footer |
| Tekst op donker | `--color-on-dark: #f7f3eb` | Tekst en controles op donkere vlakken |

De goedgekeurde tekst-/oppervlakcombinaties zijn automatisch gecontroleerd op WCAG-contrast. `--color-accent` wordt niet gebruikt voor kleine tekst; daarvoor bestaat `--color-accent-strong`.

## Typografische rollen

- Geist Variable is de primaire sans-serif voor navigatie, headings en bodytekst.
- Instrument Serif is het editorial accent voor korte accenten, quotes en bijzondere woorden.
- Heroheadings blijven maximaal twee tot drie regels.
- Bodytekst blijft compact, rustig en goed scanbaar.
- Geen Inter.
- Geen goedkope meta-labels zoals `SECTION 01` of `QUESTION 05`.
- Geen overmatig gebruik van hoofdletters of letterspacing.

Beide fonts worden via Fontsource in de Vite-build opgenomen en lokaal vanaf de uiteindelijke website geladen. De browser laadt geen externe Google Fonts-request.

## Layout

- Veel ademruimte tussen hoofdsecties.
- Brede editorial typografie.
- Heldere gridbasis met gecontroleerde asymmetrie.
- Projectmedia krijgt visuele prioriteit.
- Geen lege bento-cellen of decoratieve kaarten zonder inhoud.
- Case studies zijn rustiger dan de homepage.

## 3D-motief

- Zachte organische stervorm.
- Subtiele S-curve als persoonlijke verwijzing.
- Afgeronde sculpturale geometrie.
- Langzame scrolltransformatie en zeer lichte cursorreactie.
- Vereenvoudigde variant op mobiel.
- Statische fallback zonder WebGL.

## Motion

- Motion is complementair en nooit blokkerend.
- Subtiele pagina-overgangen.
- Image reveals, lichte parallax en verfijnde hoverreacties.
- Maximaal één of twee pinned scrollmomenten op Home.
- Rustige case-study-animatie.
- `prefers-reduced-motion` wordt gerespecteerd.

## Vermijden

- Generieke SaaS-layouts.
- Typische AI-generated composities.
- Willekeurige gradients.
- Overmatig glassmorphism.
- Zinloze loaders, cursortrails of geluid.
- Animatie die tekst, navigatie of performance hindert.
- Een 3D-object dat belangrijker wordt dan het portfolio.

## Referentieprincipes

- Apple: gecontroleerde scroll storytelling en productfocus.
- Goats: cleane basis, sterke projectbeelden en vloeiende presentatie.
- Love + Money: editorial energie, typografie en compositie.
- Gustavo Batista en Broken Planet: beperkte inspiratie voor immersie en sfeer, niet voor navigatiecomplexiteit.
