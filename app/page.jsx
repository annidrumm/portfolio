'use client';
import { useState, useEffect, useRef } from 'react';

const links = {
  "linkedin": "https://www.linkedin.com/in/annidrumm",
  "github": "https://github.com/annidrumm"
};

const projects = [
  {
    "name": "Health in Minutes",
    "cover": "/projects/health-in-minutes-v2-illustrated.webp",
    "coverWidth": 1341,
    "coverHeight": 1173,
    "alt": {
      "de": "Illustriertes Health-in-Minutes-Cover mit Alltagsempfehlungen, Lerninhalten und Petrol-Farbwelt",
      "en": "Illustrated Health in Minutes cover featuring everyday suggestions and learning topics in a soft petrol colour palette"
    },
    "type": {
      "en": "Digital Health · Product Concept & Prototyping",
      "de": "Digital Health · Produktkonzept & Prototyping"
    },
    "description": {
      "de": "Gesundheitswissen und kleine Impulse für den Alltag. Mit Health in Minutes möchte ich herausfinden, wie digitale Angebote Menschen dabei unterstützen können, sich eine gute gesundheitliche Basis aufzubauen – auch an Tagen, an denen wenig Zeit oder Energie zur Verfügung steht.",
      "en": "Health knowledge and small ideas for everyday life. With Health in Minutes, I want to explore how digital tools can help people build a foundation for their health – even on days when time or energy is limited."
    },
    "stack": [
      "Digital Health",
      "Health Literacy",
      "Product Management",
      "MVP",
      "UX/UI"
    ],
    "url": "https://health-in-minutes.vercel.app/",
    "repo": "https://github.com/annidrumm/health-in-minutes",
    "style": "health"
  },
  {
    "name": "Mindful Journal",
    "cover": "/projects/mindful-journal-v2-illustrated.webp",
    "coverWidth": 1344,
    "coverHeight": 1170,
    "alt": {
      "en": "Illustrated Mindful Journal 2.0 cover showing types of rest and a needs review in forest green",
      "de": "Illustriertes Mindful-Journal-2.0-Cover mit Erholungsformen und Bedürfnisrückblick in Waldgrün"
    },
    "type": {
      "en": "Digital Health · Product Concept & Prototyping",
      "de": "Digital Health · Produktkonzept & Prototyping"
    },
    "description": {
      "en": "Small moments to pause and reflect. With Mindful Journal, I want to explore how digital tools can help people become more aware of their own needs and discover what might help them in everyday life.",
      "de": "Kleine Momente zum Innehalten und zur Selbstreflexion. Mit Mindful Journal möchte ich herausfinden, wie digitale Angebote Menschen dabei unterstützen können, ihre Bedürfnisse bewusster wahrzunehmen und herauszufinden, was ihnen im Alltag guttun könnte."
    },
    "stack": [
      "Digital Health",
      "Mental Wellbeing",
      "Product Concept",
      "Accessibility",
      "UX/UI"
    ],
    "url": "https://my-mindful-journal.vercel.app/",
    "repo": "https://github.com/annidrumm/mindful-journal",
    "style": "journal"
  },
  {
    "name": "Recipe Search",
    "cover": "/projects/recipe-search-2026.webp",
    "alt": {
      "en": "Minimalist Recipe Search cover with three illustrated recipe cards showing cooking times and ingredient links",
      "de": "Minimalistisches Recipe-Search-Cover mit drei illustrierten Rezeptkarten, Zubereitungszeiten und Zutatenansicht"
    },
    "type": {
      "en": "Personal development project",
      "de": "Eigenes Entwicklungsprojekt"
    },
    "description": {
      "en": "A responsive web application that makes everyday recipe discovery easier. The project connects recipe data from an external API with a clear interface for ingredients, cooking times and servings.",
      "de": "Eine responsive Webanwendung, die die Rezeptsuche im Alltag erleichtert. Das Projekt verbindet Rezeptdaten aus einer externen API mit einer übersichtlichen Darstellung von Zutaten, Zubereitungszeiten und Portionsangaben."
    },
    "stack": [
      "Frontend Development",
      "React",
      "REST API",
      "Responsive Design"
    ],
    "url": "https://daily-recipe-search.vercel.app/",
    "repo": "https://github.com/annidrumm/recipe-api",
    "style": "recipe",
    "coverWidth": 1344,
    "coverHeight": 1170
  },
  {
    "name": "Influencer Finder",
    "cover": "/projects/influencer-finder-2026.webp",
    "alt": {
      "en": "Illustrated Influencer Finder cover with welcome and discover creator screens on a violet background",
      "de": "Illustriertes Influencer-Finder-Cover mit Start- und Creator-Suchansicht vor violettem Hintergrund"
    },
    "type": {
      "en": "Final project in software development · 2020",
      "de": "Abschlussprojekt Softwareentwicklung · 2020"
    },
    "description": {
      "en": "From the first idea through design to implementation: a mobile-first application that helps brands discover relevant creators. I developed it during my software development training and refined it later on.",
      "de": "Von der ersten Idee über das Design bis zur technischen Umsetzung: eine Mobile-First-Anwendung, die Marken bei der Suche nach passenden Creatorn unterstützt. Sie entstand während meiner Weiterbildung zur Softwareentwicklerin. Später habe ich sie weiterentwickelt."
    },
    "stack": [
      "Product Concept",
      "Frontend Development",
      "Mobile First",
      "UX/UI",
      "React",
      "Adobe XD"
    ],
    "url": "https://influencer-finder.vercel.app",
    "repo": "https://github.com/annidrumm/influencer-finder",
    "style": "influencer",
    "coverWidth": 1338,
    "coverHeight": 1175
  }
];

