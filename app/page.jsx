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
      "en": "A digital journal for needs-based reflection and everyday recovery. With Mindful Journal, I want to explore how digital tools can help people recognise what they need – without adding pressure to perform.",
      "de": "Ein digitales Journal für bedürfnisorientierte Selbstreflexion und Erholung im Alltag. Mit Mindful Journal möchte ich herausfinden, wie digitale Angebote Menschen dabei unterstützen können, eigene Bedürfnisse wahrzunehmen – ohne zusätzlichen Leistungsdruck."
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
      "intro": "Small moments for yourself – from checking in to understanding what you need.",
      "sections": [
        [
          "The challenge",
          "Everyday life often leaves little room to pause and notice our own needs. At the same time, digital wellbeing tools can create additional pressure through daily goals and streaks.\n\nI wanted to explore how a digital journal could make reflection easier without turning wellbeing into a task."
        ],
        [
          "Who it is for",
          "People who want to become more aware of their feelings, energy and needs, and are looking for an uncomplicated way to reflect at their own pace."
        ],
        [
          "What I want to find out",
          "Can a short check-in and optional reflection help people recognise what they need, including different ways to rest, without feeling additional pressure?"
        ],
        [
          "From idea to iteration",
          "Version 1.0 focused on mood and energy check-ins, journaling, a one-minute pause and a wellbeing overview.\n\nA yoga class that introduced me to the seven types of rest inspired me to look beyond sleep as the only response to tiredness. Version 2.0 adds a needs-based check-in, movement as a possible need, seven forms of rest and practical, optional ideas for everyday life. The emphasis shifts from simply recording how you feel to exploring what might help."
        ],
        [
          "Market exploration",
          "I reviewed publicly available information on seven direct and adjacent products, including mood trackers, guided journals and rest-focused tools. Quick check-ins and reflection prompts are established patterns; needs-based reflection and the seven types of rest already exist elsewhere.\n\nMy positioning hypothesis is to combine a short, flexible check-in with different forms of rest and a low-pressure experience. This exploratory research is not evidence of a unique market gap."
        ],
        [
          "What I prioritised",
          [
            "A three-step check-in for mood, energy and needs, with the option to skip questions.",
            "A journal with free notes, editing, filtering and swipe-to-delete with a confirmation.",
            "Seven forms of rest, each with a reflection question and two optional everyday ideas.",
            "Four additional themes: emotions, needs, boundaries and self-care.",
            "A flexible one-, two- or three-minute pause with optional sound and visible completion feedback.",
            "A descriptive 7- and 30-day review of recorded needs and reflections."
          ]
        ],
        [
          "Product decisions",
          "I deliberately left out scores, streaks, mandatory tasks and automated diagnoses. Movement can be a form of recovery for some people; users can choose their own needs rather than receive a prescribed answer.\n\nReflection questions can be read without writing anything. The review shows recorded information, not an assessment of someone's health or an explanation of its causes."
        ],
        [
          "What I refined",
          "During repeated prototype testing, I improved the back navigation, the distinction between skipping and cancelling, the journal filters, the timer and its feedback, and the behavior of text fields when the mobile keyboard is active.\n\nI replaced the original rose palette with a calm forest-green and cream design, simplified repetitive copy and made data labels clearer. Contrast calculations, semantic checks and automated functional checks covered 55 generated view and data-state snapshots; I also confirmed the sound and swipe-to-delete on my iPhone. Full device and screen-reader testing remains open."
        ],
        [
          "Next steps",
          {
            "lead": "In further exploratory user tests with about five participants, I would like to find out whether people:",
            "items": [
              "Can complete a check-in and understand how to skip a question.",
              "Recognise which forms of rest might suit their needs without treating suggestions as instructions.",
              "Understand the review without interpreting it as a diagnosis or score.",
              "Find the experience easy to use, including keyboard and assistive-technology navigation."
            ],
            "after": "Before use with real personal information, privacy and secure storage, further accessibility checks and a professional content review would be essential."
          }
        ],
        [
          "My contribution",
          "My own product idea, exploratory market research, problem definition, product concept, prioritisation, UX/UI decisions and iterative development of an AI-assisted prototype."
        ],
        [
          "About the prototype",
          "This portfolio prototype contains six fictional usage scenarios. Journal changes last only until reload or scenario change. It is not intended for sensitive personal data. The seven forms of rest are adapted from Saundra Dalton-Smith’s model. The content is for self-reflection, not medical advice.\n\nThe prototype has been reviewed and accepted by me; formal external user research has not yet been conducted."
        ]
      ]
    },
    "de": {
      "title": "Mindful Journal",
      "intro": "Kleine Momente für sich selbst – vom Check-in zum besseren Verständnis eigener Bedürfnisse.",
      "sections": [
        [
          "Die Herausforderung",
          "Im Alltag bleibt oft wenig Raum, um innezuhalten und die eigenen Bedürfnisse wahrzunehmen. Gleichzeitig können digitale Angebote durch tägliche Ziele und Erfolgsserien zusätzlichen Druck erzeugen.\n\nMich interessiert, wie ein digitales Journal Selbstreflexion erleichtern kann, ohne dass das eigene Wohlbefinden zur Aufgabe wird."
        ],
        [
          "Für wen?",
          "Menschen, die Gefühle, Energie und Bedürfnisse bewusster wahrnehmen möchten und sich eine unkomplizierte Möglichkeit zur Selbstreflexion im eigenen Tempo wünschen."
        ],
        [
          "Was ich herausfinden möchte",
          "Können ein kurzer Check-in und freiwillige Reflexionsfragen dabei unterstützen, eigene Bedürfnisse und unterschiedliche Formen der Erholung besser wahrzunehmen, ohne zusätzlichen Druck zu erzeugen?"
        ],
        [
          "Von der Idee zur Weiterentwicklung",
          "Version 1.0 konzentrierte sich auf Check-ins zu Stimmung und Energie, Journaleinträge, eine einminütige Pause und einen Rückblick.\n\nEin Yoga-Kurs mit einem Impuls zu den sieben Arten der Erholung regte mich dazu an, Müdigkeit nicht ausschließlich mit Schlaf in Verbindung zu bringen. Version 2.0 ergänzt einen bedürfnisorientierten Check-in, Bewegung als mögliches Bedürfnis, sieben Formen der Erholung und freiwillige alltagstaugliche Anregungen. Der Fokus verschiebt sich vom Festhalten des Befindens hin zur Frage, was einem guttun könnte."
        ],
        [
          "Markt- und Wettbewerbsanalyse",
          "Ich habe öffentlich verfügbare Informationen zu sieben direkten und angrenzenden Angeboten ausgewertet, darunter Stimmungstracker, geführte Journals und Angebote rund um Erholung. Kurze Check-ins und Reflexionsfragen sind etablierte Produktmuster; auch Bedürfnisse und die sieben Erholungsformen werden bereits in anderen Produkten aufgegriffen.\n\nMeine Positionierungshypothese verbindet einen kurzen, flexibel nutzbaren Check-in mit differenzierten Erholungsformen und einem druckfreien Nutzererlebnis. Diese explorative Recherche belegt keine Marktlücke."
        ],
        [
          "Was ich priorisiert habe",
          [
            "Einen dreistufigen Check-in zu Stimmung, Energie und Bedürfnissen mit der Möglichkeit, Fragen zu überspringen.",
            "Ein Journal mit freien Notizen, Bearbeiten, Filtern und Löschen per Wischgeste mit Bestätigung.",
            "Sieben Erholungsformen mit je einer Reflexionsfrage und zwei freiwilligen Alltagsimpulsen.",
            "Vier zusätzliche Themen: Emotionen, Bedürfnisse, Grenzen und Selbstfürsorge.",
            "Eine flexible Pause von einer, zwei oder drei Minuten mit optionalem Signalton und visuellem Abschluss.",
            "Einen deskriptiven Rückblick über 7 oder 30 Tage zu festgehaltenen Bedürfnissen und Reflexionen."
          ]
        ],
        [
          "Produktentscheidungen",
          "Auf Punkte, Erfolgsserien, verpflichtende Aufgaben und automatisierte Diagnosen habe ich bewusst verzichtet. Bewegung kann für manche Menschen erholsam sein; Nutzer wählen ihre Bedürfnisse selbst, statt eine vorgegebene Antwort zu erhalten.\n\nReflexionsfragen lassen sich auch ohne schriftlichen Eintrag nutzen. Der Rückblick zeigt dokumentierte Angaben und keine Bewertung des Gesundheitszustands oder Erklärung seiner Ursachen."
        ],
        [
          "Was ich weiterentwickelt habe",
          "Durch wiederholte Prototypentests habe ich unter anderem Zurück-Navigation, Überspringen und Abbrechen, Journalfilter, Timer und dessen Feedback sowie das Verhalten bei mobilen Texteingaben überarbeitet.\n\nAus der ursprünglichen Rosé-Farbwelt entstand ein ruhiges Design in Waldgrün und Creme. Ich habe redundante Texte reduziert und Daten verständlicher beschriftet. Kontrastberechnungen, semantische Prüfungen und automatisierte Funktionstests umfassten 55 erzeugte Ansichten und Datenzustände. Signalton und Wischgeste habe ich auf meinem iPhone bestätigt. Vollständige Geräte- und Screenreader-Tests stehen noch aus."
        ],
        [
          "Nächste Schritte",
          {
            "lead": "In weiteren explorativen Nutzertests mit etwa fünf Personen möchte ich herausfinden, ob Menschen:",
            "items": [
              "Den Check-in eigenständig durchführen und Fragen bewusst überspringen können.",
              "Passende Erholungsformen erkennen, ohne die Anregungen als Pflicht zu verstehen.",
              "Den Rückblick verstehen, ohne ihn als Diagnose oder Bewertung zu interpretieren.",
              "Die Anwendung auch mit Tastatur und assistiven Technologien gut nutzen können."
            ],
            "after": "Vor einer Nutzung mit echten persönlichen Daten wären Datenschutz und sichere Speicherung, weitere Barrierefreiheitstests sowie eine fachliche Inhaltsprüfung wesentlich."
          }
        ],
        [
          "Mein Beitrag",
          "Eigenständige Produktidee, explorative Marktanalyse, Problemdefinition, Produktkonzeption, Priorisierung, UX/UI-Entscheidungen und iterative Weiterentwicklung eines KI-gestützt umgesetzten Prototyps."
        ],
        [
          "Zum Prototyp",
          "Sechs fiktive Nutzungsszenarien ermöglichen das Ausprobieren der Anwendung. Änderungen bleiben bis zum Neuladen oder Szenariowechsel erhalten. Der Portfolio-Prototyp ist nicht für sensible persönliche Daten vorgesehen. Die sieben Formen der Erholung orientieren sich am Modell von Saundra Dalton-Smith und dienen der Selbstreflexion, nicht der medizinischen Beratung.\n\nDer Prototyp wurde von mir geprüft und abgenommen; formale externe Nutzerforschung steht noch aus."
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
