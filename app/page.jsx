'use client';
import { useState, useEffect, useRef } from 'react';

const links = {
  "linkedin": "https://www.linkedin.com/in/annidrumm",
  "github": "https://github.com/annidrumm"
};

const projects = [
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
      "de": "Mich interessiert, wie Menschen besser erkennen können, was ihnen zur Erholung guttut. Mindful Journal verbindet dafür einen kurzen Check-in mit Reflexionsfragen und konkreten Ideen für den Alltag.",
      "en": "I’m interested in how people can better understand what helps them rest. Mindful Journal combines a short check-in with reflection questions and practical ideas for everyday life."
    },
    "stack": [
      "Digital Health",
      "Mental Wellbeing",
      "Product Discovery",
      "Product Management",
      "Accessibility",
      "UX/UI"
    ],
    "url": "https://my-mindful-journal.vercel.app/",
    "repo": "https://github.com/annidrumm/mindful-journal",
    "style": "journal"
  },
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
      "de": "Gesundheitswissen im Alltag umzusetzen, ist nicht immer einfach. Mit Health in Minutes wollte ich ausprobieren, wie kurze Lerneinheiten und kleine Aktivitäten Menschen dabei unterstützen können – auch an Tagen mit wenig Zeit oder Energie.",
      "en": "Putting health knowledge into practice in everyday life isn’t always easy. With Health in Minutes, I wanted to explore how short lessons and small activities can help people do this, even on days when time or energy is limited."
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
    "name": "Recipe Search",
    "cover": "/projects/recipe-search-2026.webp",
    "alt": {
      "en": "Minimalist Recipe Search cover with three illustrated recipe cards showing cooking times and ingredient links",
      "de": "Minimalistisches Recipe-Search-Cover mit drei illustrierten Rezeptkarten, Zubereitungszeiten und Zutatenansicht"
    },
    "type": {
      "en": "Product Discovery · Personal project",
      "de": "Product Discovery · Persönliches Projekt"
    },
    "description": {
      "de": "Wie finden Menschen möglichst unkompliziert ein passendes Rezept? Aus meiner ursprünglichen Rezeptsuche entstand die Frage, ob ein spielerischer Ansatz wirklich einen Mehrwert gegenüber der direkten Suche bietet.",
      "en": "How can people find a suitable recipe with as little effort as possible? My original recipe search led me to explore whether a more playful approach really adds value over direct search."
    },
    "stack": [
      "Product Discovery",
      "Prioritisation",
      "UX/UI",
      "React",
      "REST API"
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
      "en": "Product Concept & UX/UI",
      "de": "Produktkonzept & UX/UI"
    },
    "description": {
      "de": "Wie können Marken passende Creator finden und eine Auswahl für später zusammenstellen? Influencer Finder verbindet die Suche mit Filtern, Favoriten und einer eigenen Profilansicht.",
      "en": "How can brands find relevant creators and keep a shortlist for later? Influencer Finder combines search with filters, favourites and a personal profile."
    },
    "stack": [
      "Product Concept",
      "Product Management",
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
"recipe":{"de":{"title":"Recipe Search","intro":"Schnell ein passendes Rezept finden – oder sich inspirieren lassen?","status":"Interaktiver Prototyp 1.1 · Discovery-Konzept","sections":[["Ausgangspunkt","Recipe Search entstand 2020 als kleines Frontend-Projekt, mit dem ich mich mit der Nutzung einer externen API in React beschäftigt habe. 2026 habe ich die Anwendung KI-gestützt weiterentwickelt, die Rezeptdatenquelle gewechselt und das Design überarbeitet. Die ursprüngliche Idee blieb dabei erhalten."],["Was ich herausfinden wollte","Bei der Weiterentwicklung habe ich mir die Frage gestellt, ob Menschen nicht nur gezielt nach Rezepten suchen, sondern sich auch von passenden Vorschlägen inspirieren lassen möchten."],["Eine alternative Idee","In einem ersten visuellen Entwurf können Nutzer ihre Vorlieben festlegen, passende Rezepte einzeln durchstöbern und interessante Ideen per Wischgeste oder Button speichern. Gespeicherte Rezepte sind in einer Sammlung verfügbar und können bei Bedarf wieder in den Rezeptstapel zurückgelegt werden."],["Meine Produktentscheidung","Je länger ich mich mit der Idee beschäftigt habe, desto mehr habe ich mich gefragt, welchen Mehrwert sie im Vergleich zur bestehenden Suche bietet. Wer bereits weiß, wonach er sucht, kommt mit einem einzigen Suchfeld direkt zu mehreren Rezepten. Eine Vorauswahl und das Durchblättern einzelner Karten würden diesen Weg verlängern.\n\nDeshalb habe ich mich vorerst bewusst gegen die Umsetzung entschieden. Für Menschen, die noch nicht wissen, was sie kochen möchten, könnte der Ansatz trotzdem interessant sein. Ich würde ihn zunächst als optionale Ergänzung zur Suche betrachten, nicht als Ersatz."],["Nächste Schritte","Falls ich die Idee weiterverfolge, würde ich zunächst mit ein bis drei Personen ausprobieren, in welchen Situationen sie lieber suchen oder stöbern. Entscheidend wäre für mich, ob sie schneller oder einfacher ein Rezept finden, das sie tatsächlich kochen möchten. Bei einer Weiterentwicklung mit echten Nutzungsdaten ließe sich das zusätzlich anhand der Suchwege und der Zeit bis zur Rezeptauswahl untersuchen."],["Mein Beitrag","Eigenständige Entwicklung, Produktreflexion, UX/UI-Konzept und Priorisierung einer möglichen Weiterentwicklung."],["Zum Prototyp","Die Live-Demo zeigt die bestehende Rezeptsuche in Version 1.1. Der Discovery-Entwurf ist eine visuelle Konzeptstudie und wurde nicht implementiert oder mit Nutzern validiert. Die Beispieldaten von DummyJSON sind nicht als verlässliche Grundlage für Allergiefilter ausgelegt."]]},"en":{"title":"Recipe Search","intro":"Find a suitable recipe quickly – or discover something new?","status":"Interactive prototype 1.1 · Discovery concept","sections":[["Starting point","Recipe Search began in 2020 as a small frontend project to explore working with an external API in React. In 2026, I revisited the application with AI support, changed the recipe data source and refined the design while keeping the original idea."],["What I wanted to find out","As I thought about developing the product further, I began to wonder whether people might want to discover new ideas as well as search for specific recipes."],["An alternative idea","In an initial visual concept, users can set preferences, browse matching recipes one at a time and save interesting ideas with a swipe or a button. Saved recipes are available in a collection and can be returned to the card stack if needed."],["My product decision","The more I explored this idea, the more I questioned what it added to the existing search. When people already know what they are looking for, one search field leads directly to several recipes. Setting preferences and browsing individual cards would make that journey longer.\n\nI therefore decided not to implement the concept for now. It could still be useful for people who are unsure what to cook. I would consider it an optional addition to search rather than a replacement."],["Next steps","If I explored the idea further, I would first try it with one to three people to understand when they prefer searching or browsing. I would be interested in whether they find a recipe they actually want to cook more quickly or easily. With real usage data, I could also examine search journeys and time to recipe selection."],["My contribution","Independent development, product reflection, UX/UI concept and prioritisation of a possible next iteration."],["About the prototype","The live demo shows the existing recipe search in version 1.1. The discovery concept is a visual exploration; it has not been implemented or validated with users. DummyJSON sample data is not designed to support reliable allergy filtering."]]}},"influencer":{"de":{"title":"Influencer Finder","intro":"Von der Suche zur eigenen Creator-Auswahl.","status":"Interaktiver Prototyp 1.1","sections":[["Ausgangspunkt","Influencer Finder entstand 2020 als mein Abschlussprojekt während meiner Weiterbildung zur Softwareentwicklerin bei neuefische. Schon damals interessierte mich nicht nur die technische Umsetzung, sondern auch, wie eine digitale Anwendung aufgebaut sein muss, damit Menschen sie gut nutzen können."],["Die Produktidee","Ich wollte Marken dabei unterstützen, passende Creator zu finden. Statt einzelne Profile immer wieder neu suchen zu müssen, können sie ihre Suche eingrenzen und interessante Profile in einer Favoritenliste sammeln."],["Von der Idee zur Weiterentwicklung","Ich habe das Projekt von der ersten Idee über das Design bis zur Frontend-Entwicklung selbst umgesetzt. 2026 habe ich es KI-gestützt erneut aufgegriffen und Benutzeroberfläche, Bedienbarkeit und Performance überarbeitet, ohne das ursprüngliche Konzept zu verändern.\n\nSuch- und Filtereinstellungen bleiben beim Zurückkehren zur Ergebnisliste erhalten. Favoriten und das eigene Profil werden lokal gespeichert."],["Mein Beitrag","Eigenständige Produktidee, UX/UI-Design, Frontend-Entwicklung und spätere iterative Weiterentwicklung."],["Zum Prototyp","Version 1.1 demonstriert die Suche, Favoriten und Profilverwaltung anhand fiktiver Creator-Daten. Es handelt sich nicht um eine produktive Vermittlungsplattform."]]},"en":{"title":"Influencer Finder","intro":"From discovery to your own creator shortlist.","status":"Interactive prototype 1.1","sections":[["Starting point","Influencer Finder began in 2020 as my final project during my software development training at neuefische. Even then, I was interested not only in implementation, but also in how digital applications can be designed to work well for people."],["The product idea","I wanted to help brands find relevant creators. Instead of repeatedly looking for individual profiles, they can narrow their search and keep interesting profiles in a shortlist."],["From idea to iteration","I developed the project myself from the initial idea through design and frontend implementation. In 2026, I revisited it with AI support and refined the interface, usability and performance while preserving the original concept.\n\nSearch and filter settings are preserved when returning to the results. Favourites and the personal profile are stored locally."],["My contribution","Independent product idea, UX/UI design, frontend development and later iterative refinement."],["About the prototype","Version 1.1 demonstrates search, favourites and profile management using fictional creator data. It is not a live creator marketplace."]]}},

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
          "Through repeated testing of the interactive prototype, I refined navigation, course completion, recommendations and different usage states.\n\nIt was particularly important to me that users could decide for themselves whether they wanted to learn something, discover a small activity or take a break.\n\nI also refined the visual design step by step, with the aim of creating a calm, trustworthy and easy-to-understand interface.\n\nTo make test feedback easier to trace, I added a discreet version indicator. Test builds provide the branch and build identifier, which can be viewed and copied without having to leave the current screen. This makes it easier to document tests without overloading the interface with technical information."
        ],
        [
          "Next steps",
          {
            "lead": "If the opportunity arises, I would like to try the app with one to three people. I’m particularly interested in whether they:",
            "items": [
              "Can find a suitable activity independently and quickly.",
              "Find the recommendations helpful and practical in everyday life.",
              "Understand the connection between learning content and everyday action.",
              "Experience the app as supportive rather than as additional pressure."
            ],
            "after": "Health in Minutes is a personal project. I’m not planning a commercial launch. For real-world use, more extensive user testing and a professional review of the health content would be important, among other steps.\n\nIf I were to develop the product beyond the prototype, I would also analyse usage data to better understand which learning content and everyday recommendations users engage with and where they encounter difficulties. These insights could inform the prioritisation of future improvements."
          }
        ],
        [
          "My contribution",
          "My own product idea, problem definition, product concept, prioritisation, UX/UI and iterative development of an AI-assisted prototype."
        ],
        [
          "About the prototype",
          "The interactive demo uses fictional data to explore different usage states. So far, I have carried out my own prototype tests and automated functional checks. I have not conducted external user interviews.\n\nThe content is for health education and does not replace individual medical advice."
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
          "Durch wiederholtes Testen des interaktiven Prototyps habe ich die Navigation, den Kursabschluss, die Empfehlungen und verschiedene Nutzungszustände weiterentwickelt.\n\nBesonders wichtig war mir, dass Nutzer jederzeit selbst entscheiden können, ob sie gerade etwas lernen, eine kleine Aktivität entdecken oder eine Pause machen möchten.\n\nAuch die visuelle Gestaltung wurde schrittweise weiterentwickelt. Das Ziel war eine ruhige, vertrauensvolle und gut verständliche Benutzeroberfläche.\n\nDamit sich Rückmeldungen aus Tests einem konkreten Entwicklungsstand zuordnen lassen, habe ich eine dezente Versionsanzeige ergänzt. In Testversionen können Branch und Build direkt abgerufen und kopiert werden, ohne die aktuelle Ansicht verlassen zu müssen. So kann ich Tests effizient dokumentieren, ohne die Benutzeroberfläche mit technischen Informationen zu überladen."
        ],
        [
          "Nächste Schritte",
          {
            "lead": "Wenn sich die Gelegenheit ergibt, würde ich die Anwendung gerne mit ein bis drei Personen ausprobieren. Mich interessiert dabei vor allem, ob sie:",
            "items": [
              "Eigenständig und schnell eine passende Aktivität finden.",
              "Die Empfehlungen als hilfreich und alltagstauglich empfinden.",
              "Den Zusammenhang zwischen Lerninhalten und praktischer Umsetzung verstehen.",
              "Die Anwendung als unterstützend und nicht als zusätzlichen Leistungsdruck wahrnehmen."
            ],
            "after": "Health in Minutes ist ein persönliches Projekt. Ein Marktstart ist nicht geplant. Für einen tatsächlichen Einsatz wären unter anderem umfangreichere Nutzertests und eine fachliche Prüfung der Gesundheitsinhalte wichtig.\n\nBei einer Weiterentwicklung über den Prototyp hinaus würde ich zusätzlich Nutzungsdaten analysieren, um besser zu verstehen, welche Lerninhalte und Alltagsempfehlungen angenommen werden und wo mögliche Hürden in der Nutzung bestehen. Diese Erkenntnisse könnten als Grundlage für die Priorisierung weiterer Verbesserungen dienen."
          }
        ],
        [
          "Mein Beitrag",
          "Eigenständige Produktidee, Problemdefinition, Produktkonzeption, Priorisierung, UX/UI und iterative Weiterentwicklung eines KI-gestützt umgesetzten Prototyps."
        ],
        [
          "Zum Prototyp",
          "Die interaktive Demo ermöglicht es, unterschiedliche Nutzungszustände anhand fiktiver Daten auszuprobieren. Bisher erfolgten eigene Prototypentests und automatisierte Funktionstests. Externe Nutzerinterviews habe ich bisher nicht durchgeführt.\n\nDie Inhalte dienen der Gesundheitsbildung und ersetzen keine individuelle medizinische Beratung."
        ]
      ]
    }
  },
  "journal": {
    "en": {
      "title": "Mindful Journal",
      "intro": "Small moments for yourself.",
      "sections": [
        [
          "The challenge",
          "When we feel tired, we often assume we need more sleep. But sometimes going for a walk or talking to a friend can help us feel better, too.\n\nOn busy days in particular, we don’t always take the time to think about what might help us."
        ],
        [
          "Who it is for",
          "People who would like to take more time for themselves in everyday life and better understand what helps them feel well."
        ],
        [
          "What I want to find out",
          "How can a digital journal help people better understand their own needs and discover ways to rest that suit them?"
        ],
        [
          "From idea to iteration",
          "The original focus of Mindful Journal was on noticing mood and energy through a short check-in and keeping personal thoughts in a journal.\n\nDuring a yoga class, I came across the seven types of rest. I found it particularly interesting that rest can also be active. For example, some people find it easier to unwind by going for a walk or exercising.\n\nThis gave me the idea of adding different ways to rest to the journal. People can now not only record how they feel, but also discover ideas for everyday life."
        ],
        [
          "Looking at other products",
          "As I developed the product further, I looked at publicly available information on seven offerings in journaling, wellbeing and rest. Many already use short check-ins or reflection questions, and there are also products that explore rest.\n\nWhat interests me most is how a journal and practical ideas for rest can work well together. I would be interested in hearing whether people find this combination useful."
        ],
        [
          "What I prioritised",
          [
            "A short check-in about mood, energy and needs.",
            "Seven types of rest with reflection questions and practical ideas for everyday life.",
            "A journal for personal thoughts and optional guided reflection on other topics.",
            "A short break of one, two or three minutes, with an optional end sound.",
            "A review of personal entries and recorded needs over the last 7 or 30 days."
          ]
        ],
        [
          "Product decisions",
          "I wanted the app to remain easy to get started with, even as I developed it further. Instead of adding all seven types of rest to the check-in, I created a separate area for them. This allows people to choose whether they want to write in their journal or explore rest in more detail.\n\nI added movement as another option in the check-in. Anyone who prefers not to answer a question can skip it.\n\nI deliberately left out points, daily goals and streaks. The review is not about rating good or bad days, but about looking back at personal entries and reflecting on them."
        ],
        [
          "What I refined",
          "While testing the interactive prototype repeatedly, I paid particular attention to navigation and ease of use on mobile. I refined the back navigation and added the option to delete a journal entry directly from the overview with a swipe. Entries can also be deleted without swiping.\n\nI wondered whether a one-minute break was right for everyone, so I added three duration options. An optional sound and visible feedback indicate when the break has ended. I tested the sound and swipe gesture on my iPhone.\n\nI also refined the wording, colour contrast and visual design step by step. I wanted the app to feel calm while remaining clear and easy to read.\n\nDuring mobile testing, I also wanted feedback to be traceable to a specific build. I placed the version indicator below the navigation, independently of the page content. Testers can open and copy the branch and build information when needed, while the journal itself remains the focus."
        ],
        [
          "Next steps",
          {
            "lead": "If the opportunity arises, I would like to try the app with one to three people. I’m particularly interested in whether they:",
            "items": [
              "Can find their way around the app without additional guidance.",
              "Understand the suggestions for rest and find ideas that suit their everyday lives.",
              "Can use the review to see which needs they have recorded.",
              "Experience the application as helpful rather than as another task in everyday life."
            ],
            "after": "Mindful Journal is a personal project. I’m not planning a commercial launch. For use with real personal data, more extensive user testing, data protection, secure storage, further accessibility testing and a professional review of the content would be important.\n\nIf I were to develop the product beyond the prototype, I would complement qualitative user testing with privacy-conscious product analytics that collect as little data as possible. This could help me understand which features are used in everyday life and where users stop, without analysing personal journal entries."
          }
        ],
        [
          "My contribution",
          "My own product idea, exploratory market research, problem definition, product concept, prioritisation, UX/UI and iterative development of an AI-assisted prototype."
        ],
        [
          "About the prototype",
          "The interactive demo offers six different usage states with fictional data. Changes reset on reload or scenario change. So far, I have carried out my own prototype tests and automated functional checks, including checks of 55 generated views and data states. I have not conducted external user interviews or a comprehensive accessibility assessment.\n\nThe seven types of rest draw on Saundra Dalton-Smith’s model. The content is for self-reflection, not individual medical advice. The prototype is not intended for sensitive personal information."
        ]
      ]
    },
    "de": {
      "title": "Mindful Journal",
      "intro": "Kleine Momente für sich selbst.",
      "sections": [
        [
          "Die Herausforderung",
          "Wenn wir müde sind, denken wir häufig zuerst daran, dass wir mehr Schlaf brauchen. Dabei kann uns manchmal auch ein Spaziergang oder ein Gespräch mit einer Freundin guttun.\n\nGerade an stressigen Tagen nehmen wir uns aber nicht immer die Zeit, um darüber nachzudenken, was uns helfen könnte."
        ],
        [
          "Für wen?",
          "Menschen, die sich im Alltag mehr Zeit für sich selbst nehmen und besser verstehen möchten, was ihnen guttut."
        ],
        [
          "Was ich herausfinden möchte",
          "Wie kann ein digitales Journal Menschen dabei unterstützen, ihre eigenen Bedürfnisse besser zu erkennen und passende Möglichkeiten der Erholung für sich zu entdecken?"
        ],
        [
          "Von der Idee zur Weiterentwicklung",
          "Der ursprüngliche Fokus von Mindful Journal lag darauf, die eigene Stimmung und Energie durch einen kurzen Check-in wahrzunehmen und Gedanken im Journal festzuhalten.\n\nIn einem Yoga-Kurs habe ich die sieben Arten der Erholung kennengelernt. Ich fand es besonders interessant, dass Erholung auch aktiv stattfinden kann. Manche Menschen können zum Beispiel bei einem Spaziergang oder beim Sport gut abschalten.\n\nDas hat mich auf die Idee gebracht, das Journal um verschiedene Möglichkeiten der Erholung zu ergänzen. Nutzer können dadurch nicht nur festhalten, wie es ihnen geht, sondern auch Anregungen für ihren Alltag entdecken."
        ],
        [
          "Blick auf andere Angebote",
          "Bei der Weiterentwicklung habe ich mir sieben Angebote aus den Bereichen Journaling, Wohlbefinden und Erholung anhand öffentlich verfügbarer Informationen angeschaut. Viele dieser Angebote arbeiten bereits mit kurzen Check-ins oder Reflexionsfragen. Auch Ansätze zum Thema Erholung gibt es bereits.\n\nMich interessiert deshalb vor allem, wie sich ein Journal und konkrete Anregungen zur Erholung sinnvoll miteinander verbinden lassen. Ob diese Verbindung für Nutzer hilfreich ist, wäre für mich eine interessante Frage für erstes Feedback."
        ],
        [
          "Was ich priorisiert habe",
          [
            "Einen kurzen Check-in zu Stimmung, Energie und Bedürfnissen.",
            "Sieben Arten der Erholung mit Reflexionsfragen und konkreten Ideen für den Alltag.",
            "Ein Journal für eigene Gedanken und freiwillige Reflexionen zu weiteren Themen.",
            "Die Möglichkeit, sich eine kleine Pause von einer, zwei oder drei Minuten zu nehmen – auf Wunsch mit Signalton.",
            "Einen Rückblick auf die eigenen Einträge und festgehaltenen Bedürfnisse der letzten 7 oder 30 Tage."
          ]
        ],
        [
          "Produktentscheidungen",
          "Mir war wichtig, dass der Einstieg in die Anwendung auch nach der Weiterentwicklung einfach bleibt. Deshalb habe ich die sieben Erholungsformen nicht in den Check-in integriert, sondern einen eigenen Bereich dafür geschaffen. So können Nutzer selbst entscheiden, ob sie gerade etwas im Journal festhalten oder sich näher mit dem Thema Erholung beschäftigen möchten.\n\nBewegung habe ich als weitere Antwortmöglichkeit im Check-in ergänzt. Wer eine Frage nicht beantworten möchte, kann sie überspringen.\n\nAuf Punktesysteme, tägliche Ziele und Erfolgsserien habe ich bewusst verzichtet. Auch im Rückblick geht es nicht darum, gute oder schlechte Tage zu bewerten, sondern die eigenen Einträge noch einmal anzusehen und sich damit auseinanderzusetzen."
        ],
        [
          "Was ich weiterentwickelt habe",
          "Beim wiederholten Testen des interaktiven Prototyps habe ich besonders auf die Navigation und die Bedienung auf dem Smartphone geachtet. So habe ich die Zurück-Navigation angepasst und die Möglichkeit ergänzt, Journaleinträge direkt in der Übersicht per Wischgeste zu löschen. Auch ohne Wischgeste können Einträge gelöscht werden.\n\nBei der kleinen Pause habe ich mich gefragt, ob eine Minute für jeden Nutzer passend ist. Deshalb stehen nun drei Zeitfenster zur Auswahl. Ein optionaler Ton und eine sichtbare Rückmeldung zeigen an, wann die Pause vorbei ist. Den Signalton und die Wischgeste habe ich auf meinem iPhone ausprobiert.\n\nAuch die Texte, Farbkontraste und das Design habe ich schrittweise überarbeitet. Mir war wichtig, dass die Anwendung ruhig wirkt, ohne dabei an Übersichtlichkeit und Lesbarkeit zu verlieren.\n\nBei den Tests auf dem Smartphone war mir außerdem wichtig, Rückmeldungen einem konkreten Entwicklungsstand zuordnen zu können. Deshalb habe ich die Versionsanzeige unterhalb der Navigation platziert. In Testversionen lassen sich Branch und Build bei Bedarf einsehen und kopieren. Damit bleiben die technischen Informationen für die Qualitätssicherung leicht erreichbar, ohne die eigentliche Nutzung des Journals zu stören."
        ],
        [
          "Nächste Schritte",
          {
            "lead": "Wenn sich die Gelegenheit ergibt, würde ich die Anwendung gerne mit ein bis drei Personen ausprobieren. Mich interessiert dabei vor allem, ob sie:",
            "items": [
              "Sich ohne zusätzliche Erklärung in der Anwendung zurechtfinden.",
              "Die Anregungen zur Erholung verstehen und passende Ideen für ihren Alltag finden.",
              "Im Rückblick nachvollziehen können, welche Bedürfnisse sie bereits festgehalten haben.",
              "Die Anwendung als hilfreich und nicht als zusätzliche Aufgabe im Alltag empfinden."
            ],
            "after": "Mindful Journal ist ein persönliches Projekt. Ein Marktstart ist nicht geplant. Für eine Nutzung mit echten persönlichen Daten wären unter anderem umfangreichere Nutzertests, Datenschutz, sichere Speicherung, weitere Barrierefreiheitstests und eine fachliche Prüfung der Inhalte wichtig.\n\nWürde ich das Produkt über den Prototyp hinaus weiterentwickeln, würde ich neben qualitativen Nutzertests auch datensparsame Produktanalysen einsetzen. So ließe sich besser nachvollziehen, welche Funktionen im Alltag genutzt werden und an welchen Stellen Nutzer abbrechen, ohne persönliche Journaleinträge auszuwerten."
          }
        ],
        [
          "Mein Beitrag",
          "Eigenständige Produktidee, explorative Marktanalyse, Problemdefinition, Produktkonzeption, Priorisierung, UX/UI und iterative Weiterentwicklung eines KI-gestützt umgesetzten Prototyps."
        ],
        [
          "Zum Prototyp",
          "Die interaktive Demo ermöglicht es, sechs unterschiedliche Nutzungszustände anhand fiktiver Daten auszuprobieren. Änderungen gehen beim Neuladen oder beim Wechsel des Szenarios verloren. Bisher erfolgten eigene Prototypentests und automatisierte Funktionstests, darunter Prüfungen von 55 erzeugten Ansichten und Datenzuständen. Externe Nutzerinterviews und eine vollständige Barrierefreiheitsprüfung habe ich bisher nicht durchgeführt.\n\nDie sieben Erholungsformen orientieren sich am Modell von Saundra Dalton-Smith. Die Inhalte dienen der Selbstreflexion und ersetzen keine individuelle medizinische Beratung. Der Prototyp ist nicht für sensible persönliche Daten vorgesehen."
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
    "projectsLead": "My own product ideas and projects that I continue to develop, from the first concept to the prototype and the decisions along the way.",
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
    "projectsLead": "Eigene Produktideen und Projekte, die ich weiterdenke – vom ersten Konzept bis zum Prototyp und den Entscheidungen auf dem Weg dorthin.",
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


function RecipeConcept({lang}) {
  const de=lang==='de';
  const caprese='https://cdn.dummyjson.com/recipe-images/9.webp';
  const pizza='https://cdn.dummyjson.com/recipe-images/1.webp';
  const icons={discover:'▤',saved:'♥',preferences:'☷'};
  function Nav({active}) {return <div className="rc-nav">{['discover','saved','preferences'].map(key=><span className={key===active?'rc-active':''} key={key}><b aria-hidden="true">{icons[key]}</b>{key==='discover'?'Discover':key==='saved'?'Saved':'Preferences'}</span>)}</div>}
  function Phone({active,children}) {return <div className="rc-phone" lang="en"><div className="rc-brand"><span className="rc-leaf" aria-hidden="true"/>Recipe Search</div><div className="rc-body">{children}</div><Nav active={active}/></div>}
  return <figure className="recipe-concept">
    <div className="rc-board">
      <div className="rc-step"><Phone active="preferences">
        <h4>What do you like?</h4><p>Make discovery fit your preferences.</p>
        <div className="rc-label">Diet preferences</div><div className="rc-chips"><span>Any</span><span className="rc-selected">✓ Vegetarian</span><span>Vegan</span></div>
        <div className="rc-label">Ingredients to avoid</div><div className="rc-field">None selected <span>⌄</span></div>
        <div className="rc-label">Time available</div><div className="rc-chips"><span>Any</span><span className="rc-selected">Up to 45 min</span></div>
        <div className="rc-bottom"><div className="rc-primary">Show recipes →</div><div className="rc-muted">Skip for now</div></div>
      </Phone><figcaption>{de?'1. Vorlieben festlegen':'1. Set preferences'}</figcaption></div>
      <div className="rc-step"><Phone active="discover">
        <h4>Discover</h4><p>Find something you feel like cooking.</p>
        <div className="rc-card-stack"><div className="rc-card"><img src={caprese} alt="Caprese salad with tomato, mozzarella and basil" loading="lazy"/><div><h5>Caprese Salad</h5><p>10 min · Easy</p><span className="rc-link">View ingredients →</span></div></div></div>
        <div className="rc-actions"><span><b>×</b>Skip</span><span className="rc-save"><b>♡</b>Save</span></div>
        <div className="rc-muted">Swipe left or right, or use the buttons.</div>
      </Phone><figcaption>{de?'2. Rezepte entdecken':'2. Discover recipes'}</figcaption></div>
      <div className="rc-step"><Phone active="saved">
        <h4>Saved recipes</h4><p>2 recipes for later.</p>
        <div className="rc-saved"><img src={caprese} alt="Caprese salad" loading="lazy"/><div><h5>Caprese Salad</h5><p>10 min · Easy</p></div><b className="rc-heart" aria-label="Saved">♥</b></div>
        <div className="rc-saved"><img src={pizza} alt="Classic Margherita pizza" loading="lazy"/><div><h5>Classic Margherita Pizza</h5><p>35 min · Easy</p></div><b className="rc-heart" aria-label="Saved">♥</b></div>
        <p className="rc-return">Remove a saved recipe to return it to Discover.</p>
      </Phone><figcaption>{de?'3. Favoriten sammeln':'3. Collect favourites'}</figcaption></div>
    </div>
    <figcaption className="comparison-note">{de?'Statischer UI-Entwurf, kein interaktiver Prototyp. Rezeptbilder: DummyJSON.':'Static UI concept, not an interactive prototype. Recipe photos: DummyJSON.'}</figcaption>
    <style>{`
.recipe-concept{margin:18px 0 0}.rc-board{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:12px;background:#e6e9df;border-radius:14px}.rc-step{min-width:0;display:flex;flex-direction:column;align-items:center;gap:8px}.rc-step>figcaption{font-size:13px;font-weight:650;text-align:center;color:#284a39;line-height:1.35}.rc-phone{width:100%;max-width:290px;min-height:426px;display:flex;flex-direction:column;box-sizing:border-box;background:#f8f7f2;border:4px solid #263c31;border-radius:22px;overflow:hidden;color:#20392e;box-shadow:0 6px 12px #24372d15;font-family:Arial,sans-serif}.rc-brand{display:flex;align-items:center;gap:6px;padding:13px 10px 10px;border-bottom:1px solid #dedfd5;font-family:Georgia,serif;font-weight:bold;font-size:15px;white-space:nowrap}.rc-leaf{height:16px;width:9px;background:#266a49;border-radius:90% 0 90% 0;transform:rotate(22deg);flex-shrink:0}.rc-body{padding:10px;display:flex;flex-direction:column;gap:8px;flex:1;min-width:0}.rc-body h4{font-family:Georgia,serif;font-size:21px;line-height:1.13;color:#20392e;margin:0;letter-spacing:-.03em}.rc-body p{font-size:11px;line-height:1.35;margin:0;color:#465b50}.rc-body h5{font-family:Georgia,serif;font-size:15px;line-height:1.15;letter-spacing:-.02em;color:#20392e;margin:0 0 4px;overflow-wrap:anywhere}.rc-label{font-size:11px;font-weight:700;margin-top:3px}.rc-chips{display:flex;gap:4px;flex-wrap:wrap}.rc-chips span,.rc-field{font-size:10px;line-height:1.25;border:1px solid #aeb9a8;border-radius:5px;padding:6px;background:#fff}.rc-chips .rc-selected{background:#236747;border-color:#236747;color:white;font-weight:600}.rc-field{display:flex;justify-content:space-between;font-size:11px}.rc-bottom{margin-top:auto;display:grid;gap:6px}.rc-primary{background:#236747;color:white;text-align:center;padding:10px 4px;border-radius:6px;font-size:12px;font-weight:bold}.rc-muted{text-align:center;font-size:10px;line-height:1.3;color:#465b50}.rc-card-stack{position:relative;padding:0 4px 5px;margin:2px 0 0}.rc-card-stack:before{content:'';position:absolute;inset:5px 0 0;background:#d7e2d3;border:1px solid #aabbaa;transform:rotate(2deg);border-radius:11px}.rc-card{position:relative;border:1px solid #bac9b9;border-radius:10px;background:white;overflow:hidden}.rc-card img{display:block;width:100%;height:124px;object-fit:cover}.rc-card>div{padding:8px}.rc-link{display:block;margin-top:8px;font-size:11px;font-weight:700;color:#205d40}.rc-actions{display:flex;justify-content:center;gap:16px;margin-top:2px}.rc-actions>span{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10px;font-weight:600}.rc-actions b{width:34px;height:34px;display:grid;place-items:center;border:1px solid #96a798;background:#fff;border-radius:50%;font-size:24px;line-height:1}.rc-actions .rc-save b{background:#236747;color:white;border-color:#236747}.rc-saved{display:flex;align-items:center;gap:6px;border:1px solid #c5d0c0;border-radius:8px;padding:6px;background:#fff;min-width:0}.rc-saved img{width:43px;height:54px;border-radius:5px;object-fit:cover;flex-shrink:0}.rc-saved>div{min-width:0;flex:1}.rc-saved h5{font-size:12px}.rc-saved p{font-size:10px}.rc-heart{font-size:19px;color:#236747;flex:none;line-height:1}.rc-return{padding:6px 0}.rc-nav{display:flex;justify-content:space-around;align-items:center;border-top:1px solid #d5dad0;padding:7px 3px;background:#f1f3eb;gap:2px}.rc-nav>span{display:flex;flex-direction:column;align-items:center;font-size:9px;color:#465b50;gap:2px;white-space:nowrap}.rc-nav b{font-size:16px;line-height:1.1}.rc-nav .rc-active{font-weight:bold;color:#205d40}.rc-nav .rc-active:after{content:'';width:14px;height:2px;background:#205d40}.case-dialog:is(.recipe) :is(.case-header,.case-toolbar){background:#e2eadc}.case-dialog.influencer :is(.case-header,.case-toolbar){background:#ece8f7}
@media(max-width:680px){.rc-board{grid-template-columns:1fr;padding:14px;gap:20px}.rc-phone{min-height:455px;max-width:290px}.rc-body{padding:14px;gap:11px}.rc-body h4{font-size:24px}.rc-body p{font-size:13px}.rc-label,.rc-chips span,.rc-field,.rc-primary,.rc-link{font-size:12px}.rc-brand{font-size:19px;padding:14px}.rc-card img{height:150px}.rc-saved img{width:56px;height:60px}.rc-saved h5{font-size:15px}.rc-saved p{font-size:11px}.rc-nav>span{font-size:11px}.rc-muted{font-size:11px}.rc-step>figcaption{font-size:14px}}
`}</style>
  </figure>;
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
  const caseContribution = activeStudy?.sections.find(([heading])=>heading===(lang==='de'?'Mein Beitrag':'My contribution'));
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
          <div className="projects">{renderProjects(projects)}</div>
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
              <dl className="case-overview" aria-label={lang==='de'?'Projektübersicht':'Project overview'}>
                <div><dt>{lang==='de'?'Status':'Status'}</dt><dd>{activeStudy.status || (lang==='de'?'Interaktiver Prototyp 2.0':'Interactive prototype 2.0')}</dd></div>
                {caseContribution && <div><dt>{caseContribution[0]}</dt><dd>{caseContribution[1]}</dd></div>}
              </dl>
              {activeStudy.sections.map(([heading,body],i)=>heading===caseContribution?.[0]?null:<section className={'case-section'+(i===activeStudy.sections.length-1?' case-scope':'')} key={heading}>
                <h3>{heading}</h3>
                <CaseBody body={body} />
                {activeCase==='recipe' && i===2 && <RecipeConcept lang={lang} />}
                {activeCase==='health' && i===3 && <>
                  <div className="health-comparison">
                    <figure><img src="/projects/health-in-minutes-2026.webp" alt={lang==='de'?'Illustriertes Cover der ersten Version':'Illustrated cover of the first version'} width={1341} height={1173} loading="lazy" /><figcaption><strong>1.0</strong> · {lang==='de'?'Gesundheitswissen':'Health knowledge'}</figcaption></figure>
                    <figure><img src="/projects/health-in-minutes-v2-illustrated.webp" alt={lang==='de'?'Illustriertes Cover der zweiten Version mit praktischen Impulsen':'Illustrated cover of the second version with practical ideas'} width={1341} height={1173} loading="lazy" /><figcaption><strong>2.0</strong> · {lang==='de'?'Wissen & Umsetzung':'Knowledge & action'}</figcaption></figure>
                  </div>
                  <p className="comparison-note">{lang==='de'?'Illustrative Projektcover, keine Screenshots. Die Version 1.0 ist als historischer Prototyp erhalten; lediglich die Versionsanzeige wurde nachträglich ergänzt.':'Illustrative project covers, not screenshots. Version 1.0 is preserved as an archived prototype; only the version indicator was added afterwards.'}</p>
                  <div className="case-actions" role="group" aria-label={lang==='de'?'Prototypen vergleichen':'Compare prototypes'}>
                    <External className="button secondary" href={activeCase==='health'?'/archive/health-in-minutes-1-0/':'/archive/mindful-journal-1-0/'} label={lang==='de'?'Live-Demo 1.0 – Archiv (öffnet sich in einem neuen Tab)':'Live demo 1.0 – archive (opens in a new tab)'}>{lang==='de'?'Live-Demo 1.0':'Live demo 1.0'} · {lang==='de'?'Archiv':'Archive'}</External>
                    <External className="button primary" href={projects.find(p=>p.style===activeCase).url} label={lang==='de'?'Live-Demo 2.0 (öffnet sich in einem neuen Tab)':'Live demo 2.0 (opens in a new tab)'}>{lang==='de'?'Live-Demo 2.0':'Live demo 2.0'}</External>
                  </div>
                </>}

                {activeCase==='journal' && i===3 && <>
                  <div className="health-comparison">
                    <figure><img src="/projects/mindful-journal-2026.webp" alt={lang==='de'?'Illustriertes Cover der ersten Version mit Check-in und Verlauf':'Illustrated cover of the first version with check-in and overview'} width={1344} height={1170} loading="lazy" /><figcaption><strong>1.0</strong> · {lang==='de'?'Check-in & Reflexion':'Check-in & reflection'}</figcaption></figure>
                    <figure><img src="/projects/mindful-journal-v2-illustrated.webp" alt={lang==='de'?'Illustriertes Cover der zweiten Version mit Erholungsformen und Bedürfnisrückblick':'Illustrated cover of the second version with rest types and a needs review'} width={1344} height={1170} loading="lazy" /><figcaption><strong>2.0</strong> · {lang==='de'?'Bedürfnisse & Erholung':'Needs & recovery'}</figcaption></figure>
                  </div>
                  <p className="comparison-note">{lang==='de'?'Illustrative Projektcover, keine Screenshots. Die Version 1.0 ist als historischer Prototyp erhalten; lediglich die Versionsanzeige wurde nachträglich ergänzt.':'Illustrative project covers, not screenshots. Version 1.0 is preserved as an archived prototype; only the version indicator was added afterwards.'}</p>
                  <div className="case-actions" role="group" aria-label={lang==='de'?'Prototypen vergleichen':'Compare prototypes'}>
                    <External className="button secondary" href={activeCase==='health'?'/archive/health-in-minutes-1-0/':'/archive/mindful-journal-1-0/'} label={lang==='de'?'Live-Demo 1.0 – Archiv (öffnet sich in einem neuen Tab)':'Live demo 1.0 – archive (opens in a new tab)'}>{lang==='de'?'Live-Demo 1.0':'Live demo 1.0'} · {lang==='de'?'Archiv':'Archive'}</External>
                    <External className="button primary" href={projects.find(p=>p.style===activeCase).url} label={lang==='de'?'Live-Demo 2.0 (öffnet sich in einem neuen Tab)':'Live demo 2.0 (opens in a new tab)'}>{lang==='de'?'Live-Demo 2.0':'Live demo 2.0'}</External>
                  </div>
                </>}

                {i===activeStudy.sections.length-1 && <ul className="case-tech" aria-label={lang==='en'?'Technologies':'Technologien'}>{(activeCase==='recipe'?['React','REST API','CSS']:activeCase==='influencer'?['React','Styled Components','Local Storage']:['HTML','CSS','JavaScript']).map(tech=><li key={tech}>{tech}</li>)}</ul>}
              </section>)}
              <div className="case-actions">
                <External className="button primary" href={projects.find(p=>p.style===activeCase).url}>{t.demo}{['recipe','influencer'].includes(activeCase)?' 1.1':''}</External>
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