const caseStudies = {
  "health": {
    "en": {
      "title": "Health in Minutes",
      "intro": "Everyday health, in small, realistic steps.",
      "sections": [
        [
          "The challenge",
          "Many people know that movement, enough sleep and regular breaks are important for their health. The challenge is often putting that knowledge into practice in everyday life.\n\nHealth goals are often based on what we can achieve on days when we feel particularly motivated or full of energy. I’m more interested in how we can build a foundation for our health that remains realistic on busy or more difficult days."
        ],
        [
          "Who it is for",
          "People who want to be more mindful of their health, but don’t always have the time or find it difficult to put their intentions into practice."
        ],
        [
          "What I want to find out",
          "How can digital tools help people understand health better and make small changes that work for them in the long term?"
        ],
        [
          "From idea to iteration",
          "The original focus of Health in Minutes was on making health knowledge accessible through short, understandable lessons.\n\nAs I developed the product further, I began to ask how this knowledge could be applied in everyday life. This led to the idea of complementing the learning content with small activities based on the time people have available and their current situation."
        ],
        [
          "What I prioritised",
          [
            "Short lessons on sleep, stress and everyday movement.",
            "36 practical ideas tailored to different time windows and everyday situations.",
            "A direct connection between health knowledge and everyday action.",
            "The ability to save helpful ideas for later.",
            "A clear overview of learning progress and optional knowledge checks."
          ]
        ],
        [
          "Product decisions",
          "I wanted to make sure that the app itself wouldn’t become another task in everyday life.\n\nIn the first draft, users could select their current energy level in addition to the time available and their situation. I deliberately reduced these choices. Instead, users can discover a gentler activity when needed, without having to answer another question first.\n\nI deliberately left out points, daily performance goals and mandatory activities. Saving an idea does not mean that it needs to be completed."
        ],
        [
          "What I refined",
          "Through repeated testing of the interactive prototype, I refined navigation, course completion, recommendations and different usage states.\n\nIt was particularly important to me that users could decide for themselves whether they wanted to learn something, discover a small activity or take a break.\n\nI also refined the visual design step by step, with the aim of creating a calm, trustworthy and easy-to-understand interface."
        ],
        [
          "Next steps",
          {
            "lead": "In further user tests with three to four people, I would like to find out whether people:",
            "items": [
              "Can find a suitable activity independently and quickly.",
              "Find the recommendations helpful and practical in everyday life.",
              "Understand the connection between learning content and everyday action.",
              "Experience the app as supportive rather than as additional pressure."
            ],
            "after": "Before a real product launch, the health content would also need to be reviewed by qualified professionals."
          }
        ],
        [
          "My contribution",
          "My own product idea, problem definition, product concept, prioritisation, UX/UI and iterative development of an AI-assisted prototype."
        ],
        [
          "About the prototype",
          "The interactive demo uses fictional data to explore different usage states. So far, I have carried out my own prototype tests and automated functional checks. Qualitative user interviews are still planned.\n\nThe content is for health education and does not replace individual medical advice."
        ]
      ]
    },
    "de": {
      "title": "Health in Minutes",
      "intro": "Gesundheit im Alltag – in kleinen, realistischen Schritten.",
      "sections": [
        [
          "Die Herausforderung",
          "Viele Menschen wissen, dass Bewegung, ausreichend Schlaf oder regelmäßige Pausen wichtig für ihre Gesundheit sind. Die Herausforderung liegt häufig darin, dieses Wissen im Alltag umzusetzen.\n\nGesundheitliche Ziele orientieren sich oft daran, was wir an besonders motivierten oder energiereichen Tagen schaffen können. Mich interessiert vielmehr, wie wir uns eine gute gesundheitliche Basis aufbauen können, die auch an stressigen oder weniger guten Tagen realistisch bleibt."
        ],
        [
          "Für wen?",
          "Menschen, die sich bewusster mit ihrer Gesundheit beschäftigen möchten, sich im Alltag aber nicht immer die Zeit dafür nehmen können oder denen die Umsetzung schwerfällt."
        ],
        [
          "Was ich herausfinden möchte",
          "Wie können digitale Angebote Menschen dabei unterstützen, Gesundheitswissen besser zu verstehen und kleine, für sie passende Veränderungen langfristig in ihren Alltag zu integrieren?"
        ],
        [
          "Von der Idee zur Weiterentwicklung",
          "Der ursprüngliche Fokus von Health in Minutes lag auf der Vermittlung von Gesundheitswissen durch kurze, verständliche Lerneinheiten.\n\nBei der Weiterentwicklung habe ich mir zunehmend die Frage gestellt, wie dieses Wissen im Alltag angewendet werden kann. Daraus entstand die Idee, die Lerninhalte durch kleine Aktivitäten zu ergänzen, die sich an der verfügbaren Zeit und der jeweiligen Alltagssituation orientieren."
        ],
        [
          "Was ich priorisiert habe",
          [
            "Kurze Lerneinheiten zu Schlaf, Stress und Alltagsbewegung.",
            "36 alltagstaugliche Impulse, abgestimmt auf unterschiedliche Zeitfenster und Situationen.",
            "Eine direkte Verbindung zwischen Gesundheitswissen und praktischer Anwendung.",
            "Die Möglichkeit, hilfreiche Aktivitäten für später zu speichern.",
            "Einen übersichtlichen Lernfortschritt und freiwillige Wissensabfragen."
          ]
        ],
        [
          "Produktentscheidungen",
          "Mir war wichtig, dass die Anwendung nicht selbst zu einer weiteren Aufgabe im Alltag wird.\n\nIm ersten Entwurf konnten Nutzer neben der verfügbaren Zeit und ihrer Alltagssituation auch ihr aktuelles Energielevel auswählen. Diese Auswahl habe ich bewusst reduziert. Stattdessen können Nutzer bei Bedarf eine weniger anspruchsvolle Aktivität entdecken, ohne vorher eine zusätzliche Frage beantworten zu müssen.\n\nAuf Punktesysteme, tägliche Leistungsziele und verpflichtende Aktivitäten habe ich bewusst verzichtet. Auch das Speichern einer Aktivität bedeutet nicht, dass diese erledigt werden muss."
        ],
        [
          "Was ich weiterentwickelt habe",
          "Durch wiederholtes Testen des interaktiven Prototyps habe ich die Navigation, den Kursabschluss, die Empfehlungen und verschiedene Nutzungszustände weiterentwickelt.\n\nBesonders wichtig war mir, dass Nutzer jederzeit selbst entscheiden können, ob sie gerade etwas lernen, eine kleine Aktivität entdecken oder eine Pause machen möchten.\n\nAuch die visuelle Gestaltung wurde schrittweise weiterentwickelt. Das Ziel war eine ruhige, vertrauensvolle und gut verständliche Benutzeroberfläche."
        ],
        [
          "Nächste Schritte",
          {
            "lead": "In weiteren Nutzertests mit drei bis vier Personen möchte ich herausfinden, ob Menschen:",
            "items": [
              "Eigenständig und schnell eine passende Aktivität finden.",
              "Die Empfehlungen als hilfreich und alltagstauglich empfinden.",
              "Den Zusammenhang zwischen Lerninhalten und praktischer Umsetzung verstehen.",
              "Die Anwendung als unterstützend und nicht als zusätzlichen Leistungsdruck wahrnehmen."
            ],
            "after": "Vor einem realen Produktstart wäre außerdem eine fachliche Prüfung der Gesundheitsinhalte wichtig."
          }
        ],
        [
          "Mein Beitrag",
          "Eigenständige Produktidee, Problemdefinition, Produktkonzeption, Priorisierung, UX/UI und iterative Weiterentwicklung eines KI-gestützt umgesetzten Prototyps."
        ],
        [
          "Zum Prototyp",
          "Die interaktive Demo ermöglicht es, unterschiedliche Nutzungszustände anhand fiktiver Daten auszuprobieren. Bisher erfolgten eigene Prototypentests und automatisierte Funktionstests. Qualitative Nutzerinterviews stehen noch aus.\n\nDie Inhalte dienen der Gesundheitsbildung und ersetzen keine individuelle medizinische Beratung."
        ]
      ]
    }
  },
  "journal": {
    "en": {
      "title": "Mindful Journal",
      "intro": "Small moments for yourself – noticing what you need.",
      "sections": [
        [
          "The challenge",
          "When we feel tired, sleep is often the first thing that comes to mind. But sometimes what we are looking for is a break from noise, a little movement, time alone or time with other people.\n\nI’m interested in how digital tools can help people pay more attention to what they need in everyday life. At the same time, I want to avoid making their wellbeing another thing they feel they have to work on."
        ],
        [
          "Who it is for",
          "People who would like to take a little more time for themselves but don’t always know what would help them in that moment."
        ],
        [
          "What I want to find out",
          "How can a digital journal help people move from noticing how they feel to better understanding what might help them, at a pace that feels right for them?"
        ],
        [
          "From idea to iteration",
          "My first concept focused on noticing mood and energy through a short check-in and keeping personal reflections in a journal.\n\nDuring a yoga class, I came across the idea of seven types of rest. I found it particularly interesting that rest does not always mean doing less or sleeping. For some people, movement is a way to unwind.\n\nThis prompted me to ask a new product question: Rather than only recording how someone feels, how could the journal also help them explore what they might need? That became the starting point for version 2.0."
        ],
        [
          "Looking at other products",
          "As part of the development, I looked at seven existing offerings in journaling, emotional wellbeing and rest. Short check-ins and guided reflection are already familiar approaches, and other products explore needs and rest as well.\n\nFor me, the interesting question was not how to add more features, but how to connect these ideas in an experience that feels uncomplicated and does not create pressure. I see that as a direction to explore further, not yet as a validated market opportunity."
        ],
        [
          "What I prioritised",
          [
            "A short check-in about feelings, energy and needs as an easy starting point.",
            "Seven forms of rest with reflection questions and small, optional ideas for everyday life.",
            "The freedom to explore other topics or write a journal entry without completing a check-in first.",
            "A flexible pause of one to three minutes that can also be used with sound.",
            "A simple review of what has been recorded over the last 7 or 30 days."
          ]
        ],
        [
          "Product decisions",
          "I wanted to keep the first check-in short, even as the product became more extensive. Instead of asking users to work through all seven forms of rest, I kept this part as a separate area that they can explore whenever they want. I also made movement an option alongside rest, and users can skip questions if they don’t have an answer.\n\nI intentionally left out daily goals, streaks and a scoring system. The suggestions are not tasks to complete, and the review shows what people recorded without interpreting their wellbeing for them."
        ],
        [
          "What I refined",
          "I worked through the prototype repeatedly from a user’s perspective. I refined the back navigation, the distinction between skipping and cancelling, and how easily someone can find, edit or remove a journal entry.\n\nI also made the pause more flexible and added an audible and visible end signal so users can close their eyes if they want to. I checked the sound and swipe-to-delete on my iPhone. Alongside the interaction changes, I refined the language, colour contrasts and the visual design, with the aim of making the app clear and calm."
        ],
        [
          "Next steps",
          {
            "lead": "In further user tests with about five people, I would like to find out whether people:",
            "items": [
              "Can decide for themselves how they want to use the journal without needing guidance.",
              "Find the different forms of rest understandable and helpful in everyday life.",
              "Understand the review and use it to reflect without feeling evaluated.",
              "Experience the application as supportive rather than as another obligation."
            ],
            "after": "Before use with real personal information, I would place particular importance on data protection, secure storage, further accessibility testing and a professional review of the content."
          }
        ],
        [
          "My contribution",
          "My own product idea, exploratory market research, problem definition, product concept, prioritisation, UX/UI and iterative development of an AI-assisted prototype."
        ],
        [
          "About the prototype",
          "The interactive demo uses six fictional data scenarios. Changes reset on reload or scenario change. So far, I have carried out my own prototype tests and automated functional checks, including checks of 55 generated views and data states. External user interviews and full accessibility testing are still planned.\n\nThe seven forms of rest draw on Saundra Dalton-Smith’s model. The content is for self-reflection, not individual medical advice. The prototype is not intended for sensitive personal information."
        ]
      ]
    },
    "de": {
      "title": "Mindful Journal",
      "intro": "Kleine Momente für sich selbst – um eigene Bedürfnisse bewusster wahrzunehmen.",
      "sections": [
        [
          "Die Herausforderung",
          "Wenn wir müde sind, denken wir häufig zuerst an Schlaf. Manchmal wünschen wir uns aber eher Abstand von Geräuschen, ein wenig Bewegung, Zeit für uns oder den Austausch mit anderen.\n\nMich interessiert, wie digitale Angebote Menschen dabei unterstützen können, im Alltag bewusster wahrzunehmen, was sie gerade brauchen. Gleichzeitig möchte ich vermeiden, dass die Beschäftigung mit dem eigenen Wohlbefinden zu einer weiteren Aufgabe wird."
        ],
        [
          "Für wen?",
          "Menschen, die sich im Alltag gerne etwas mehr Zeit für sich selbst nehmen möchten, aber nicht immer wissen, was ihnen in diesem Moment guttun könnte."
        ],
        [
          "Was ich herausfinden möchte",
          "Wie kann ein digitales Journal Menschen dabei unterstützen, nicht nur wahrzunehmen, wie es ihnen geht, sondern auch besser zu verstehen, was sie brauchen – in ihrem eigenen Tempo?"
        ],
        [
          "Von der Idee zur Weiterentwicklung",
          "Bei meiner ersten Produktidee ging es vor allem darum, die eigene Stimmung und Energie durch einen kurzen Check-in wahrzunehmen und Gedanken in einem Journal festzuhalten.\n\nIn einem Yoga-Kurs habe ich die sieben Arten der Erholung kennengelernt. Besonders interessant fand ich den Gedanken, dass Erholung nicht immer bedeutet, weniger zu tun oder zu schlafen. Für manche Menschen kann auch Bewegung eine Möglichkeit sein, abzuschalten.\n\nDadurch stellte sich für mich eine neue Produktfrage: Wie kann das Journal Menschen nicht nur dabei unterstützen, ihr Befinden festzuhalten, sondern auch herauszufinden, was sie gerade brauchen? Daraus entstand die Idee für Version 2.0."
        ],
        [
          "Blick auf andere Angebote",
          "Im Zuge der Weiterentwicklung habe ich mir sieben bestehende Angebote aus den Bereichen Journaling, Wohlbefinden und Erholung anhand ihrer öffentlich verfügbaren Informationen angeschaut. Kurze Check-ins und geführte Reflexionsfragen sind bereits etablierte Ansätze. Auch Bedürfnisse und unterschiedliche Formen der Erholung werden in anderen Produkten aufgegriffen.\n\nFür mich war deshalb weniger die Frage, wie ich möglichst viele weitere Funktionen ergänzen kann, sondern wie sich diese Ansätze sinnvoll miteinander verbinden lassen, ohne die Anwendung komplizierter zu machen oder Druck aufzubauen. Ob diese Ausrichtung für Nutzer einen Mehrwert bietet, möchte ich in weiteren Tests herausfinden."
        ],
        [
          "Was ich priorisiert habe",
          [
            "Einen kurzen Check-in zu Stimmung, Energie und Bedürfnissen als unkomplizierten Einstieg.",
            "Sieben Formen der Erholung mit Reflexionsfragen und kleinen, freiwilligen Impulsen für den Alltag.",
            "Die Möglichkeit, weitere Themen zu entdecken oder direkt etwas im Journal festzuhalten, ohne vorher einen Check-in durchführen zu müssen.",
            "Eine flexible Pause von einer bis drei Minuten mit optionalem Signalton.",
            "Einen übersichtlichen Rückblick auf die festgehaltenen Bedürfnisse und Reflexionen der letzten 7 oder 30 Tage."
          ]
        ],
        [
          "Produktentscheidungen",
          "Mir war wichtig, dass der Check-in auch mit dem erweiterten Produktumfang kurz bleibt. Statt alle sieben Erholungsformen darin abzufragen, habe ich sie bewusst als eigenen Bereich gestaltet, den Nutzer bei Interesse erkunden können. Bewegung habe ich neben Ruhe als mögliches Bedürfnis ergänzt. Fragen können übersprungen werden, wenn man gerade keine Antwort darauf hat.\n\nAuf tägliche Ziele, Erfolgsserien und Punktesysteme habe ich bewusst verzichtet. Die Anregungen sollen keine Aufgaben sein, die erledigt werden müssen. Der Rückblick soll sichtbar machen, welche Bedürfnisse man im gewählten Zeitraum häufiger festgehalten hat, ohne das Wohlbefinden zu bewerten."
        ],
        [
          "Was ich weiterentwickelt habe",
          "Während der Prototypentwicklung habe ich die Anwendung immer wieder aus Nutzersicht ausprobiert. Dabei habe ich unter anderem die Zurück-Navigation, die Unterscheidung zwischen Überspringen und Abbrechen sowie das Wiederfinden, Bearbeiten und Löschen von Journaleinträgen überarbeitet.\n\nAuch die kleine Pause habe ich flexibler gestaltet und um ein akustisches und visuelles Feedback ergänzt, damit Nutzer bei Bedarf auch die Augen schließen können. Den Signalton und die Wischgeste habe ich auf meinem iPhone getestet. Parallel dazu habe ich die Texte, Farbkontraste und das visuelle Design weiterentwickelt. Ziel war eine ruhige und gut verständliche Benutzeroberfläche."
        ],
        [
          "Nächste Schritte",
          {
            "lead": "In weiteren Nutzertests mit etwa fünf Personen möchte ich herausfinden, ob Menschen:",
            "items": [
              "Eigenständig entscheiden können, wie sie das Journal gerade nutzen möchten.",
              "Die unterschiedlichen Erholungsformen verstehen und als hilfreich für ihren Alltag empfinden.",
              "Den Rückblick für ihre Selbstreflexion nutzen können, ohne sich dadurch bewertet zu fühlen.",
              "Die Anwendung als unterstützend und nicht als zusätzliche Verpflichtung erleben."
            ],
            "after": "Vor einer Nutzung mit echten persönlichen Daten wären mir insbesondere Datenschutz, sichere Speicherung, weitere Barrierefreiheitstests und eine fachliche Prüfung der Inhalte wichtig."
          }
        ],
        [
          "Mein Beitrag",
          "Eigenständige Produktidee, explorative Marktanalyse, Problemdefinition, Produktkonzeption, Priorisierung, UX/UI und iterative Weiterentwicklung eines KI-gestützt umgesetzten Prototyps."
        ],
        [
          "Zum Prototyp",
          "Die interaktive Demo ermöglicht es, sechs unterschiedliche Nutzungszustände anhand fiktiver Daten auszuprobieren. Änderungen gehen beim Neuladen oder Szenariowechsel verloren. Bisher erfolgten eigene Prototypentests und automatisierte Funktionstests, darunter Prüfungen von 55 erzeugten Ansichten und Datenzuständen. Externe Nutzerinterviews und eine vollständige Barrierefreiheitsprüfung stehen noch aus.\n\nDie sieben Erholungsformen orientieren sich am Modell von Saundra Dalton-Smith. Die Inhalte dienen der Selbstreflexion und ersetzen keine individuelle medizinische Beratung. Der Prototyp ist nicht für sensible persönliche Daten vorgesehen."
        ]
      ]
    }
  }
};

