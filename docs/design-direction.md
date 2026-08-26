# Portfolio Design Direction

Dit document is de compacte visuele referentie voor het portfolio. De volledige onderbouwing staat in `docs/superpowers/specs/2026-08-26-portfolio-design.md`.

## Kerngevoel

Clean + professioneel + premium + creatief + interactief + smooth.

De basis is clean cinematic. Editorial accenten zorgen voor herkenbaarheid zonder de projecten of bruikbaarheid te overschaduwen. Richtverhouding: 70% clean cinematic, 30% editorial character.

## Positionering

Digital Experience Designer & Developer, met branding en UX/UI-productdesign als primaire focus.

## Kleurrollen

| Rol | Voorlopige richting | Gebruik |
| --- | --- | --- |
| Basis | warm wit | Hoofdachtergrond en rustige contentsecties |
| Tekst | bijna zwart | Hoofdtekst, navigatie en grafische structuur |
| Accent | warm vermiljoen | Focus, interactieve states en enkele hero- of projectmomenten |
| Neutraal | zachte warme grijzen | Borders, metadata en secundaire vlakken |
| Contrast | bijna zwarte sectie | Gerichte cinematografische hoofdstukken en footer |

Exacte kleurcodes worden vóór implementatie op contrast, media en licht/donker gebruik getest en daarna hier vastgelegd.

## Typografische rollen

- Moderne, brede sans-serif voor navigatie, headings en bodytekst.
- Editorial serif uitsluitend voor korte accenten, quotes en bijzondere woorden.
- Heroheadings blijven maximaal twee tot drie regels.
- Bodytekst blijft compact, rustig en goed scanbaar.
- Geen Inter.
- Geen goedkope meta-labels zoals `SECTION 01` of `QUESTION 05`.
- Geen overmatig gebruik van hoofdletters of letterspacing.

De definitieve fontfamilies worden vóór implementatie gekozen via een vergelijking met echte portfolio-inhoud en daarna hier vastgelegd.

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
