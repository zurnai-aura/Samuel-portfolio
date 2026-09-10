export const projects = [
  {
    slug: 'lumiere',
    year: null,
    disciplines: {
      en: ['UX/UI Product Design', 'Research'],
      nl: ['UX/UI-productdesign', 'Onderzoek']
    },
    featured: true,
    published: true,
    order: 1,
    caseStudy: {
      role: { en: 'UX/UI Product Designer', nl: 'UX/UI-productdesigner' },
      year: null,
      next: 'burberry-redesign'
    },
    href: '/projects/lumiere/',
    media: null,
    copy: {
      en: {
        title: 'Lumière Cinema App',
        summary: 'A cinema app concept developed from personas and user flows to a clickable high-fidelity prototype.',
        alt: 'Visual placeholder for the Lumière cinema app project',
        action: 'View case study'
      },
      nl: {
        title: 'Lumière Cinema App',
        summary: 'Een bioscoopappconcept uitgewerkt van persona’s en user flows tot een klikbaar high-fidelity prototype.',
        alt: 'Visuele placeholder voor het Lumière-bioscoopappproject',
        action: 'Bekijk case study'
      }
    }
  },
  {
    slug: 'burberry-redesign',
    year: null,
    disciplines: {
      en: ['Branding', 'Logo Design'],
      nl: ['Branding', 'Logo-ontwerp']
    },
    featured: true,
    published: true,
    order: 2,
    caseStudy: {
      role: { en: 'Brand Designer', nl: 'Brand designer' },
      year: null,
      next: 'token-platform'
    },
    href: '/projects/burberry-redesign/',
    media: {
      src: '/images/projects/burberry/trenchcoat-cutout.png',
      width: 1086,
      height: 1448
    },
    copy: {
      en: {
        title: 'Burberry Logo Redesign',
        summary: 'An exploratory identity redesign shaped through research, sketching, logo development and colour definition.',
        alt: 'Burberry redesign wordmark with a shield and spear monogram',
        action: 'View case study'
      },
      nl: {
        title: 'Burberry Logo Redesign',
        summary: 'Een verkennend identity redesign opgebouwd uit research, schetsen, logo-ontwikkeling en kleurdefinitie.',
        alt: 'Burberry-woordmerk met een monogram van een schild en lans',
        action: 'Bekijk case study'
      }
    }
  },
  {
    slug: 'token-platform',
    year: null,
    disciplines: {
      en: ['Full-stack Development', 'PHP'],
      nl: ['Full-stack development', 'PHP']
    },
    featured: false,
    published: true,
    order: 3,
    caseStudy: {
      role: { en: 'Full-stack Developer', nl: 'Full-stack developer' },
      year: null,
      next: 'lumiere'
    },
    href: '/projects/token-platform/',
    media: null,
    copy: {
      en: {
        title: 'Token Platform',
        summary: 'A PHP platform with secure accounts, database-backed authentication and token transfers between users.',
        alt: 'Visual placeholder for the PHP token platform project',
        action: 'View case study'
      },
      nl: {
        title: 'Token Platform',
        summary: 'Een PHP-platform met beveiligde accounts, database-authenticatie en tokenoverdrachten tussen gebruikers.',
        alt: 'Visuele placeholder voor het PHP-tokenplatformproject',
        action: 'Bekijk case study'
      }
    }
  },
  {
    slug: 'youtube-shorts',
    year: null,
    disciplines: {
      en: ['Video Editing', 'Content Design'],
      nl: ['Videomontage', 'Contentdesign']
    },
    featured: false,
    published: false,
    order: 4,
    caseStudy: null,
    href: '/projects/youtube-shorts/',
    media: null,
    copy: {
      en: {
        title: 'YouTube Shorts',
        summary: 'A selection of short-form edits focused on pacing, visual rhythm and audience attention.',
        alt: 'Visual placeholder for the YouTube Shorts editing project',
        action: 'View case study'
      },
      nl: {
        title: 'YouTube Shorts',
        summary: 'Een selectie short-form edits met focus op tempo, visueel ritme en publieksaandacht.',
        alt: 'Visuele placeholder voor het YouTube Shorts-montageproject',
        action: 'Bekijk case study'
      }
    }
  }
];
