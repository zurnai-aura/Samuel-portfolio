# Portfolio Design Specification

## 1. Doel

Het portfolio presenteert Samuel Marquez Castro als Digital Experience Designer & Developer, met branding en UX/UI-productdesign als primaire focus en development als onderscheidende aanvullende vaardigheid.

De website moet bruikbaar zijn voor leerkrachten, bedrijven en recruiters. Het resultaat moet professioneel, creatief en visueel sterk zijn zonder aan helderheid, performance of toegankelijkheid in te boeten.

## 2. Ontwerpprincipes

- Clean, professioneel, premium, creatief, interactief en smooth.
- Projecten en aantoonbaar proces staan centraal.
- Animatie ondersteunt hiërarchie, navigatie en storytelling.
- Geen generieke portfolio-template, SaaS-uitstraling of herkenbare AI-esthetiek.
- Geen willekeurige gradients, overmatig glassmorphism of decoratieve effecten zonder functie.
- De ervaring blijft direct begrijpelijk voor recruiters.
- Mobile, tablet en desktop zijn gelijkwaardige gebruikscontexten.

## 3. Doelgroepen en positionering

### Primaire doelgroepen

- Recruiters en bedrijven die zoeken naar branding- en UX/UI-profielen.
- Potentiële opdrachtgevers en creatieve samenwerkingspartners.
- Leerkrachten die proces, vakkennis en technische uitvoering beoordelen.

### Positionering

Samuel wordt gepresenteerd als een hybride ontwerper en developer die digitale ervaringen kan onderzoeken, ontwerpen en technisch realiseren. Branding en UX/UI voeren inhoudelijk de boventoon. Full-stack en frontendwerk bewijzen technische breedte.

## 4. Informatiearchitectuur

### Home

- Compacte, premium navigatie.
- Heldere positionering en korte introductie.
- Organisch 3D-object als herkenbaar visueel motief.
- Flexibele selectie van featured projecten.
- Korte profielintroductie.
- Duidelijke contact-CTA.

### Work

- Overzicht van alle gepubliceerde projecten.
- Featured projecten verschijnen eerst.
- Projectvolgorde en featured-status zijn via centrale projectdata aanpasbaar.
- Er komen aanvankelijk geen filters; bij vier projecten voegen die onvoldoende waarde toe.

### Case study

- Iedere hoofdcase krijgt een eigen pagina.
- Compacte projecten gebruiken dezelfde visuele taal maar hoeven niet iedere processectie te bevatten.
- Iedere case bevat navigatie naar een volgend relevant project.

### About

- Persoonlijke maar professionele introductie.
- Professioneel portret, uitsluitend op deze pagina.
- Opleiding, vaardigheden, werkwijze en interesses.
- Downloadbare cv zonder onnodige gevoelige persoonsgegevens.
- Alleen bestaande en relevante professionele profielen worden getoond.

### Contact

- Korte uitnodiging tot contact.
- Zichtbare e-maillink als primaire contactmethode.
- Relevante socialmedia-links.
- Een contactformulier valt buiten de eerste versie en kan later worden toegevoegd.

### Navigatie

- Work
- About
- Contact
- NL/EN
- Naam of monogram linkt naar Home.

## 5. Taalstrategie

- Engels is de standaardtaal voor het grootste professionele bereik.
- Nederlands is volledig beschikbaar.
- Wisselen van taal behoudt de huidige pagina en context.
- De taalkeuze wordt lokaal onthouden.
- Frans valt buiten de eerste versie, maar de contentarchitectuur maakt latere toevoeging mogelijk.

## 6. Projectstrategie

### Initiële projecten

- Lumière-app: uitgebreide UX/UI-case study.
- Burberry logo redesign: uitgebreide branding-case study.
- PHP-tokenplatform: compactere technische case, later uitbreidbaar.
- YouTube Shorts-kanaal: optionele compacte editing- en storytelling-case.

Deze selectie en hiërarchie zijn niet permanent. Ieder project krijgt instelbare publicatie-, featured- en volgordegegevens.

### Case-studyverhaal

1. Projectintroductie met titel, discipline, jaar en hoofdvisual.
2. Uitdaging, persoonlijke rol en resultaat.
3. Context en probleemstelling.
4. Research en belangrijkste inzichten.
5. Proces, waaronder flows, schetsen, wireframes en iteraties waar relevant.
6. Visuele uitwerking en onderbouwde ontwerpbeslissingen.
7. Prototype of eindresultaat.
8. Reflectie: lessen, beperkingen en mogelijke verbeteringen.
9. Volgend relevant project.

Alle claims blijven controleerbaar. Er worden geen fictieve statistieken, resultaten of bijdragen toegevoegd.

## 7. Visuele richting

De gekozen richting is clean cinematic met editorial accenten, in een verhouding van ongeveer 70/30.

- Warme lichte basis met veel ademruimte.
- Bijna zwarte tekst en doelgerichte donkere hoofdstukken.
- Warm vermiljoen als primaire accentkleur.
- Grote, brede typografie met headings van maximaal twee tot drie regels.
- Moderne sans-serif voor de basis.
- Een beperkt editorial serif-accent voor quotes en bijzondere woorden.
- Projectmedia en inhoud behouden voorrang op decoratie.
- Composities mogen asymmetrisch of editorial zijn wanneer de leesvolgorde helder blijft.

