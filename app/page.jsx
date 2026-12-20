'use client';
import { useState, useEffect } from 'react';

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
      en: 'An interactive prototype designed to make health knowledge more accessible through short learning units. It focuses on clear navigation, self-paced learning and an easy-to-understand overview of learning progress.',
      de: 'Ein interaktiver Prototyp, der Gesundheitswissen durch kurze Lerneinheiten leichter zugänglich machen soll. Im Mittelpunkt stehen eine verständliche Nutzerführung, selbstbestimmtes Lernen und ein übersichtlicher Lernfortschritt.',
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'UX/UI', 'Prototyping'],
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
      en: 'A digital journal designed to help people become more aware of their wellbeing. The interactive prototype combines short check-ins, personal reflection and mindfulness breaks – without performance pressure.',
      de: 'Ein digitales Journal, das Menschen dabei unterstützen soll, ihr Wohlbefinden bewusster wahrzunehmen. Der interaktive Prototyp verbindet kurze Check-ins, persönliche Reflexion und Achtsamkeitspausen – ohne Leistungsdruck.',
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'UX/UI', 'Prototyping'],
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
      en: 'An application designed to simplify everyday recipe discovery. Ingredients, cooking times and serving information are presented clearly to help users find recipes that suit their needs.',
      de: 'Eine Anwendung, die die Rezeptsuche im Alltag erleichtern soll. Zutaten, Zubereitungszeiten und Portionsangaben werden übersichtlich aufbereitet, damit Nutzer leichter passende Rezepte finden können.',
    },
    stack: ['React', 'JavaScript', 'REST API', 'CSS Modules'],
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
      en: 'A mobile-first application designed to help brands discover relevant creators. Developed from concept to design and implementation as my final project, and refined later on.',
      de: 'Eine Mobile-First-Anwendung, die Marken bei der Suche nach passenden Creatorn unterstützt. Von der Idee über das Design bis zur Entwicklung entstand sie als mein Abschlussprojekt und wurde später weiterentwickelt.',
    },
    stack: ['React', 'JavaScript', 'React Router', 'Styled Components', 'Adobe XD', 'UX/UI'],
    url: 'https://influencer-finder.vercel.app',
    repo: 'https://github.com/annidrumm/influencer-finder',
    style: 'influencer',
    coverWidth: 1338, coverHeight: 1175,
  },
];
const copy = {
  en: {
    skip: 'Skip to content', work: 'Work', about: 'About', contact: 'Contact',
    introLabel: 'Hi, I’m Anni Drumm.',
    intro: "I enjoy developing ideas further and turning them into something that helps people in everyday life. Today, my experience in nursing, design and software development comes together in product management for digital health applications.",
    explore: 'Explore my work', aboutLink: 'A little about me', location: 'Hamburg, Germany',
    projectsLabel: 'Selected work', projectsLead: 'Personal projects from my journey into digital products.',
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
                  <ul className="tags" aria-label={lang==='en'?'Technologies':'Technologien'}>{p.stack.map(s=><li key={s}>{s}</li>)}</ul>
                  <div className="project-actions">
                    <External className="button primary" href={p.url} label={p.name+' — '+t.demo+' ('+t.newTab+')'}>{t.demo}</External>
                    <External className="button secondary" href={p.repo} label={p.name+' — GitHub ('+t.newTab+')'}>{t.code}</External>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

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
