import { createI18n } from 'vue-i18n'

const savedLocale = window.localStorage.getItem('portfolio-locale')
const browserLocale = window.navigator.language.toLowerCase().startsWith('en') ? 'en' : 'nl'

export default createI18n({
  legacy: false,
  locale: savedLocale === 'en' || savedLocale === 'nl' ? savedLocale : browserLocale,
  fallbackLocale: 'nl',
  messages: {
    nl: {
      app: { title: "Kristof Moons {'|'} Portfolio", language: 'Taalkeuze', socials: 'Sociale profielen' },
      duck: {
        label: 'Rubberen eend, je debugbuddy',
        tips: [
          'Kwak! Leg me eens regel voor regel uit wat je code doet.',
          'Heb je al geprobeerd om het uit en weer aan te zetten?',
          'Op mijn vijver werkt het wel.',
          'Lees de foutmelding nog eens. Ja, helemaal.',
          'Het is altijd de cache. Behalve als het DNS is.',
          'Het is geen bug, het is een kwakteristiek.',
        ],
        party: 'KWAK! Je hebt de hele zwerm wakker gemaakt!',
      },
      nav: {
        home: 'Home', about: 'Over mij', skills: 'Vaardigheden', resume: 'Ervaring', projects: 'Projecten', contact: 'Contact',
        label: 'Navigatie', accessibility: 'Hoofdnavigatie', location: 'Duffel, België', email: 'Stuur een bericht', menu: 'Menu', close: 'Sluiten', scrollTop: 'Terug naar boven',
      },
      hero: {
        eyebrow: 'Portfolio', location: 'Duffel, België',
        introBefore: 'Ik ben', role: 'full-stack developer', introAfter: ' met ervaring in Vue, TypeScript en SQL. Ik zet ideeën graag om in software die werkt.',
        link: 'Bekijk mijn ervaring',
      },
      about: {
        eyebrow: 'Even voorstellen', title: 'Over mij',
        paragraphs: [
          'Ik ben een rustige en behulpzame softwareontwikkelaar met een grote nieuwsgierigheid naar technologie. Ik wil eerst begrijpen hoe een probleem in elkaar zit en bouw daarna een oplossing die werkt.',
          'Wat me het meest aanspreekt in softwareontwikkeling, is de uitdaging. Een lastig probleem oplossen na veel uitzoeken en experimenteren geeft me enorm veel voldoening. Zo blijf ik bijleren en groeien als ontwikkelaar.',
          'Naast het programmeren ben ik graag creatief bezig: ik speel gitaar, teken en game.',
        ],
        githubText: 'Bekijk mijn openbare projecten en code.', linkedinText: 'Lees meer over mijn werkervaring of stuur me een bericht.',
      },
      skills: {
        eyebrow: 'Waar ik mee werk', title: 'Vaardigheden',
        description: 'Technologieën die ik heb gebruikt tijdens mijn opleiding, stages en werk.',
        listLabel: 'Vaardigheden, horizontaal bladerbaar', previous: 'Vorige vaardigheden', next: 'Volgende vaardigheden',
        pagination: 'Vaardighedenpagina kiezen', page: 'Pagina {page}',
        groups: {
          web: 'Webbasis', frontend: 'Front-end frameworks', languages: 'Programmeertalen', typescript: 'TypeScript',
          backend: 'Back-end en queries', data: 'Databases en data', tools: 'Ontwikkeltools', crossPlatform: 'Cross-platform',
        },
      },
      resume: {
        summary: 'Opleiding en stages', professional: 'Werkervaring', degree: 'Graduaat Programmeren',
        education: 'Ik bouwde een stevige basis op in full-stack ontwikkeling met Java en JavaScript, en met frameworks zoals React en Spring. Daarnaast kreeg ik les in databases, netwerken, besturingssystemen en projectmanagement.',
        cv: 'Bekijk mijn cv', cvLabel: 'Volgende stap',
        peoplewareTitle: 'Stage back-end development', peoplewarePeriod: 'mrt 2023 – jun 2023',
        peopleware: 'Samen met een klasgenoot werkte ik aan PPW Applicants, een interne applicatie voor het beheer van sollicitanten die Google Sheets en Google Drive verving. Ik richtte me vooral op de back-end en leerde werken met C#. Onze mentor gaf feedback via code reviews.',
        xpTitle: 'Stage webontwikkeling', xpPeriod: 'nov 2022 – jan 2023',
        xp: 'Met twee andere studenten bouwde ik in React en Firebase aan een nieuwe versie van de applicatie waarmee XP Days conferenties organiseert. Ik leerde er hoe waardevol goed samenwerken is bij het ontwikkelen van software.',
        dad: 'DAD Th!nk Marketing', dadPeriod: 'jun 2024 – jan 2027', role: 'Full-stack developer',
        dadIntro: 'Ik werkte aan de verdere ontwikkeling en het onderhoud van Folome, een platform voor eventmanagement en marketingautomatisering.',
        dadWork: 'Ik ontwikkelde zelfstandig nieuwe functionaliteiten, verbeterde bestaande onderdelen en zette registratiewebsites voor klanten live.',
        highlights: 'Mijn belangrijkste werkzaamheden en resultaten:',
        bulletFrontend: 'Front-end- en back-endfunctionaliteiten binnen Folome ontwikkelen en onderhouden.',
        bulletTracking: 'Statistieken en tracking voor e-mailcampagnes implementeren.',
        bulletCampaigns: 'Functionaliteiten uitbreiden voor het versturen van EDM- en sms-campagnes.',
        bulletRegistration: 'Registratieplatformen op maat van klanten ontwikkelen en publiceren.',
        bulletData: 'Werken met databases, complexe queries en dataverwerking.',
        bulletIndependent: 'Zelfstandig ontwikkeltaken uitvoeren, met code reviews en begeleiding van een senior developer.',
        technologies: 'Technologieën:', technologyList: 'Vue 3, TypeScript, Prisma, Kysely, SQL en Docker.', nextTitle: 'Open voor nieuwe kansen',
      },
      projects: {
        eyebrow: 'Wat ik gemaakt heb', title: 'Projecten',
        description: 'Een selectie van eigen projecten en schoolprojecten. De code staat op GitHub.',
        screenshot: 'Schermafbeelding van {title}', technologies: 'Gebruikte technologieën', live: 'Bekijk live', code: 'Bekijk code',
        items: {
          wippen: {
            type: 'Eigen project',
            description: 'Vervangt pen en papier bij het kaartspel wippen. Je geeft per ronde in wie welke kaarten heeft, de app berekent de scores en toont het verloop in een grafiek. Het spel blijft bewaard in de browser.',
          },
          runner: {
            type: 'Eigen project',
            description: 'Een endless runner in puur JavaScript, zonder libraries. Met platformen, vijanden, eindbazen en power-ups, en besturing voor zowel toetsenbord als touchscreen.',
          },
          'taste-trail': {
            type: 'Schoolproject',
            description: 'Een receptenapp en mijn eerste project in Flutter. Je filtert recepten per categorie, bekijkt de bereiding met video en audio en voegt eigen recepten toe.',
          },
          repairaza: {
            type: 'Schoolproject',
            description: 'Een webapplicatie om oude spullen een tweede leven te geven. Bezoekers filteren items, maken een account aan en bewaren favorieten. Beheerders kunnen items toevoegen en aanpassen.',
          },
        },
      },
      contact: {
        eyebrow: 'Stuur gerust een bericht', title: 'Contact',
        description: 'Heb je een vraag, een project of een vacature? Laat het me weten, ik reageer zo snel mogelijk.',
        email: 'E-mail', phone: 'Telefoon', address: 'Adres', map: 'Kaart van Beekaardstraat 20 in Duffel',
        name: 'Naam', subject: 'Onderwerp', message: 'Bericht', send: 'Bericht versturen',
        sent: 'Je e-mailprogramma wordt geopend om je bericht te versturen.',
        subjectDefault: 'Contact via mijn portfolio', bodyName: 'Naam', bodyEmail: 'E-mail', bodyPhone: 'Telefoon',
      },
    },
    en: {
      app: { title: "Kristof Moons {'|'} Portfolio", language: 'Language', socials: 'Social profiles' },
      duck: {
        label: 'Rubber duck, your debugging buddy',
        tips: [
          'Quack! Explain your code to me, line by line.',
          'Have you tried turning it off and on again?',
          'Works on my pond.',
          'Read the error message again. Yes, all of it.',
          'It is always the cache. Unless it is DNS.',
          'If it looks like a bug and quacks like a bug, it is a feature.',
        ],
        party: 'QUACK! You woke up the whole flock!',
      },
      nav: {
        home: 'Home', about: 'About me', skills: 'Skills', resume: 'Experience', projects: 'Projects', contact: 'Contact',
        label: 'Navigation', accessibility: 'Main navigation', location: 'Duffel, Belgium', email: 'Send a message', menu: 'Menu', close: 'Close', scrollTop: 'Back to top',
      },
      hero: {
        eyebrow: 'Portfolio', location: 'Duffel, Belgium',
        introBefore: 'I am a', role: 'full-stack developer', introAfter: ' with experience in Vue, TypeScript, and SQL. I enjoy turning ideas into software that works.',
        link: 'View my experience',
      },
      about: {
        eyebrow: 'A little introduction', title: 'About me',
        paragraphs: [
          'I am a calm and helpful software developer with a strong curiosity about technology. I like to understand how a problem really works first, and then build a solution that holds up.',
          'What I enjoy most about software development is the challenge. Solving a tough problem after plenty of research and experimentation is very rewarding, and it keeps me learning and growing as a developer.',
          'Outside programming, I like to stay creative: I play guitar, draw, and game.',
        ],
        githubText: 'Explore my public projects and code.', linkedinText: 'Read more about my work experience or send me a message.',
      },
      skills: {
        eyebrow: 'What I work with', title: 'Skills',
        description: 'Technologies I have used during my studies, internships, and work.',
        listLabel: 'Skills, horizontally scrollable', previous: 'Previous skills', next: 'Next skills',
        pagination: 'Choose skills page', page: 'Page {page}',
        groups: {
          web: 'Web foundations', frontend: 'Front-end frameworks', languages: 'Programming languages', typescript: 'TypeScript',
          backend: 'Back end and queries', data: 'Databases and data', tools: 'Development tools', crossPlatform: 'Cross-platform',
        },
      },
      resume: {
        summary: 'Education and internships', professional: 'Work experience', degree: 'Associate degree in Programming',
        education: 'I built a solid foundation in full-stack development with Java and JavaScript, and with frameworks such as React and Spring. I also studied databases, networking, operating systems, and project management.',
        cv: 'View my CV', cvLabel: 'Next step',
        peoplewareTitle: 'Back-end development internship', peoplewarePeriod: 'Mar 2023 – Jun 2023',
        peopleware: 'Together with a classmate, I worked on PPW Applicants, an internal application for managing job applicants that replaced Google Sheets and Google Drive. I focused mainly on the back end and learned to work with C#. Our mentor gave feedback through code reviews.',
        xpTitle: 'Web development internship', xpPeriod: 'Nov 2022 – Jan 2023',
        xp: 'With two other students, I used React and Firebase to build a new version of the application XP Days uses to organize conferences. It taught me how valuable good collaboration is when building software.',
        dad: 'DAD Th!nk Marketing', dadPeriod: 'Jun 2024 – Jan 2027', role: 'Full-stack developer',
        dadIntro: 'I worked on the continued development and maintenance of Folome, an event management and marketing automation platform.',
        dadWork: 'I independently developed new features, improved existing functionality, and launched registration websites for clients.',
        highlights: 'Some of my key responsibilities and contributions:',
        bulletFrontend: 'Developing and maintaining front-end and back-end features in Folome.',
        bulletTracking: 'Implementing analytics and tracking for email campaigns.',
        bulletCampaigns: 'Expanding functionality for sending EDM and SMS campaigns.',
        bulletRegistration: 'Developing and publishing custom registration platforms for clients.',
        bulletData: 'Working with databases, complex queries, and data processing.',
        bulletIndependent: 'Working independently on development tasks, with code reviews and guidance from a senior developer.',
        technologies: 'Technologies:', technologyList: 'Vue 3, TypeScript, Prisma, Kysely, SQL, and Docker.', nextTitle: 'Open to new opportunities',
      },
      projects: {
        eyebrow: 'What I have built', title: 'Projects',
        description: 'A selection of personal and school projects. The code is on GitHub.',
        screenshot: 'Screenshot of {title}', technologies: 'Technologies used', live: 'View live', code: 'View code',
        items: {
          wippen: {
            type: 'Personal project',
            description: 'Replaces pen and paper for the Belgian card game wippen. You enter who holds which cards each round, and the app calculates the scores and charts how the game unfolds. Progress is saved in the browser.',
          },
          runner: {
            type: 'Personal project',
            description: 'An endless runner in plain JavaScript, without any libraries. It has platforms, enemies, bosses, and power-ups, with controls for both keyboard and touchscreen.',
          },
          'taste-trail': {
            type: 'School project',
            description: 'A recipe app and my first project in Flutter. You can filter recipes by category, follow the preparation with video and audio, and add your own recipes.',
          },
          repairaza: {
            type: 'School project',
            description: 'A web application for giving old belongings a second life. Visitors can filter items, create an account, and save favorites. Administrators can add and edit items.',
          },
        },
      },
      contact: {
        eyebrow: 'Feel free to get in touch', title: 'Contact',
        description: 'Have a question, a project, or a job opening? Let me know and I will get back to you as soon as possible.',
        email: 'Email', phone: 'Phone', address: 'Address', map: 'Map of Beekaardstraat 20 in Duffel',
        name: 'Name', subject: 'Subject', message: 'Message', send: 'Send message',
        sent: 'Your email app will open so you can send your message.',
        subjectDefault: 'Contact via my portfolio', bodyName: 'Name', bodyEmail: 'Email', bodyPhone: 'Phone',
      },
    },
  },
})