const copy = {
  "en": {
    "skip": "Skip to content",
    "work": "Work",
    "about": "About",
    "contact": "Contact",
    "introLabel": "Hi, I’m Anni Drumm.",
    "intro": "I enjoy developing ideas further and turning them into something that helps people in everyday life. Today, I work in product and project management for digital health applications, bringing together my experience in nursing, design and software development.",
    "explore": "Explore my work",
    "aboutLink": "A little about me",
    "location": "Hamburg, Germany",
    "projectsLabel": "Selected work",
    "projectsLead": "My own product ideas, developed from the initial concept to a digital prototype.",
    "caseLabel": "Case study",
    "closeCase": "Close case study",
    "caseType": "Personal product concept",
    "demo": "Live demo",
    "code": "GitHub",
    "newTab": "opens in a new tab",
    "aboutTitle": "A little about me.",
    "aboutLead": "My career began with people, not technology.",
    "aboutParagraphs": [
      "In nursing and later in international customer service and quality assurance, I learned to listen and understand people's different needs.",
      "Communications consulting introduced me to the digital world. My interest in creative design and curiosity about technology eventually led me into web design and frontend development.",
      "Today, I work in product and project management in digital health, helping to shape and improve digital health products. My background helps me bring different perspectives together and look at digital solutions not only from a professional and technical point of view, but also from the perspective of the people who use them.",
      "I find it exciting to see the new possibilities that technological developments and AI are opening up. I’m interested not only in what’s technically possible, but above all in what is genuinely useful and meaningful for people."
    ],
    "strengths": [
      "Empathy",
      "Curiosity",
      "Creativity",
      "Technology"
    ],
    "contactTitle": "Let’s connect.",
    "contactText": "I’m always curious to exchange ideas about digital health, thoughtful design and technology.",
    "copyright": "Anni Drumm",
    "language": "Choose language",
    "earlier": "Earlier projects"
  },
  "de": {
    "skip": "Zum Inhalt springen",
    "work": "Projekte",
    "about": "Über mich",
    "contact": "Kontakt",
    "introLabel": "Hi, ich bin Anni Drumm.",
    "intro": "Ich mag es, Ideen weiterzudenken und daraus etwas zu entwickeln, das Menschen im Alltag hilft. Heute arbeite ich im Produkt- und Projektmanagement für digitale Gesundheitsanwendungen und bringe dabei meine Erfahrungen aus der Pflege, dem Design und der Softwareentwicklung zusammen.",
    "explore": "Meine Projekte ansehen",
    "aboutLink": "Ein bisschen über mich",
    "location": "Hamburg, Deutschland",
    "projectsLabel": "Ausgewählte Projekte",
    "projectsLead": "Eigene Produktideen, die ich vom ersten Gedanken bis zum digitalen Prototyp weiterentwickle.",
    "caseLabel": "Case Study",
    "closeCase": "Case Study schließen",
    "caseType": "Persönliches Produktkonzept",
    "demo": "Live-Demo",
    "code": "GitHub",
    "newTab": "öffnet sich in einem neuen Tab",
    "aboutTitle": "Ein bisschen über mich.",
    "aboutLead": "Mein beruflicher Weg begann mit Menschen, nicht mit Technologie.",
    "aboutParagraphs": [
      "In der Gesundheits- und Krankenpflege und später im internationalen Kundenservice und in der Qualitätssicherung habe ich gelernt, zuzuhören und die unterschiedlichen Bedürfnisse von Menschen zu verstehen.",
      "Über die Kommunikationsberatung entdeckte ich die digitale Welt für mich. Mein Interesse an kreativer Gestaltung und meine Neugier für Technologie führten mich schließlich ins Webdesign und in die Frontend-Entwicklung.",
      "Heute arbeite ich im Produkt- und Projektmanagement im Bereich Digital Health und gestalte die Weiterentwicklung digitaler Gesundheitsprodukte mit. Dabei hilft mir mein beruflicher Hintergrund, unterschiedliche Perspektiven miteinander zu verbinden und digitale Lösungen nicht nur aus fachlicher und technischer Sicht zu betrachten, sondern auch aus Sicht der Menschen, die sie nutzen.",
      "Ich finde es spannend, welche neuen Möglichkeiten durch technologische Entwicklungen und KI entstehen. Dabei interessiert mich nicht nur, was technisch möglich ist, sondern vor allem, was für Menschen wirklich sinnvoll und hilfreich ist."
    ],
    "strengths": [
      "Empathie",
      "Neugier",
      "Kreativität",
      "Technologie"
    ],
    "contactTitle": "Lass uns austauschen.",
    "contactText": "Ich freue mich über den Austausch zu Digital Health, durchdachtem Design und Technologie.",
    "copyright": "Anni Drumm",
    "language": "Sprache wählen",
    "earlier": "Weitere Projekte"
  }
};

