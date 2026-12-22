'use client';
import { useState, useEffect, useRef } from 'react';

const links = {
  linkedin: 'https://www.linkedin.com/in/annidrumm',
  github: 'https://github.com/annidrumm',
};
const projects = [
  {
    name: 'Health in Minutes',
    cover: '/projects/health-in-minutes-2026.webp',
    coverWidth: 1341, coverHeight: 1173,
    alt: { en: 'Illustrated Health in Minutes cover with health learning topics and personal learning progress on a dusty blue background', de: 'Illustriertes Health-in-Minutes-Cover mit Gesundheitsthemen und persönlichem Lernfortschritt auf staubblauem Hintergrund' },
    type: { en: 'Digital Health · Product Concept & Prototyping', de: 'Digital Health · Produktkonzept & Prototyping' },
    description: {
      en: 'Health knowledge in small, everyday learning units. The interactive prototype makes it easier to explore health topics at your own pace, with clear navigation and a simple overview of learning progress.',
      de: 'Gesundheitswissen in kleinen, alltagstauglichen Lerneinheiten. Der interaktive Prototyp lädt dazu ein, Gesundheitsthemen im eigenen Tempo zu entdecken – mit klarer Navigation und einem übersichtlichen Lernfortschritt.',
    },
    stack: ['Digital Health', 'Product Concept', 'Health Literacy', 'UX/UI', 'Prototyping'],
    url: 'https://health-in-minutes.vercel.app/',
    repo: 'https://github.com/annidrumm/health-in-minutes',
    style: 'health',
  },
  {
    name: 'Mindful Journal',
    cover: '/projects/mindful-journal-2026.webp',
    coverWidth: 1344, coverHeight: 1170,
    alt: { en: 'Illustrated Mindful Journal cover showing a mood and energy check-in and wellbeing insights on a rose background', de: 'Illustriertes Mindful-Journal-Cover mit Stimmungs- und Energie-Check-in und Verlauf des Wohlbefindens auf roséfarbenem Hintergrund' },
    type: { en: 'Digital Health · Product Concept & Prototyping', de: 'Digital Health · Produktkonzept & Prototyping' },
    description: {
      en: 'A digital journal for taking a moment for yourself. Short check-ins, personal reflection and mindfulness breaks encourage greater awareness of everyday wellbeing – without performance pressure.',
      de: 'Ein digitales Journal für kleine Auszeiten im Alltag. Kurze Check-ins, persönliche Reflexion und Achtsamkeitspausen laden dazu ein, das eigene Wohlbefinden bewusster wahrzunehmen – ganz ohne Leistungsdruck.',
    },
    stack: ['Digital Health', 'Wellbeing', 'Product Concept', 'UX/UI', 'Prototyping'],
    url: 'https://my-mindful-journal.vercel.app/',
    repo: 'https://github.com/annidrumm/mindful-journal',
    style: 'journal',
  },
  {
    name: 'Recipe Search',
    cover: '/projects/recipe-search-2026.webp',
    alt: { en: 'Minimalist Recipe Search cover with three illustrated recipe cards showing cooking times and ingredient links', de: 'Minimalistisches Recipe-Search-Cover mit drei illustrierten Rezeptkarten, Zubereitungszeiten und Zutatenansicht' },
    type: { en: 'Personal development project', de: 'Eigenes Entwicklungsprojekt' },
    description: {
      en: 'A responsive web application that makes everyday recipe discovery easier. The project connects recipe data from an external API with a clear interface for ingredients, cooking times and servings.',
      de: 'Eine responsive Webanwendung, die die Rezeptsuche im Alltag erleichtert. Das Projekt verbindet Rezeptdaten aus einer externen API mit einer übersichtlichen Darstellung von Zutaten, Zubereitungszeiten und Portionsangaben.',
    },
    stack: ['Frontend Development', 'React', 'REST API', 'Responsive Design'],
    url: 'https://daily-recipe-search.vercel.app/',
    repo: 'https://github.com/annidrumm/recipe-api',
    style: 'recipe',
    coverWidth: 1344, coverHeight: 1170,
  },
  {
    name: 'Influencer Finder',
    cover: '/projects/influencer-finder-2026.webp',
    alt: { en: 'Illustrated Influencer Finder cover with welcome and discover creator screens on a violet background', de: 'Illustriertes Influencer-Finder-Cover mit Start- und Creator-Suchansicht vor violettem Hintergrund' },
    type: { en: 'Final project · 2020', de: 'Abschlussprojekt · 2020' },
    description: {
      en: 'From the first idea through design to implementation: a mobile-first application that helps brands discover relevant creators. Originally developed as my final project and refined later on.',
      de: 'Von der ersten Idee über das Design bis zur technischen Umsetzung: eine Mobile-First-Anwendung, die Marken bei der Suche nach passenden Creatorn unterstützt. Sie entstand als mein Abschlussprojekt und wurde später weiterentwickelt.',
    },
    stack: ['Product Concept', 'Mobile First', 'UX/UI', 'React', 'Adobe XD'],
    url: 'https://influencer-finder.vercel.app',
    repo: 'https://github.com/annidrumm/influencer-finder',
    style: 'influencer',
    coverWidth: 1338, coverHeight: 1175,
  },
];
const caseStudies = {
  "health": {
    "en": {
      "title": "Health in Minutes",
      "intro": "Making health knowledge easier to explore, one small learning step at a time.",
      "sections": [
        [
          "The challenge",
          "Health information can feel overwhelming. I wanted to explore how short, clearly structured learning units might make it easier to get started."
        ],
        [
          "Who it is for",
          "People who want to understand everyday health topics in their own time, without committing to a lengthy course."
        ],
        [
          "What I prioritised",
          [
            "Short lessons on sleep, stress and everyday movement",
            "Optional knowledge checks",
            "A clear overview of learning progress",
            "Three demo states: getting started, in progress and completed"
          ]
        ],
        [
          "Product decisions",
          "I kept the scope focused on learning and orientation rather than adding social features or a points system. In the prototype, I refined the navigation, course library and progress indicators to make different learning states understandable."
        ],
        [
          "What I would explore next",
          "Test whether people can find and start a lesson without guidance, understand the content and return to it later. Completion, perceived clarity and qualitative feedback could guide the next iteration."
        ],
        [
          "Prototype & scope",
          "Personal, interactive prototype using HTML, CSS and JavaScript. All progress data is fictional and session-only. No individual medical advice. No external user research or measured outcomes are claimed."
        ]
      ]
    },
    "de": {
      "title": "Health in Minutes",
      "intro": "Gesundheitswissen verständlich entdecken – in kleinen Schritten.",
      "sections": [
        [
          "Die Herausforderung",
          "Gesundheitsinformationen können schnell unübersichtlich werden. Ich wollte herausfinden, wie kurze, klar strukturierte Lerneinheiten den Einstieg erleichtern könnten."
        ],
        [
          "Für wen?",
          "Menschen, die sich im eigenen Tempo mit Gesundheitsthemen beschäftigen möchten, ohne einen umfangreichen Kurs absolvieren zu müssen."
        ],
        [
          "Was ich priorisiert habe",
          [
            "Kurze Lerneinheiten zu Schlaf, Stress und Alltagsbewegung",
            "Optionale Wissensabfragen",
            "Eine klare Übersicht des Lernfortschritts",
            "Drei Demo-Zustände: Einstieg, laufende und abgeschlossene Kurse"
          ]
        ],
        [
          "Produktentscheidungen",
          "Ich habe den Umfang auf Lernen und Orientierung fokussiert, statt soziale Funktionen oder ein Punktesystem zu ergänzen. Im Prototyp habe ich Navigation, Kursübersicht und Fortschrittsanzeigen weiterentwickelt, um die unterschiedlichen Lernzustände verständlich zu machen."
        ],
        [
          "Was ich als Nächstes untersuchen würde",
          "Können Menschen eine Lerneinheit eigenständig finden, die Inhalte verstehen und später weiterlernen? Abschlussraten, wahrgenommene Verständlichkeit und qualitatives Feedback könnten die nächste Iteration unterstützen."
        ],
        [
          "Prototyp & Grenzen",
          "Persönliches, interaktives Projekt mit HTML, CSS und JavaScript. Fortschrittsdaten sind fiktiv und nur innerhalb der Sitzung verfügbar. Keine individuelle medizinische Beratung. Es werden keine externen Nutzertests oder gemessenen Ergebnisse behauptet."
        ]
      ]
    }
  },
  "journal": {
    "en": {
      "title": "Mindful Journal",
      "intro": "A quiet space for everyday reflection – without pressure to perform.",
      "sections": [
        [
          "The challenge",
          "Daily life can leave little room for reflection. I wanted to explore a simple digital experience that encourages people to notice how they feel."
        ],
        [
          "Who it is for",
          "People curious about their everyday wellbeing who want a low-effort way to pause and reflect."
        ],
        [
          "What I prioritised",
          [
            "Short mood and energy check-ins",
            "Personal journal entries and reflection",
            "A one-minute mindfulness pause",
            "A simple overview of wellbeing over time"
          ]
        ],
        [
          "Product decisions",
          "Rather than scores or streaks, I focused on reflection and a calm interface. Three demo states show how the experience changes from a welcoming empty state to initial entries and a longer-term overview."
        ],
        [
          "What I would explore next",
          "Find out whether the first check-in is easy to understand and whether the overview supports reflection without creating pressure. Before a real launch, explore privacy, data minimisation and secure handling of personal information."
        ],
        [
          "Prototype & scope",
          "Personal, interactive prototype using HTML, CSS and JavaScript. All demo data is fictional; changes last only for the session and reset when switching scenarios. No external user research or measured outcomes are claimed."
        ]
      ]
    },
    "de": {
      "title": "Mindful Journal",
      "intro": "Ein ruhiger Ort für kleine Momente der Selbstreflexion – ohne Leistungsdruck.",
      "sections": [
        [
          "Die Herausforderung",
          "Im Alltag bleibt oft wenig Raum für Selbstreflexion. Ich wollte erkunden, wie ein einfaches digitales Angebot Menschen dazu einladen kann, ihr Wohlbefinden bewusster wahrzunehmen."
        ],
        [
          "Für wen?",
          "Menschen, die neugierig auf ihr eigenes Wohlbefinden sind und unkompliziert innehalten und reflektieren möchten."
        ],
        [
          "Was ich priorisiert habe",
          [
            "Kurze Check-ins zu Stimmung und Energie",
            "Persönliche Journaleinträge und Reflexion",
            "Eine einminütige Achtsamkeitspause",
            "Eine einfache Übersicht des Wohlbefindens im Zeitverlauf"
          ]
        ],
        [
          "Produktentscheidungen",
          "Statt Punktesystemen oder Erfolgsserien stehen Selbstreflexion und eine ruhige Nutzeroberfläche im Mittelpunkt. Drei Demo-Zustände zeigen den Übergang vom Einstieg über erste Einträge bis zu einer längerfristigen Übersicht."
        ],
        [
          "Was ich als Nächstes untersuchen würde",
          "Ist der erste Check-in verständlich? Unterstützt die Übersicht bei der Reflexion, ohne zusätzlichen Druck aufzubauen? Vor einem realen Produktstart wären Datenschutz, Datensparsamkeit und der sichere Umgang mit persönlichen Informationen zu klären."
        ],
        [
          "Prototyp & Grenzen",
          "Persönliches, interaktives Projekt mit HTML, CSS und JavaScript. Alle Demo-Daten sind fiktiv; Änderungen gelten nur für die Sitzung und werden beim Wechsel des Szenarios zurückgesetzt. Es werden keine externen Nutzertests oder gemessenen Ergebnisse behauptet."
        ]
      ]
    }
  }
};
const copy = {
  en: {
    skip: 'Skip to content', work: 'Work', about: 'About', contact: 'Contact',
    introLabel: 'Hi, I’m Anni Drumm.',
    intro: "I enjoy developing ideas further and turning them into something that helps people in everyday life. Today, my experience in nursing, design and software development comes together in product management for digital health applications.",
    explore: 'Explore my work', aboutLink: 'A little about me', location: 'Hamburg, Germany',
    projectsLabel: 'Selected work', projectsLead: 'Personal projects from my journey into digital products.',
    focusTitle: 'My focus', focusText: 'At HEK, I work on the development of digital health products, including member services, the electronic patient record (ePA) and the TI messenger. I enjoy finding a balance between what people need, technical possibilities and regulatory requirements.', focusTags: ['Product & Project Management', 'Digital Services', 'ePA & TI Messenger', 'Requirements'], caseLabel: 'Case study', closeCase: 'Close case study', caseType: 'Personal product concept',
    demo: 'Live demo', code: 'GitHub', newTab: 'opens in a new tab',
    aboutTitle: 'A little about me.',
    aboutLead: 'My career began with people, not technology.',
    aboutParagraphs: ["In nursing and later in international customer service and quality assurance, I learned to listen and understand people's different needs.", "Communications consulting introduced me to the digital world. My interest in creative design and curiosity about technology eventually led me into web design and frontend development.", "Today, I bring those experiences together with project and product management in digital health, helping to shape and improve digital health products.", "I find it exciting to see the new possibilities that technological developments and AI are opening up. I’m interested not only in what’s technically possible, but above all in what is genuinely useful and meaningful for people."],
    strengths: ['Empathy', 'Curiosity', 'Creativity', 'Technology'],
    contactTitle: 'Let’s connect.',
    contactText: 'I’m always curious to exchange ideas about digital health, thoughtful design and technology.',
    copyright: 'Anni Drumm',
    language: 'Choose language',
  },
  de: {
    skip: 'Zum Inhalt springen', work: 'Projekte', about: 'Über mich', contact: 'Kontakt',
    introLabel: 'Hi, ich bin Anni Drumm.',
    intro: "Ich mag es, Ideen weiterzudenken und daraus etwas zu entwickeln, das Menschen im Alltag hilft. Im Produktmanagement für digitale Gesundheitsanwendungen kommen heute meine Erfahrungen aus der Pflege, dem Design und der Softwareentwicklung zusammen.",
    explore: 'Meine Projekte ansehen', aboutLink: 'Ein bisschen über mich', location: 'Hamburg, Deutschland',
    projectsLabel: 'Ausgewählte Projekte', projectsLead: 'Persönliche Projekte aus meinem Weg in die digitale Produktentwicklung.',
    focusTitle: 'Mein Fokus', focusText: 'Bei der HEK beschäftige ich mich mit der Weiterentwicklung digitaler Gesundheitsprodukte, darunter Versichertenservices, die elektronische Patientenakte (ePA) und der TI-Messenger. Mich interessiert, wie sich Nutzerbedürfnisse, technische Möglichkeiten und regulatorische Anforderungen miteinander verbinden lassen.', focusTags: ['Produkt- & Projektmanagement', 'Digitale Services', 'ePA & TI-Messenger', 'Anforderungen'], caseLabel: 'Case Study', closeCase: 'Case Study schließen', caseType: 'Persönliches Produktkonzept',
    demo: 'Live-Demo', code: 'GitHub', newTab: 'öffnet sich in einem neuen Tab',
    aboutTitle: 'Ein bisschen über mich.',
    aboutLead: 'Mein beruflicher Weg begann mit Menschen, nicht mit Technologie.',
    aboutParagraphs: ["In der Gesundheits- und Krankenpflege und später im internationalen Kundenservice und in der Qualitätssicherung habe ich gelernt, zuzuhören und die unterschiedlichen Bedürfnisse von Menschen zu verstehen.", "Über die Kommunikationsberatung entdeckte ich die digitale Welt für mich. Mein Interesse an kreativer Gestaltung und meine Neugier für Technologie führten mich schließlich ins Webdesign und in die Frontend-Entwicklung.", "Heute verbinde ich im Bereich Digital Health meine bisherigen Erfahrungen mit Projekt- und Produktmanagement und gestalte die Weiterentwicklung digitaler Gesundheitsprodukte mit.", "Ich finde es spannend, welche neuen Möglichkeiten durch technologische Entwicklungen und KI entstehen. Dabei interessiert mich nicht nur, was technisch möglich ist, sondern vor allem, was für Menschen wirklich sinnvoll und hilfreich ist."],
    strengths: ['Empathie', 'Neugier', 'Kreativität', 'Technologie'],
    contactTitle: 'Lass uns austauschen.',
    contactText: 'Ich freue mich über den Austausch zu Digital Health, durchdachtem Design und Technologie.',
    copyright: 'Anni Drumm',
    language: 'Sprache wählen',
  },
};

