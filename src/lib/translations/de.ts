/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */
import type { Translation } from "./en";

export const de = {
  seo: {
    home: {
      description:
        "Softwareentwickler aus Zürich – mit Fokus auf skalierbare, schnelle und durchdachte Systeme in Infrastruktur, Identitätsmanagement und Benutzeroberflächen.",
    },
    about: {
      description:
        "Yanis Sebastian Zürcher — {age}, Zürich. Full-Stack-Entwickler, mein Werdegang, GitHub-Aktivität und wie ich arbeite.",
    },
    projects: {
      description:
        "Eine kuratierte Auswahl meiner Projekte – Full‑Stack, Frontend, Backend und Tools.",
    },
    skills: {
      description:
        "Technologien und Tools – von React und TypeScript bis Spring Boot und Docker.",
    },
    experience: {
      description:
        "Praktika bei nadlo und in der Gesundheitswelt Zollikerberg, Websites als Freelancer und die WISS-Ausbildung, die 2027 mit dem EFZ in Applikationsentwicklung endet.",
    },
    contact: {
      description: "Kontakt für Projekte, Zusammenarbeit oder Möglichkeiten.",
    },
    services: {
      description:
        "Websites, Web-Apps und die Backends dahinter, gebaut in Zürich.",
    },
    privacy: {
      description:
        "Was sola.ysz.life verarbeitet und wer es erhält: Hosting, Analytics, das Kontaktformular, Anfragen an Dritte, Browser-Speicher und Ihre Rechte.",
    },
    notFound: {
      description: "Die angeforderte Ressource wurde nicht gefunden.",
    },
    certifications: {
      description: "Zertifizierungen und Nachweise, mit Verifizierungslinks.",
    },
    changelog: {
      description:
        "Git-Log von sola — Commits, Dateibäume und Patches aus der GitHub-Historie.",
    },
  },
  certifications: {
    title: "Zertifikate",
    subtitle:
      "Kurse und Prüfungen, die ich bestanden habe. Öffne ein Zertifikat, um es ganz zu lesen.",
    certificateAlt: "{title}, ausgestellt von {issuer}",
    empty: "Noch keine Zertifikate veröffentlicht.",
    verify: "Prüfen",
    expired: "Abgelaufen",
    credentialId: "Zertifikats-ID",
    expires: "Gültig bis",
    viewPdf: "PDF anzeigen",
  },
  common: {
    home: "Startseite",
    present: "Heute",
    overview: "Überblick",
    a11y: {
      openMenu: "Menü öffnen",
      closeMenu: "Menü schliessen",
      contactTopics: "Thema wählen",
      primaryNav: "Hauptnavigation",
      toggleLanguage: "Sprache wechseln",
      toggleTheme: "Design wechseln",
      commandPalette: "Befehlspalette",
      commandPaletteHint: "Befehl suchen…",
      scrollToTop: "Nach oben scrollen",
      terminal: "Terminal",
      browserBack: "Zurück",
      browserForward: "Vorwärts",
      browserReload: "Neu laden",
      browserWindow: "Browserfenster mit {url}",
      browserPages: "Seiten",
      codeSteps: "Code-Schritte",
    },
    menu: {
      appearance: "Darstellung",
      themes: "Designs",
      customThemes: "Eigene Designs",
      background: "Hintergründe",
    },
    diff: {
      showDiff: "Git-Diff anzeigen",
      exit: "Git-Diff ausblenden",
      hint: "Zeigt den letzten Commit, der die aktuelle Seite verändert hat.",
      deployed: "Der Commit, aus dem dieses Deployment gebaut wurde.",
      noChanges: "Keine erfassten Änderungen für diese Seite.",
      viewOnGitHub: "Auf GitHub ansehen",
      error: "Diff konnte nicht geladen werden.",
      retry: "Erneut versuchen",
      unavailable: "Kein Text-Diff für diese Datei.",
      truncated: "Gekürzt – vollständiger Diff auf GitHub.",
      file: "Datei",
      files: "Dateien",
      filesNav: "Dateien in diesem Commit",
    },
    backgroundHints: {
      section: "Einige Hintergründe wirken deutlich besser im Dark Mode.",
    },
    callout: {
      title: "Machen Sie es zu Ihrem",
      content:
        "{themes} Themes und {backgrounds} animierte Hintergründe, alle in diesem Menü.",
      open: "Ansehen",
      done: "Alles klar",
    },
    none: "Keiner",
    search: "Suche",
    searchSite: "Website durchsuchen…",
    searchProjects: "Projekte durchsuchen…",
    copied: "Kopiert.",
    copyCode: "Code kopieren",
    copyFailed: "Kopieren fehlgeschlagen.",
    wrapLines: "Zeilen umbrechen",
    command: {
      placeholder: "Website durchsuchen oder Befehl ausführen…",
      scopedPlaceholder: "Suchen…",
      noResultsFor: "Keine Ergebnisse für «{query}»",
      noResultsHint:
        "Versuchen Sie es mit einem Projekt, einer Technologie oder einer Seite.",
      groups: {
        navigation: "Navigation",
        theme: "Design",
        language: "Sprache",
        background: "Hintergrund",
        sections: "Projektdetails",
      },
      footer: {
        navigate: "Navigieren",
        select: "Auswählen",
        close: "Schliessen",
      },
    },
    techStack: "Technologie-Stack",
    links: "Links",
    chromeStore: "Chrome Web Store",
    visitSite: "Website besuchen",
    sourceCode: "Quellcode",
    sourcePrivate: "Der Quellcode ist privat.",
    linkPrivate: "Die Live-App ist privat.",
    demo: "Demo",
    moreProjects: "Weitere Projekte",
    onThisPage: "Auf dieser Seite",
    onlyInEnglish: "Dieser Artikel ist vorerst nur auf Englisch verfügbar.",
    linkToSection: "Link zu Abschnitt: {title}",
    close: "Schliessen",
    expandImage: "Bild vergrössern",
    expandImageNamed: "Bild vergrössern: {alt}",
    expandedImage: "Vergrössertes Bild",
    previousImage: "Vorheriges Bild",
    nextImage: "Nächstes Bild",
    imageOf: "Bild {current} von {total}",
    expandVideo: "Video vergrössern",
    expandVideoNamed: "Video vergrössern: {alt}",
    play: "Abspielen",
    pause: "Pausieren",
    videoPosition: "Wiedergabeposition",
    moreOnGithub: "Mehr auf GitHub",
    view: "Ansehen",
    update: {
      title: "Kleines Update",
      description: "Seite neu laden – dann sehen Sie, was neu ist.",
      later: "Später",
      refresh: "Aktualisieren",
      dismiss: "Schliessen",
    },
  },
  feed: {
    recentActivity: "Aktuelle Aktivitäten",
    lastEvents: "Letzte {count} Aktivitäten",
    noActivity: "Keine aktuellen Aktivitäten",
    loadError: "Aktuelle Aktivitäten konnten nicht geladen werden",
    checkBack: "Schauen Sie später noch einmal vorbei",
    moreSuffix: "mehr",
    commit: "{count} Commit",
    commits: "{count} Commits",
  },
  nav: {
    viewAll: "Alle ansehen",
    about: "Über mich",
    experience: "Erfahrung",
    projects: "Projekte",
    skills: "Fähigkeiten",
    contact: "Kontakt",
    services: "Dienstleistungen",
  },
  i18n: {
    detectedNote: "Erkannt: {lang}",
  },
  index: {
    greeting: "Hallo, ich bin ",
    description1: "{age}-jähriger Softwareentwickler aus Zürich, Schweiz.",
    description2:
      "Ich entwickle skalierbare, schnelle und durchdachte Systeme.",
    description3:
      "Tätig in Infrastruktur, Identitätsmanagement und Benutzeroberflächen.",
    description4: "Fokus auf Struktur, Klarheit und Präzision.",
    nameSwitch: "Namen wechseln",
    currentlyWorkingOn: "Aktuell arbeite ich an {projects}",
    currentProjects: "Aktuelle Projekte",
    contactMe: "Kontakt aufnehmen",
    viewProjects: "Projekte ansehen",
  },
  experience: {
    title: "Erfahrung",
    subtitle:
      "Zwei Praktika, nebenbei Websites als Freelancer und die vierjährige WISS-Ausbildung, zu der die Praktika gehören.",
    sections: {
      work: "Beruf",
      education: "Ausbildung",
    },
    chips: {
      onsite: "Vor Ort",
      remote: "Remote",
      hybrid: "Hybrid",
      internship: "Praktikum",
      full_time: "Vollzeit",
      part_time: "Teilzeit",
      contract: "Vertrag",
      freelance: "Freelance",
    },

    nadlo: {
      role: "Full Stack Softwareentwickler",
      company: "nadlo",
      location: "Baden, Schweiz",
      description:
        "nadlo ist eine Webagentur in Baden. Dort baue ich das eigene Produkt der Agentur und ihre Kundenprojekte. Das Praktikum ist der praktische Teil meiner WISS-Ausbildung und läuft bis Juli 2027.",
      achievements: [
        "Ura entworfen und gebaut, das eigene Produkt von nadlo: eine Schneemobil-Navigations-App für iPhone und Android, geschrieben in React mit Capacitor und MapLibre, und die Next.js-Website, die sie vorstellt.",
        "Fleetmap gebaut, eine Live-Karte einer Lieferflotte für ein Lieferunternehmen, auf Next.js, Supabase und MapLibre.",
        "Einen Game-Server für die Mobile-App eines Kunden gebaut, auf Nakama, mit Docker und GitHub Actions.",
        "Baue jetzt ein Browsergame für die Weihnachtskampagne von nadlo, mit Next.js, Three.js und Supabase.",
      ],
    },
    freelance: {
      role: "Freelance Webentwickler",
      company: "Selbstständig",
      location: "Zürich, Schweiz",
      description:
        "Websites, die ich nebenbei baue, auf Next.js mit einem CMS, damit ihre Inhaber die Inhalte selbst pflegen.",
      achievements: [
        "perspectas.ch, die Website einer Beratungs- und Recruiting-Firma bei Zürich, auf Next.js und Sanity. Die beiden Partner pflegen jeden Text und jedes Bild selbst.",
        "worklifesparring.ch, eine zweite Website aus derselben Codebasis wie perspectas.ch.",
        "Montu, ein Journal über Schweizer Bergtouren, gebaut für einen Kunden. Ein GPX-Upload zeichnet jede Route samt Höhenprofil auf eine Geländekarte von Mapbox.",
      ],
    },
    gz: {
      role: "IAM-Entwickler",
      company: "Gesundheitswelt Zollikerberg",
      location: "Zollikerberg, Schweiz",
      description:
        "Das erste Praktikum meiner WISS-Ausbildung, im Identity and Access Management.",
      achievements: [
        "Abläufe im Identity and Access Management mit PowerShell und Python automatisiert.",
        "Active Directory gepflegt und Benutzerkonten eingerichtet.",
        "An Verbesserungen der IT-Infrastruktur mitgearbeitet.",
        "Den Microsoft-Applied-Skills-Nachweis für Canvas-Apps in Power Apps erworben (Oktober 2025).",
      ],
    },
    wiss: {
      role: "Informatiker EFZ Applikationsentwicklung",
      company: "WISS",
      location: "Zürich, Schweiz",
      description:
        "Eine vierjährige Ausbildung, die im Sommer 2027 mit dem EFZ in Applikationsentwicklung endet. Die ersten zwei Jahre waren Vollzeitschule, von August 2023 bis Juli 2025. Die letzten zwei sind Praktika: zuerst in der Gesundheitswelt Zollikerberg, jetzt bei nadlo.",
      achievements: [
        "ChatApp, ein Echtzeit-Chat mit Räumen, auf Spring Boot, MongoDB und WebSockets, gebaut für ein Schulmodul.",
        "Ein Docker-Compose-Setup, das MediaWiki, Nextcloud und Gogs nebeneinander betreibt, mit einem Mitschüler gebaut und dokumentiert.",
        "WISS Forum, ein Forum mit einem Frontend in React und TypeScript und einem Backend auf Spring Boot und MongoDB, gebaut für Schulmodule.",
      ],
    },
    sek: {
      role: "Sek A",
      company: "Lachenzelg",
      location: "Zürich, Schweiz",
      description: "Drei Jahre Sekundarschule in Zürich, Sek A.",
      achievements: [
        "Als Abschlussprojekt eine Umgebung in Unreal Engine gebaut.",
      ],
    },
  },
  projects: {
    title: "Projekte",
    viewDetails: "Details ansehen",
    viewGithub: "Code ansehen",
    sortBy: "Sortieren nach",
    sortOptions: {
      featured: "Empfohlen",
      newest: "Neueste",
      oldest: "Älteste",
      name: "Name (A–Z)",
    },
    origin: {
      label: "Projektart",
      all: "Alle",
      personal: "Persönlich",
      work: "Beruflich",
    },
    personalProject: "Persönliches Projekt",
    role: {
      nadlo: {
        label: "Bei nadlo gebaut",
        sourcePrivate: "Bei nadlo gebaut, der Quellcode ist deshalb privat.",
      },
      freelance: {
        label: "Freelance-Projekt",
        sourcePrivate:
          "Ein Freelance-Projekt, der Quellcode ist deshalb privat.",
      },
    },
    empty: "Hier ist noch nichts",
    emptyDescription:
      "Projekte dieser Art erscheinen hier, sobald sie fertig sind.",
    visitProject: "Projekt besuchen",
    list: {
      codeExtractor: {
        title: "Website Code Extractor",
        tagline: "Der Code jeder Website als ein ZIP",
        description:
          "Website Code Extractor ist eine Erweiterung für Chrome und Edge, die HTML, CSS, JavaScript und Bilder einer Website als eine ZIP-Datei herunterlädt, samt Ordnerstruktur. Ein Klick, keine Einrichtung. Sie hat rund 7000 Nutzer im Chrome Web Store und funktioniert am besten mit statischen Seiten.",
        overview:
          "Website Code Extractor ist eine Erweiterung für Chrome und Edge mit einer einzigen Schaltfläche, um eine Seite zu speichern und zu studieren, wie sie gebaut ist. Die heruntergeladene ZIP-Datei lässt sich direkt aus dem Ordner öffnen, weil die Stylesheets, Skripte und Bilder, auf die ihr HTML verweist, daneben gespeichert und über ihre neuen Pfade verlinkt sind.",
      },
      applicare: {
        title: "AppliCare",
        tagline: "Alle Bewerbungen an einem Ort",
        description:
          "AppliCare behält Ihre Bewerbungen im Blick. Jede Bewerbung mit ihrem Status erfassen, von beworben bis Angebot, Aufgaben mit Fristen anhängen und den Fortschritt auf einem Dashboard mit Erfolgsquote und Zeitverlauf verfolgen. Gebaut mit React, Ant Design, Spring Boot und MongoDB.",
        overview:
          "AppliCare ist ein Tracker für Bewerbungen, den ich von Anfang bis Ende selbst gebaut habe, von der React-Oberfläche über die Java-API bis zur Datenbank dahinter. Die API ordnet jede Anfrage über ein signiertes Token ihrem Benutzer zu, sodass jedes Konto immer nur seine eigenen Bewerbungen und Aufgaben sieht.",
      },
      osint: {
        title: "OSINT Website",
        tagline: "Schärfen Sie Ihren Ermittlerblick",
        description:
          "OSINT Exercises ist eine Seite zum Üben von Open Source Intelligence: Informationen aus öffentlichen Quellen finden. Jede Übung liefert einen Hintergrund und eine Reihe von Aufgaben, von leicht bis Experte, und jeder kann über die Seite eine neue Übung einreichen.",
      },
      chatapp: {
        title: "ChatApp",
        tagline: "Chaträume in Echtzeit, auf Spring Boot",
        description:
          "ChatApp ist eine Chat-Plattform in Echtzeit: Konto erstellen, E-Mail bestätigen und in Räumen chatten, die man selbst erstellt oder denen man beitritt. Nachrichten laufen über WebSockets, dahinter stehen Spring Boot und MongoDB. Entstanden für ein Schulmodul.",
      },
      vmDetector: {
        title: "Virtual Machine Detector",
        tagline: "Erkennt, ob Ihr System in einer VM läuft",
        description:
          "Ein kleines Java-Tool, das erkennt, ob es in einer virtuellen Maschine läuft. Es prüft BIOS, CPU, die MAC-Adresse der Netzwerkkarte und die Windows-Registry auf die Spuren, die ein Hypervisor hinterlässt.",
      },
      viewCounter: {
        title: "View Counter",
        tagline: "Ein Seitenaufruf-Zähler auf Redis",
        description:
          "Ein Seitenaufruf-Zähler: Jeder Besuch der Startseite zählt eins hoch, und der Stand liegt in Redis, übersteht also einen Neustart. Ein kleines Spring-Boot-Projekt, um zu lernen, wie Redis in eine Java-Webanwendung passt.",
      },
      dockerService: {
        title: "Docker Service Deployment",
        tagline: "MediaWiki, Nextcloud und Gogs per Compose",
        description:
          "Ein Docker-Compose-Setup, das MediaWiki, Nextcloud und Gogs nebeneinander betreibt, mit persistenten Daten und Portainer zur Überwachung. Ein Schulprojekt, gemeinsam mit Benicio Von Felten gebaut und dokumentiert.",
      },
      phishing: {
        title: "Phishing Website Tutorial",
        tagline: "Wie Phishing-Seiten funktionieren",
        description:
          "Ein Schritt-für-Schritt-Blick darauf, wie eine Phishing-Seite aufgebaut ist, geschrieben, damit man eine erkennt, wenn man sie sieht. Nur zu Bildungszwecken.",
      },
      otw: {
        title: "OverTheWire Guide",
        tagline: "Bandit, Level 0 bis 14",
        description:
          "Eine Lösung der ersten fünfzehn Level, 0 bis 14, des Wargames [Bandit von OverTheWire](https://overthewire.org/wargames/bandit/). Jedes Level hat seine Aufgabe und die Lösung, gezeigt als Befehle mit ihrer Ausgabe, und eine Übersicht sagt in einer Zeile, worum es in jedem Level geht.",
      },
      sola: {
        title: "Sola",
        tagline: "Modernes Portfolio in React und TypeScript",
        description:
          "Sola ist meine persönliche Website. Entwickelt mit React, TypeScript und Tailwind CSS, präsentiert sie meine Projekte, Fähigkeiten und Erfahrungen in einem klaren, modernen Design.",
        overview:
          "Sola ist meine Portfolio-Website, gebaut mit React, TypeScript und Tailwind CSS. Ihre Designs sind Sätze von Farb-Tokens, die jede Komponente statt fester Farben liest. Ein Wechsel färbt deshalb die ganze Website auf einmal um, bis hin zum animierten Hintergrund hinter der Seite.",
      },
      kinoa: {
        title: "Kinoa",
        tagline: "Kostenlos streamen, ohne Lärm",
        description:
          "Kinoa ist eine kostenlose Streaming-Seite für Filme und Serien. Einen Titel öffnen und direkt auf derselben Seite abspielen, ganz ohne Konto; mit einem Konto kommen ein öffentliches @Handle, eine Watchlist, ein Feed, Nachrichten und Watch-Together-Räume dazu, in denen Freunde der Wiedergabe eines Hosts folgen. Die Titel stammen von TMDB, abgespielt wird in eingebetteten Playern externer Hoster.",
        overview:
          "Kinoa ist eine kostenlose Seite für Filme und Serien mit einer sozialen Ebene rund um den Player: Profile, ein Feed, Kommentare, Nachrichten und Watch-Together-Räume. Seit November 2025 baue ich sie als Next.js-App auf Supabase, und rund 40'000 Personen nutzen sie jeden Monat.",
      },
      self: {
        title: "Self",
        tagline: "Neofetch, neu gedacht für Windows",
        description:
          "Self zeigt Ihre Systeminformationen im Terminal neben einem Bild oder ASCII-Art, so wie Neofetch unter Linux, nur für Windows. Es wird mit einem PowerShell-Befehl installiert, rendert Bilder als farbige Blöcke oder Braille und hat konfigurierbare Themes. Geschrieben in Python.",
        overview:
          "Self bringt den Bildschirm mit Bild und Systemangaben von Neofetch in die Windows PowerShell. Ich habe es im Mai 2025 in Python geschrieben; es wird pro Benutzer mit einem einzigen PowerShell-Befehl installiert und mit einem kurzen Einrichtungsassistenten konfiguriert.",
      },
      taco: {
        title: "Taco",
        tagline: "Die Website eines Hundes, als wiederverwendbare Vorlage",
        description:
          "Taco ist eine Website über den Hund meines Bruders, gebaut als Vorlage, die ich wiederverwenden kann: Seiten auf Englisch, Spanisch und Japanisch mit automatischer Spracherkennung, ein Blog, eine Galerie und eine Kontaktseite. Gebaut mit Next.js, TypeScript und Tailwind CSS.",
        overview:
          "Taco ist der Zwergspitz meines Bruders, und das ist seine Website. Ich habe sie so aufgesetzt, dass die nächste kleine Website dieser Art mit demselben Code starten kann und nur neue Farben und neue Texte einsetzen muss.",
      },
      thoughts: {
        title: "Thoughts",
        tagline: "Gedanken, Fragmente und Notizen",
        description:
          "Thoughts ist eine kleine Seite, auf der ich Gedanken, Fragmente und Notizen aufschreibe, getrennt von diesem Portfolio. Beiträge sind MDX-Dateien, und in einem Gästebuch können Besucher eine eigene Notiz hinterlassen. Inspiriert von der persönlichen Seite von [Shu Ding](https://shud.in).",
        overview:
          "Thoughts ist meine Schreibseite, getrennt von diesem Portfolio: ein paar Seiten mit schlichtem Text und ein Gästebuch, in das sich jede Person eintragen kann. Ich habe sie im August 2025 als Next.js-App auf Vercel gebaut, mit den Beiträgen als MDX-Dateien und dem Gästebuch in Postgres.",
      },
      magi: {
        title: "magi",
        tagline: "Asynchrones Port-Scanning, korrekt gebaut",
        description:
          "magi ist ein schneller TCP- und UDP-Portscanner, geschrieben in Rust. Er scannt mit ganz normalen Verbindungen, braucht also kein Root, und meldet nur, was er wirklich beobachtet hat: Ein Port, den er nicht testen konnte, gilt als untestable statt als closed. Ein Befehl installiert ihn unter Linux, macOS oder Windows.",
        overview:
          "magi ist ein Kommandozeilen-Portscanner für TCP und UDP, in Rust auf tokio geschrieben, mit fertig gebauten Releases für Linux, macOS und Windows und einer kleinen Website unter magi.ysz.life. Der Kern des Scanners ist eine Bibliothek mit eigenen Integrationstests, und das Kommandozeilenprogramm ist eine dünne Schicht darüber.",
      },
      luma: {
        title: "Luma",
        tagline: "Eigene Keys, jedes Modell",
        description:
          "Luma ist eine Chat-App für alle grossen KI-Modelle: eigene API-Keys mitbringen und innerhalb eines Gesprächs zwischen Claude, GPT, Gemini, Grok und weiteren wechseln. Wer eine frühere Nachricht bearbeitet, verzweigt den Chat, und beide Pfade bleiben erhalten. Die Keys werden verschlüsselt, bevor sie gespeichert werden.",
        overview:
          "Luma ist eine Web-Chat-App für viele Modellanbieter, die mit den eigenen API-Keys der Nutzer läuft, gebaut mit Next.js, dem Vercel AI SDK und Supabase. Gespräche werden als Baum von Nachrichten gespeichert, und die Keys werden mit AES-256-GCM verschlüsselt und auf dem Server nur für die Anfrage entschlüsselt, die sie braucht.",
      },
      perspectas: {
        title: "perspectas.ch",
        tagline: "Beratungs-Website rund um einen gelben Punkt",
        description:
          "Die Website der [perspectas gmbh](https://www.perspectas.ch), einer Beratungs- und Recruiting-Firma bei Zürich, neu gebaut mit Next.js und Sanity. Jeder Text und jedes Bild liegt im CMS, die beiden Partner publizieren Änderungen also selbst. Das Design hat genau einen Akzent: den gelben Punkt aus dem Logo, der zugleich der Schlusspunkt der Headline ist.",
        overview:
          "Die perspectas gmbh ist eine Beratungs- und Recruiting-Firma in Wetzikon bei Zürich, geführt von zwei Partnern. Ihre Website ist deutschsprachig und richtet sich an zwei Zielgruppen zugleich: Unternehmen, die Hilfe in Personalfragen brauchen, und Menschen, die ihre nächste Stelle suchen.",
      },
      ura: {
        title: "Ura",
        tagline: "Schneemobil-Navigation für Finnland, auch offline",
        description:
          "Ura ist Schneemobil-Navigation für Finnland, für iOS und Android. Die App hat rund 2900 Routen und 3500 Orte wie Tankstellen, Cafés und Hütten auf dem Gerät und funktioniert darum auch ohne Empfang. Sie zeigt, ob man auf einer Route ist, und wenn nicht, wie weit die nächste entfernt ist.",
        overview:
          "Ich habe Ura bei nadlo entworfen und gebaut: die Fahrer-App für iPhone und Android und ura-app.com, die Website, die sie vorstellt. Die App ist in React und TypeScript geschrieben und läuft über Capacitor auf iPhone und Android, ihre Karte zeichnet MapLibre.",
      },
      montu: {
        title: "Montu",
        tagline:
          "Schweizer Bergtourenjournal, kartiert aus eigenen GPX-Dateien",
        description:
          "Montu ist ein Bergtourenjournal auf Deutsch, gebaut für einen Kunden, der die Touren selbst schreibt und fotografiert. Er lädt eine GPX-Datei hoch, und die Seite zeichnet die Route auf einer Geländekarte samt Höhenprofil. Touren, Fotos und alle übrigen Texte pflegt er im CMS, eine neue Tour braucht also keinen Entwickler.",
        overview:
          "Montu ist ein Journal über Schweizer Bergtouren auf Deutsch, von sommerlichen Überschreitungen bis zu Ski- und Splitboardtouren. Mein Kunde schreibt die Touren selbst und macht auch die Fotos. Jede Tourenseite ist sein Bericht über den Tag, mit Route, Zahlen und An- und Rückreise daneben für alle, die ihm folgen möchten.",
      },
      qr: {
        title: "QR",
        tagline: "QR-Codes gestalten und gleich gegenprüfen",
        description:
          "qr.ysz.life ist ein QR-Code-Generator, der komplett im Browser läuft. Punkte und Ecken gestalten, Verläufe und ein Logo ergänzen, dann als PNG, SVG, JPEG oder WebP exportieren. Ein eingebauter Scan-Test liest den fertigen Code zurück, damit klar ist, dass er sich noch scannen lässt, bevor er gedruckt wird.",
        overview:
          "qr.ysz.life ist ein QR-Code-Generator für gestaltete Codes: Punktformen, Farben und Verläufe sowie ein Logo in der Mitte. Weil gerade das Gestalten einen Code unlesbar machen kann, decodiert er exportierte Bilder auch selbst und prüft, ob sie sich noch scannen lassen.",
      },
      vault: {
        title: "Vault",
        tagline: "Keycloak, FastAPI und ein Realm aus Terraform",
        description:
          "Vault ist eine lokale Sandbox, um OpenID Connect zu lernen. Keycloak stellt die Tokens aus, ein FastAPI-Dienst prüft sie, und ein Next.js-Frontend zeigt Dashboards, die nach Rolle freigegeben sind. Die Identitätskonfiguration ist in Terraform deklariert, das Ganze lässt sich also mit einem Befehl abreissen und neu aufbauen.",
        overview:
          "Vault ist eine OpenID-Connect-Sandbox, die auf einem einzigen Rechner läuft, mit Keycloak und seiner Datenbank in Docker. Alles, was Keycloak braucht, vom Realm bis zum Demo-Benutzer, ist in Terraform geschrieben, sodass ein einziges terraform apply das ganze Identitäts-Setup aus dem Nichts neu aufbaut.",
      },
      fleetmap: {
        title: "Fleetmap",
        tagline: "Vom Handy im Lieferwagen auf den Büro-Bildschirm",
        description:
          "Fleetmap ist eine Live-Karte einer Lieferflotte. Das Handy jedes Lieferwagens meldet seine Position, und ein Bildschirm im Büro zeigt jeden Wagen in Bewegung, mit Stopps, ETA und Verspätung. Jeder Tag der letzten 30 Tage lässt sich aus der aufgezeichneten Strecke wieder abspielen. Gebaut mit Next.js, Supabase und MapLibre.",
        overview:
          "Ich habe Fleetmap bei nadlo für ein Lieferunternehmen in der Schweiz gebaut, als Bildschirm für die Wand seines Büros. Es ist eine Next.js-App auf Supabase; die Karte zeichnet MapLibre, die Strassenrouten und Ankunftszeiten berechnet OSRM.",
      },
      shipIt: {
        title: "Ship It by Christmas",
        tagline: "Eine kleine Agentur durch den Dezember, ein Türchen pro Tag",
        description:
          "Ship It by Christmas ist die Weihnachtskampagne von nadlo: ein 3D-Browsergame, in dem man eine kleine Digitalagentur durch den Dezember führt. Man nimmt Aufträge an, stellt ein Team ein und zieht in grössere Büros, und jeden Tag öffnet sich ein neues Adventstürchen. Das Büro ist mit Three.js in Code gebaut, und wer sich anmeldet, kommt auf eine öffentliche Rangliste, auf der ein Ergebnis erst zählt, wenn der Server die Züge der Agentur nach denselben Regeln nachgespielt hat.",
        overview:
          "Ich habe Ship It by Christmas bei nadlo als Weihnachtskampagne der Agentur für 2026 gebaut; seit dem 1. Dezember läuft es auf shipit.nadlo.ch. Es ist eine Next.js-App, deren Büro React Three Fiber zeichnet, und dieselben Regeln in TypeScript laufen im Browser und auf dem Server, der die Züge angemeldeter Spieler nachspielt, bevor ihr Ergebnis auf die Rangliste kommt.",
      },
      gameServer: {
        title: "Game-Server",
        tagline: "Siebzehn kleine Spiele für die App eines Kunden",
        description:
          "Ein Game-Server für die Mobile-App eines Kunden: siebzehn kleine Spiele, von Karten- und Brettspielen bis zu Rätseln und Arcade-Klassikern, die die App einzeln öffnet, jedes unter seiner eigenen Adresse und in den Farben der App. Sechzehn davon laufen auch ohne Verbindung. Ranglisten und Online-Partien laufen über Nakama, das Punkte und offene Räume in CockroachDB ablegt, und die Spiele und Nakama werden zusammen als ein Docker-Image ausgeliefert, das GitHub Actions bei jedem Release baut.",
        overview:
          "Ich habe den Game-Server im Mai und Juni 2026 bei nadlo für die Mobile-App eines Kunden gebaut: siebzehn kleine Spiele und den Server dahinter. Die Spiele sind eine einzige App in React und TypeScript mit einer Route pro Spiel; Ranglisten und Online-Räume laufen über Nakama, mit zwei Lua-Modulen von mir.",
      },
      worklifesparring: {
        title: "worklifesparring.ch",
        tagline: "Karriere-Sparring, in einer App mit perspectas.ch",
        description:
          "worklifesparring.ch ist die Karriere-Sparring-Website der perspectas gmbh, für erfahrene Fach- und Führungskräfte, die ihren nächsten Schritt klären wollen: die Angebote, ein kostenloser Check-in zum Buchen und Stimmen aus dem Sparring in eigenen Worten. Sie läuft in derselben Next.js-App wie perspectas.ch, die je nach Domain die passende Website ausliefert. So teilen sich beide einen Build, ein Deployment und ein Sanity-Projekt, auf einem Hosting-Abo, das genau eine Node.js-Website umfasst.",
        overview:
          "Auf worklifesparring.ch bietet die perspectas gmbh Karriere-Sparring an: Sparrings mit den beiden Partnern der Firma für erfahrene Fach- und Führungskräfte, die ihren nächsten Schritt klären wollen. Die Website ist deutschsprachig, und ich habe sie in die Next.js-App eingebaut, die schon perspectas.ch auslieferte. So bedient jetzt eine App beide Domains.",
      },
    },
  },
  skills: {
    title: "Fähigkeiten",
    subtitle: "Technologien und Tools, mit denen ich regelmässig arbeite.",
    groups: {
      languages: "Sprachen",
      frontend: "Frontend",
      backend: "Backend",
      infrastructure: "Infrastruktur",
      security: "Sicherheit",
      tools: "Tools",
    },
    levels: {
      1: "Am Lernen",
      2: "Grundkenntnisse",
      3: "Sicher",
      4: "Versiert",
      5: "Fortgeschritten",
    },
    usedIn: "In {count} Projekten verwendet",
    usedInOne: "In 1 Projekt verwendet",
    projectCount: "{count} Projekte",
    projectCountOne: "1 Projekt",
    everyProject: "Jedes Projekt",
  },
  notFound: {
    backHome: "Zurück zur Startseite",
  },
  colophon: {
    title: "Wie diese Website entstanden ist",
    lede: "In alten Büchern verrät die letzte Seite, wie das Ganze gemacht wurde. Das hier ist diese Seite.",
    built:
      "Es ist eine [React](https://react.dev)-App in [TypeScript](https://www.typescriptlang.org), gebaut mit [Vite](https://vite.dev), damit der Weg vom Speichern zum Bildschirm unsichtbar bleibt. Farbe und Raum kommen von [Tailwind CSS](https://tailwindcss.com) und [shadcn/ui](https://ui.shadcn.com) — Tokens, keine Rohpalette. Was sich in der Oberfläche bewegt, ist [Motion](https://motion.dev), und [GSAP](https://gsap.com) faltet den Titel einer Projektseite. Die Hintergründe sind WebGL-Shader, die meisten auf [three.js](https://threejs.org).",
    faces:
      "Die Schriften sind [Geist](https://vercel.com/font) zum Lesen, [Mona Sans](https://github.com/github/mona-sans) im breiten Schnitt für die Namen, [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) für Code und [Shippori Mincho B1](https://fonts.google.com/specimen/Shippori+Mincho+B1) für Tinte wie diese. Japanisch und Koreanisch sind in den Schriften gesetzt, die ein Apple-Gerät mitbringt, und überall sonst in [Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP) und [Noto Sans KR](https://fonts.google.com/noto/specimen/Noto+Sans+KR). Sie lebt auf [Vercel](https://vercel.com); der Quelltext liegt auf [GitHub](https://github.com/lyfe691/sola).",
    close: "Von Hand gesetzt in Zürich. Danke fürs Vorbeischauen.",
    back: "Zurück",
  },
  changelog: {
    title: "Changelog",
    subtitle:
      "Die live Git-Historie dieser Website. Einen Commit aufklappen, um die Nachricht, den Dateibaum und den Patch zu lesen.",
    empty: "Keine Commits vorhanden.",
    error: "Git-Historie konnte nicht geladen werden.",
    retry: "Erneut versuchen",
    older: "Ältere laden",
    viewOnGitHub: "Auf GitHub ansehen",
    thisDeploy: "dieses Deploy",
    truncated: "Diff gekürzt. Vollständiger Commit auf GitHub.",
    unavailable: "Patch ausgelassen (binär oder zu gross).",
    files: "{count} Dateien",
    expand: "Commit anzeigen",
    collapse: "Commit ausblenden",
    showMore: "Mehr anzeigen",
    showLess: "Weniger anzeigen",
    pr: "PR #{number}",
  },
  footer: {
    atw: "Über diese Website",
    madeWith: "Erstellt mit",
    by: "von",
    rights: "Alle Rechte vorbehalten.",
    navigation: "Navigation",
    connect: "Vernetzen",
    contact: "Kontakt",
    contactForm: "Kontaktformular",
    privacy: "Datenschutzerklärung",
    legal: "Rechtliches",
    changelog: "Changelog",
  },
  about: {
    title: "Über mich",
    intro:
      "Ich bin Yanis Sebastian Zürcher, {age}, Softwareentwickler aus Zürich. Zwei Jahre Informatik an der [WISS](https://www.wiss.ch). Das dazugehörige Praktikum mache ich bei [nadlo](https://nadlo.ch), bis Juli 2027.",
    hobbies:
      "Ich arbeite full-stack, aber UI und Design sind das, woran ich Spass habe. Ich mag es, rauszufinden, wie etwas aussehen und sich anfühlen soll — das ist der Teil der Arbeit, mit dem ich wirklich Zeit verbringen will.",
    philosophy: {
      title: "So arbeite ich",
      clean:
        "Code soll in sechs Monaten noch Sinn ergeben. Die cleveren Stellen schreibe ich um, bis sie langweilig sind.",
      simplicity:
        "Braucht ein Feature einen Absatz zur Erklärung, sind es wahrscheinlich zwei. Ich streiche, bis das Übrige offensichtlich ist.",
      learning:
        "Ich lerne, indem ich das Nächste baue, das ich noch nicht kann. Docs, Repos, und Sachen öffentlich kaputtmachen.",
    },
    interests: {
      title: "Interessen",
      nature: {
        title: "Draussen",
        description:
          "Ich versuche regelmässig rauszukommen — meist wandern, manchmal einfach lange Spaziergänge ohne Ziel. In der Schweiz ist das einfach; die Alpen sind nah, und ein paar Stunden auf dem Trail sind immer noch eine der besseren Arten, den Kopf freizubekommen nach zu vielen Stunden am Bildschirm.",
      },
      tech: {
        title: "Open Source",
        description:
          "Zu Open Source trage ich bei, wenn mich ein Projekt wirklich interessiert, nicht als Checklisten-Punkt. Das heisst meist Performance, Accessibility oder kleine Verbesserungen an Tools, die ich sowieso täglich nutze.",
      },
      learning: {
        title: "Lernen",
        description:
          "Neben der Schule lerne ich weiter mit einer Mischung aus Büchern, Dokumentation und ab und zu einem Kurs, wenn mir etwas neu ist. Gerade geht es viel um Systeme und wie Browser unter der Haube laufen — das fliesst direkt in die Projekte, die ich shippe.",
      },
      workspace: {
        title: "Setup",
        description:
          "Mein Schreibtisch ist absichtlich schlicht: zwei Monitore, eine mechanische Tastatur und wenig Zeug drumherum. Mir ist wichtiger, dass das Setup nicht im Weg steht, als Gadgets zu sammeln — dann kann ich mich hinsetzen und arbeiten, ohne vorher den halben Raum umzuräumen.",
      },
    },
    testimonials: {
      title: "Referenzen",
      link: "Mit mir arbeiten",
      viewMore: "Mehr anzeigen",
      visitWebsite: "Website besuchen",
      website: "Website",
      roleAtCompany: "{role} bei {company}",
      viewLinkedIn: "LinkedIn ansehen",
      modalTitle: "Referenz",
      modalDescription: "Vollständige Referenz von {author}",
      items: {
        koenitzer: {
          quote:
            "Mit Yanis in jedem Fach der Softwareentwicklung (IT) zusammenzuarbeiten war ein echtes Highlight. Seine technischen Fähigkeiten, seine Zuverlässigkeit und sein Problemlösungsvermögen waren auf einem anderen Niveau. Ein wirklich aussergewöhnlicher Entwickler und Teamkollege.",
          role: "Praktikant",
        },
        bichsel: {
          quote:
            "Die Zusammenarbeit mit Yanis war eine fantastische Erfahrung. Er hat mich durch jedes Fach getragen, immer wieder kreative Lösungen für komplexe Probleme gefunden und alles pünktlich geliefert. Ein wirklich aussergewöhnlicher Entwickler.",
          role: "Praktikant",
        },
        venzin: {
          quote:
            "Yanis vereint auf seltene Weise technisches Können mit einem Gespür für Design. Das WISS Forum, das er für uns entwickelt hat, hat alle Erwartungen übertroffen und unsere Online-Präsenz deutlich verbessert.",
          role: "Dozent",
        },
      },
    },
    certifications: {
      link: "Zertifikate",
    },
    resume: {
      buttonLabel: "Lebenslauf",
      title: "Lebenslauf",
      description:
        "Zwei Seiten, auf Deutsch oder Englisch. Adresse und Telefonnummer sind hier geschwärzt; die vollständige Fassung gibt es per [E-Mail](mailto:yanis.sebastian.zuercher@gmail.com).",
      languageLabel: "Sprache",
      read: "Hier lesen",
      download: "PDF herunterladen",
      open: "PDF öffnen",
      back: "Zurück",
      failed:
        "Liess sich hier nicht darstellen. Öffnen Sie stattdessen das PDF.",
    },
    github: {
      title: "GitHub-Aktivität",
      overview: "Übersicht",
      totalCount: "{{count}} Beiträge in {{year}}",
      totalCountLastYear: "{{count}} Beiträge im letzten Jahr",
      legendLess: "Weniger",
      legendMore: "Mehr",
      dayTooltip: "{count} Beiträge am {date}",
      loadError: "Beitragsdaten konnten gerade nicht geladen werden.",
    },
    philosophyLabels: {
      clean: "Lesbarer Code",
      simplicity: "Weniger, nicht mehr",
      learning: "Bauen zum Lernen",
    },
  },
  contact: {
    title: "Kontakt",
    description:
      "Haben Sie eine Frage oder möchten Sie zusammenarbeiten? Kontaktieren Sie mich!",
    formTitle: "Nachricht senden",
    reachOut: "Oder erreiche mich direkt",
    formNote:
      "Versand über [Formspree](https://formspree.io) · [Datenschutzerklärung](/privacy)",
    expectations: {
      title: "Was Sie erwartet",
      items: [
        "Eine Antwort innerhalb von ein, zwei Tagen",
        "Ein klares, unverbindliches Gespräch über Ihre Idee",
        "Ehrliche Einschätzung zu Umfang, Zeitplan und Passung",
        "Ihre Angaben werden nur für die Antwort verwendet",
      ],
    },
    nameLabel: "Name",
    namePlaceholder: "Ihr Name",
    emailLabel: "E-Mail",
    emailPlaceholder: "ihre.email@beispiel.com",
    messageLabel: "Nachricht",
    messagePlaceholder: "Ihre Nachricht hier...",
    send: "Nachricht senden",
    sending: "Wird gesendet...",
    successMessage: "Danke für Ihre Nachricht! Ich melde mich bald bei Ihnen.",
    errorMessage: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
    subjectLabel: "Betreff",
    subjectPlaceholder: "Betreff eingeben",
    validation: {
      nameRequired: "Bitte geben Sie Ihren Namen ein.",
      emailRequired: "Bitte geben Sie Ihre E-Mail ein.",
      emailInvalid: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      subjectRequired: "Bitte geben Sie einen Betreff ein.",
      messageRequired: "Bitte geben Sie eine Nachricht ein.",
    },
  },
  services: {
    title: "Dienstleistungen",
    getStarted: "Jetzt starten",
    services: {
      fullstack: {
        title: "Full-Stack-Entwicklung",
        price: "ab CHF 75/h",
        features: [
          "Responsive Webanwendungen",
          "RESTful API-Entwicklung",
          "Datenbankdesign und -implementierung",
          "Leistungsoptimierung",
        ],
      },
      frontend: {
        title: "Frontend-Entwicklung",
        price: "ab CHF 65/h",
        features: [
          "React-Entwicklung",
          "UI/UX-Implementierung",
          "Animationen und Interaktivität",
          "Mobile-First-Design",
        ],
      },
      backend: {
        title: "Backend-Entwicklung",
        price: "ab CHF 70/h",
        features: [
          "API-Architektur",
          "Datenbankverwaltung",
          "Server-Optimierung",
          "Sicherheitsmassnahmen",
        ],
      },
    },
    page: {
      statement:
        "Websites, Web-Apps und die Backends dahinter, gebaut in Zürich.",
      offeringsLabel: "Was ich mache",
      offerings: {
        websites: {
          name: "Websites",
          line: "Firmen- und Produktseiten, die schnell laden und sich auf jedem Bildschirm gut lesen.",
        },
        apps: {
          name: "Web-Apps",
          line: "Produkte, bei denen sich Menschen anmelden und die sie täglich nutzen, vom ersten Bildschirm bis zur Datenbank.",
        },
        backend: {
          name: "Backends",
          line: "APIs, Datenbanken, Anmeldung und die Infrastruktur, auf der sie laufen.",
        },
      },
      cta: "Kontaktieren Sie mich",
      closing: {
        title: "Etwas, das gebaut werden soll?",
        line: "Schreiben Sie mir ein paar Zeilen dazu, und ich sage Ihnen, ob ich die richtige Person dafür bin.",
      },
    },
    contactTemplate: {
      inquiry: "Anfrage",
      greeting: "Hallo Yanis,",
      interested: "Ich interessiere mich für Ihre {service}-Dienstleistungen.",
      discuss: "Ich möchte Folgendes besprechen:",
      closing: "Ich freue mich auf Ihre Antwort!",
    },
  },
  errorBoundary: {
    title: "Etwas ist schiefgelaufen",
    message:
      "Ein unerwarteter Fehler ist aufgetreten. Ein Neuladen der Seite behebt das meistens.",
    reload: "Neu laden",
  },
} satisfies Translation;