De definitieve fontfamilies worden vóór implementatie gekozen door enkele realistische combinaties met portfolio-inhoud te vergelijken. Dit is een afzonderlijke ontwerpbeslissing; de rollen, hiërarchie en typografische beperkingen staan al vast.

## 8. 3D-concept

Het centrale 3D-object is een zachte, organische stervorm die subtiel een S-curve suggereert.

- Afgeronde, sculpturale vorm zonder standaard vijfpuntige ster.
- Rustige materiaalreflecties; geen overdreven metallic of glossy effect.
- Langzame scrollgestuurde transformaties.
- Zeer beperkte cursorreactie op apparaten met een nauwkeurige pointer.
- Geen voortdurende aanwezigheid op iedere pagina.
- Vereenvoudigde mobiele variant.
- Statische of lichte fallback wanneer WebGL ontbreekt.

## 9. Motion-systeem

- Smooth scroll zonder traag of zweverig gevoel.
- Subtiele pagina-overgangen.
- Gerichte image reveals en schaalanimaties.
- Lichte parallax bij geschikte projectmedia.
- Eén of twee pinned scrollmomenten op de homepage.
- Verfijnde hoverreacties voor links en projectkaarten.
- Rustigere motion op case-study-pagina's.
- Vereenvoudigde effecten op tablet en mobiel.
- `prefers-reduced-motion` wordt volledig gerespecteerd.

Permanente cursortrails, zinloze loaders, geluid en animaties die content blokkeren zijn uitgesloten.

## 10. Technische architectuur

- Statische multi-page website.
- Semantische HTML.
- Modulaire CSS.
- Vanilla JavaScript met ES-modules.
- Vite voor lokale ontwikkeling en productiebuild.
- GSAP en ScrollTrigger voor doelgerichte animatie.
- Three.js uitsluitend voor het centrale 3D-object.
- Geen PHP of database in de eerste versie.
- Geen React, TypeScript of ander frontendframework.

Projectinformatie en vertalingen worden centraal beheerd. JavaScriptmodules krijgen afgebakende verantwoordelijkheden voor navigatie, taal, projectdata, pagina-overgangen, scrollanimaties, 3D en gebruikersvoorkeuren.

## 11. Responsive gedrag en toegankelijkheid

- Mobile-first responsive opbouw.
- Volwaardige layouts voor mobiel, tablet en desktop.
- Toetsenbordbediening en duidelijke focusstijlen.
- Correcte landmarks, headingstructuur en alternatieve teksten.
- Voldoende kleurcontrast in lichte en donkere secties.
- Geen essentiële informatie die alleen via hover beschikbaar is.
- Touchdoelen krijgen voldoende grootte en tussenruimte.
- De inhoud blijft bruikbaar zonder WebGL en bij verminderde motion.

## 12. Performance en SEO

- Afbeeldingen worden passend geschaald en modern gecomprimeerd.
- Niet-kritieke media worden lazy-loaded.
- 3D en zware animatiecode worden alleen geladen waar nodig.
- Layout shifts worden voorkomen door vaste media-afmetingen en gereserveerde ruimte.
- Iedere pagina krijgt een unieke titel en beschrijving.
- Open Graph-data en deelafbeeldingen worden per hoofdcase voorzien.
- De productiebuild wordt gecontroleerd op fouten, performance en assetgrootte.

## 13. Foutafhandeling en fallbacks

- Ontbrekende media veroorzaken geen gebroken layout.
- Ontbrekende vertalingen vallen gecontroleerd terug op Engels.
- Zonder JavaScript blijven de kerninhoud en links toegankelijk waar praktisch mogelijk.
- Zonder WebGL verschijnt een visueel passend statisch alternatief.
- Animatiefouten mogen navigatie en content nooit blokkeren.

## 14. Validatie

- Controle op representatieve mobiele, tablet- en desktopformaten.
- Toetsenbord- en focuscontrole.
- Reduced-motion-controle.
- Buildcontrole met Vite.
- Controle van interne links en taalwisseling.
- Lighthouse- of gelijkwaardige performancecontrole.
- Eindaudit met web-design-guidelines.
- Relevante auditproblemen worden opgelost vóór oplevering.

## 15. Uitvoeringsvolgorde

1. Projectbasis, `.gitignore`, Vite en mappenstructuur.
2. Design tokens, definitieve typografie, kleuren en responsive grid.
3. Navigatie, footer, taalstructuur en gedeelde patronen.
4. Homepage zonder zware motion.
5. Work-, About- en Contact-pagina's.
6. Herbruikbare case-study-structuur.
7. Projectinhoud en media.
8. GSAP-motion en pagina-overgangen.
9. Three.js-object en fallbacks.
10. Responsive, accessibility, performance en browser-QA.
11. Eindaudit en correctieronde.

## 16. Git-werkwijze

- `.agents/`, `skills-lock.json`, `node_modules/`, `dist/`, lokale brainstormbestanden en andere lokale tooling worden niet gecommit.
- Voor ieder commitmoment krijgt de gebruiker eerst een overzicht van de wijzigingen en een voorgestelde commit message.
- Committen gebeurt uitsluitend na expliciete toestemming.
- Pushen gebeurt uitsluitend na expliciete toestemming.