function External({href, children, className='', label}) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>{children}</a>;
}

export default function Portfolio() {
  const [lang, setLang] = useState('en');
  const [activeCase, setActiveCase] = useState(null);
  const caseDialog = useRef(null);
  function openCase(key) {
    setActiveCase(key);
    caseDialog.current?.showModal();
  }
  useEffect(() => {
    try {
      const saved = localStorage.getItem('anni-language');
      if (saved === 'de' || saved === 'en') setLang(saved);
    } catch {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  function changeLanguage(next) {
    setLang(next);
    try { localStorage.setItem('anni-language', next); } catch {}
  }
  const t = copy[lang];
  const activeStudy = activeCase ? caseStudies[activeCase][lang] : null;
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="site-header">
        <div className="header-inner wrap">
          <a className="wordmark" href="#top" aria-label="Anni Drumm">anni<span>.</span>drumm<span className="wordmark-end">.</span></a>
          <nav aria-label={lang === 'en' ? 'Main navigation' : 'Hauptnavigation'}>
            <a href="#work">{t.work}</a><a href="#about">{t.about}</a><a href="#contact">{t.contact}</a>
          </nav>
          <div className="language" role="group" aria-label={t.language}>
            <button type="button" lang="en" aria-pressed={lang==='en'} onClick={()=>changeLanguage('en')}>EN</button>
            <button type="button" lang="de" aria-pressed={lang==='de'} onClick={()=>changeLanguage('de')}>DE</button>
          </div>
        </div>
      </header>
      <main id="main">
        <section className="hero wrap" id="top">
          <div className="hero-copy">
            <p className="intro-label"><span className="little-line" aria-hidden="true"></span>{t.introLabel}</p>
            <p className="hero-location">
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
              {t.location}
            </p>
            <h1 lang="en">Nordic by nature.<br/><span>Digital by passion.</span></h1>
          </div>
          <div className="hero-aside">
            <p className="intro-text">{t.intro}</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">{t.explore}</a>
              <a className="text-link" href="#about">{t.aboutLink}</a>
            </div>
          </div>
          <div className="hero-bottom">
            <span className="hero-keywords" lang="en">
              <span>Digital Health</span>
              <span><span className="small-separator" aria-hidden="true">/</span>Project &amp; Product Management</span>
              <span><span className="small-separator" aria-hidden="true">/</span>UX/UI Design</span>
              <span><span className="small-separator" aria-hidden="true">/</span>Frontend Development</span>
            </span>
          </div>
        </section>

        <section className="wrap focus-section" aria-labelledby="focus-title">
          <div className="focus-card">
            <h2 id="focus-title">{t.focusTitle}<span>.</span></h2>
            <div className="focus-body">
              <p>{t.focusText}</p>
              <ul className="tags" aria-label={lang==='en'?'Areas of focus':'Schwerpunkte'}>{t.focusTags.map(s=><li key={s}>{s}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="work" className="wrap work-section">
          <div className="section-heading">
            <h2>{t.projectsLabel}<span>.</span></h2>
            <p>{t.projectsLead}</p>
          </div>
          <div className="projects">
            {projects.map(p => (
              <article className={'project '+p.style} key={p.name}>
                <External href={p.url} className="cover" label={p.name+' — '+t.demo+' ('+t.newTab+')'}>
                  {/* Portfolio covers remain whole and un-cropped. */}
                  <img src={p.cover} alt={p.alt[lang]} width={p.coverWidth} height={p.coverHeight} decoding="async" />
                </External>
                <div className="project-content">
                  <p className="project-type">{p.type[lang]}</p>
                  <h3>{p.name}</h3>
                  <p className="project-description">{p.description[lang]}</p>
                  <ul className="tags" aria-label={lang==='en'?'Project topics':'Projektschwerpunkte'}>{p.stack.map(s=><li key={s}>{s}</li>)}</ul>
                  <div className="project-actions">
                    <External className="button primary" href={p.url} label={p.name+' — '+t.demo+' ('+t.newTab+')'}>{t.demo}</External>
                    <External className="button secondary" href={p.repo} label={p.name+' — GitHub ('+t.newTab+')'}>{t.code}</External>
                    {caseStudies[p.style] && <button type="button" className="button secondary case-button" aria-haspopup="dialog" aria-label={p.name+' — '+t.caseLabel} onClick={()=>openCase(p.style)}>{t.caseLabel} <span aria-hidden="true">↗</span></button>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <dialog ref={caseDialog} className={'case-dialog '+(activeCase||'')} aria-labelledby="case-study-title" onClose={()=>setActiveCase(null)} onClick={e=>{if(e.target===e.currentTarget)caseDialog.current?.close();}}>
          <div className="case-dialog-inner">
            <div className="case-header">
              <div>
                <p className="project-type">{t.caseType} · {t.caseLabel}</p>
                <h2 id="case-study-title">{activeStudy?.title || t.caseLabel}</h2>
                {activeStudy && <p className="case-intro">{activeStudy.intro}</p>}
              </div>
              <button type="button" className="case-close" aria-label={t.closeCase} onClick={()=>caseDialog.current?.close()}>×</button>
            </div>
            {activeStudy && <div className="case-content">
              {activeStudy.sections.map(([heading,body],i)=><section className={'case-section'+(i===activeStudy.sections.length-1?' case-scope':'')} key={heading}>
                <h3>{heading}</h3>
                {Array.isArray(body)?<ul>{body.map(item=><li key={item}>{item}</li>)}</ul>:<p>{body}</p>}
              </section>)}
              <div className="case-actions">
                <External className="button primary" href={projects.find(p=>p.style===activeCase).url}>{t.demo}</External>
                <External className="button secondary" href={projects.find(p=>p.style===activeCase).repo}>{t.code}</External>
              </div>
            </div>}
          </div>
        </dialog>

        <section id="about" className="about-section wrap">
          <div className="about-card">
            <div className="about-heading">
              <h2>{t.aboutTitle}</h2>
              <p>{t.aboutLead}</p>
            </div>
            <div className="about-body">
              {t.aboutParagraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
              <ul className="strengths">{t.strengths.map(s=><li key={s}>{s}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap contact-inner">
            <div><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div>
            <div className="contact-links">
              <External href={links.linkedin} className="button light" label={'LinkedIn ('+t.newTab+')'}>LinkedIn</External>
              <External href={links.github} className="button ghost" label={'GitHub ('+t.newTab+')'}>GitHub</External>
            </div>
          </div>
          <footer className="wrap footer">
            <a className="wordmark" href="#top">anni<span>.</span>drumm<span className="wordmark-end">.</span></a>
            <p>© {t.copyright} <span>·</span> {t.location}</p>
          </footer>
        </section>
      </main>
    </>
  );
}