function External({href, children, className='', label}) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>{children}</a>;
}

function Paragraphs({text}) {
  return text.split('\n\n').map((paragraph, i) => <p key={i}>{paragraph}</p>);
}

function CaseBody({body}) {
  if (Array.isArray(body)) return <ul>{body.map(item => <li key={item}>{item}</li>)}</ul>;
  if (typeof body === 'object') return <>
    <Paragraphs text={body.lead} />
    <ul>{body.items.map(item => <li key={item}>{item}</li>)}</ul>
    <Paragraphs text={body.after} />
  </>;
  return <Paragraphs text={body} />;
}

export default function Portfolio() {
  const [lang, setLang] = useState('en');
  const [activeCase, setActiveCase] = useState(null);
  const caseDialog = useRef(null);
  const caseTitle = useRef(null);
  const caseScroll = useRef(null);
  const caseTrigger = useRef(null);
  function openCase(key, trigger) {
    caseTrigger.current = trigger;
    setActiveCase(key);
  }
  useEffect(() => {
    if (activeCase && caseDialog.current && !caseDialog.current.open) {
      caseDialog.current.showModal();
      if (caseScroll.current) caseScroll.current.scrollTop = 0;
      caseTitle.current?.focus({ preventScroll: true });
    }
  }, [activeCase]);
  function closeCase() {
    setActiveCase(null);
    caseTrigger.current?.focus({ preventScroll: true });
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
  const renderProjects = items => items.map(p => (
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
                    {caseStudies[p.style] && <button type="button" className="button primary" aria-haspopup="dialog" aria-label={p.name+' — '+t.caseLabel} onClick={e=>openCase(p.style,e.currentTarget)}>{t.caseLabel}</button>}
                    <External className={'button '+(caseStudies[p.style]?'secondary':'primary')} href={p.url} label={p.name+' — '+t.demo+' ('+t.newTab+')'}>{t.demo}</External>
                    <External className="button secondary" href={p.repo} label={p.name+' — GitHub ('+t.newTab+')'}>{t.code}</External>

                  </div>
                </div>
              </article>

  ));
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
            <div className="hero-keywords" lang="en">
              <span className="keyword-group">
                <span>Product &amp; Project Management</span>
                <span className="small-separator" aria-hidden="true">·</span>
                <span>Digital Health</span>
              </span>
              <span className="keyword-group">
                <span>UX/UI Design</span>
                <span className="small-separator" aria-hidden="true">·</span>
                <span>Frontend Development</span>
              </span>
            </div>
          </div>
        </section>

        <section id="work" className="wrap work-section">
          <div className="section-heading">
            <h2>{t.projectsLabel}<span>.</span></h2>
            <p>{t.projectsLead}</p>
          </div>
          <div className="projects">{renderProjects(projects.slice(0,2))}</div>
          <h2 className="earlier-heading">{t.earlier}.</h2>
          <div className="projects earlier-projects">{renderProjects(projects.slice(2))}</div>
        </section>

        <dialog ref={caseDialog} className={'case-dialog '+(activeCase||'')} aria-labelledby="case-study-title" onClose={closeCase} onClick={e=>{if(e.target===e.currentTarget)caseDialog.current?.close();}}>
          <div className="case-dialog-inner">
            <div className="case-toolbar">
              <p className="project-type">{t.caseType} · {t.caseLabel}</p>
              <button type="button" className="case-close" aria-label={t.closeCase} onClick={()=>caseDialog.current?.close()}>×</button>
            </div>
            <div className="case-scroll" ref={caseScroll}>
              <div className="case-header">
                <h2 id="case-study-title" ref={caseTitle} tabIndex={-1}>{activeStudy?.title || t.caseLabel}</h2>
                {activeStudy && <p className="case-intro">{activeStudy.intro}</p>}
              </div>
              {activeStudy && <div className="case-content">
              {activeStudy.sections.map(([heading,body],i)=><section className={'case-section'+(i===activeStudy.sections.length-1?' case-scope':'')} key={heading}>
                <h3>{heading}</h3>
                <CaseBody body={body} />
                {activeCase==='health' && i===3 && <>
                  <div className="health-comparison">
                    <figure><img src="/projects/health-in-minutes-2026.webp" alt={lang==='de'?'Illustriertes Cover der ersten Version':'Illustrated cover of the first version'} width={1341} height={1173} loading="lazy" /><figcaption><strong>1.0</strong> · {lang==='de'?'Gesundheitswissen':'Health knowledge'}</figcaption></figure>
                    <figure><img src="/projects/health-in-minutes-v2-illustrated.webp" alt={lang==='de'?'Illustriertes Cover der zweiten Version mit praktischen Impulsen':'Illustrated cover of the second version with practical ideas'} width={1341} height={1173} loading="lazy" /><figcaption><strong>2.0</strong> · {lang==='de'?'Wissen & Umsetzung':'Knowledge & action'}</figcaption></figure>
                  </div>
                  <p className="comparison-note">{lang==='de'?'Illustrative Projektcover, keine Screenshots.':'Illustrative project covers, not screenshots.'}</p>
                </>}

                {activeCase==='journal' && i===3 && <>
                  <div className="health-comparison">
                    <figure><img src="/projects/mindful-journal-2026.webp" alt={lang==='de'?'Illustriertes Cover der ersten Version mit Check-in und Verlauf':'Illustrated cover of the first version with check-in and overview'} width={1344} height={1170} loading="lazy" /><figcaption><strong>1.0</strong> · {lang==='de'?'Check-in & Reflexion':'Check-in & reflection'}</figcaption></figure>
                    <figure><img src="/projects/mindful-journal-v2-illustrated.webp" alt={lang==='de'?'Illustriertes Cover der zweiten Version mit Erholungsformen und Bedürfnisrückblick':'Illustrated cover of the second version with rest types and a needs review'} width={1344} height={1170} loading="lazy" /><figcaption><strong>2.0</strong> · {lang==='de'?'Bedürfnisse & Erholung':'Needs & recovery'}</figcaption></figure>
                  </div>
                  <p className="comparison-note">{lang==='de'?'Illustrative Projektcover, keine Screenshots.':'Illustrative project covers, not screenshots.'}</p>
                </>}

                {i===activeStudy.sections.length-1 && <ul className="case-tech" aria-label={lang==='en'?'Technologies':'Technologien'}>{['HTML', 'CSS', 'JavaScript'].map(tech=><li key={tech}>{tech}</li>)}</ul>}
              </section>)}
              <div className="case-actions">
                <External className="button primary" href={projects.find(p=>p.style===activeCase).url}>{t.demo}</External>
                <External className="button secondary" href={projects.find(p=>p.style===activeCase).repo}>{t.code}</External>
              </div>
              </div>}
            </div>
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
