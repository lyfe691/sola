/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */
import type { WorkKey } from "../experience.ts";

export const en = {
  seo: {
    home: {
      description:
        "Software developer based in Zürich, focusing on scalable, fast, and thoughtfully designed systems across infrastructure, identity, and interfaces.",
    },
    about: {
      description:
        "Yanis Sebastian Zürcher — {age}, Zürich. Full-stack developer, background, GitHub activity, and how I work.",
    },
    projects: {
      description:
        "A curated selection of my projects across full‑stack, frontend, backend, and tooling.",
    },
    skills: {
      description:
        "Technologies and tools I use, from React and TypeScript to Spring Boot and Docker.",
    },
    experience: {
      description:
        "Internships at nadlo and Gesundheitswelt Zollikerberg, freelance websites, and the WISS programme that ends with the EFZ in application development in 2027.",
    },
    contact: {
      description:
        "Get in touch about projects, collaboration, or opportunities.",
    },
    services: {
      description:
        "Websites, web apps and the backends behind them, built in Zürich.",
    },
    privacy: {
      description:
        "What sola.ysz.life processes and who receives it: hosting, analytics, the contact form, third-party requests, browser storage, and your rights.",
    },
    notFound: {
      description: "The requested resource could not be found.",
    },
    certifications: {
      description: "Certifications and credentials, with verification links.",
    },
    changelog: {
      description:
        "Git log of sola — commits, file trees, and patches from the GitHub history.",
    },
  },
  certifications: {
    title: "Certifications",
    subtitle:
      "Courses and exams I've passed. Open a certificate to read it in full.",
    certificateAlt: "{title}, issued by {issuer}",
    empty: "No certifications published yet.",
    verify: "Verify",
    expired: "Expired",
    credentialId: "Credential ID",
    expires: "Expires",
    viewPdf: "View PDF",
  },
  common: {
    home: "Home",
    present: "Present",
    overview: "Overview",
    a11y: {
      openMenu: "Open menu",
      closeMenu: "Close menu",
      contactTopics: "Choose what it's about",
      primaryNav: "Primary",
      toggleLanguage: "Toggle language",
      toggleTheme: "Toggle theme",
      commandPalette: "Command palette",
      commandPaletteHint: "Search for a command to run…",
      scrollToTop: "Scroll to top",
      terminal: "Terminal",
      browserBack: "Back",
      browserForward: "Forward",
      browserReload: "Reload",
      browserWindow: "Browser window showing {url}",
      browserPages: "Pages",
      codeSteps: "Code steps",
    },
    menu: {
      appearance: "Appearance",
      themes: "Themes",
      customThemes: "Custom themes",
      background: "Backgrounds",
    },
    diff: {
      showDiff: "Show git diff",
      exit: "Hide git diff",
      hint: "Shows the last commit that touched the current page.",
      deployed: "The commit this deployment was built from.",
      noChanges: "No recorded changes for this page.",
      viewOnGitHub: "View on GitHub",
      error: "Couldn't load the diff.",
      retry: "Try again",
      unavailable: "No text diff for this file.",
      truncated: "Truncated — view the full diff on GitHub.",
      file: "file",
      files: "files",
      filesNav: "Files in this commit",
    },
    backgroundHints: {
      section: "Some backgrounds look significantly better in dark mode.",
    },
    callout: {
      title: "Make it yours",
      content:
        "{themes} themes and {backgrounds} animated backgrounds, all in this menu.",
      open: "Take a look",
      done: "Got it",
    },
    none: "None",
    search: "Search",
    searchSite: "Search the site…",
    searchProjects: "Search projects…",
    copied: "Copied.",
    copyCode: "Copy code",
    copyFailed: "Couldn't copy code.",
    wrapLines: "Wrap lines",
    command: {
      placeholder: "Search the site or run a command…",
      scopedPlaceholder: "Search…",
      noResultsFor: "No results for “{query}”",
      noResultsHint: "Try a project, a technology or a page.",
      groups: {
        navigation: "Navigation",
        theme: "Theme",
        language: "Language",
        background: "Background",
        sections: "Project details",
      },
      footer: {
        navigate: "Navigate",
        select: "Select",
        close: "Close",
      },
    },
    techStack: "Tech Stack",
    links: "Links",
    chromeStore: "Chrome Store",
    visitSite: "Visit Site",
    sourceCode: "Source Code",
    sourcePrivate: "The source code is private.",
    linkPrivate: "The live app is private.",
    demo: "Demo",
    moreProjects: "More Projects",
    onThisPage: "On this page",
    onlyInEnglish: "This article is only available in English for now.",
    linkToSection: "Link to section: {title}",
    close: "Close",
    expandImage: "Expand image",
    expandImageNamed: "Expand image: {alt}",
    expandedImage: "Expanded image",
    previousImage: "Previous image",
    nextImage: "Next image",
    imageOf: "Image {current} of {total}",
    expandVideo: "Expand video",
    expandVideoNamed: "Expand video: {alt}",
    play: "Play",
    pause: "Pause",
    videoPosition: "Playback position",
    moreOnGithub: "More on GitHub",
    view: "View",
    update: {
      title: "Site's been updated",
      description: "Refresh the page to see what's new.",
      later: "Later",
      refresh: "Refresh",
      dismiss: "Dismiss",
    },
  },
  feed: {
    recentActivity: "Recent Activity",
    lastEvents: "Last {count} events",
    noActivity: "No recent activity",
    loadError: "Couldn't load recent activity",
    checkBack: "Check back later for updates",
    moreSuffix: "more",
    commit: "{count} commit",
    commits: "{count} commits",
  },
  nav: {
    viewAll: "View all",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    contact: "Contact",
    services: "Services",
  },
  i18n: {
    detectedNote: "Detected: {lang}",
  },
  index: {
    greeting: "Hello, I'm ",
    description1:
      "{age}-year-old software developer based in Zurich, Switzerland.",
    description2: "I build scalable, fast, and thoughtfully designed systems.",
    description3: "Working across infrastructure, identity, and interfaces.",
    description4: "Focused on structure, clarity, and precision.",
    nameSwitch: "switch name",
    currentlyWorkingOn: "Currently working on {projects}",
    currentProjects: "Current projects",
    contactMe: "Contact me",
    viewProjects: "View projects",
  },
  experience: {
    title: "Experience",
    subtitle:
      "Two internships, freelance websites on the side, and the four-year WISS programme the internships are part of.",
    sections: {
      work: "Work",
      education: "Education",
    },
    chips: {
      onsite: "On-site",
      remote: "Remote",
      hybrid: "Hybrid",
      internship: "Internship",
      full_time: "Full-time",
      part_time: "Part-time",
      contract: "Contract",
      freelance: "Freelance",
    },

    nadlo: {
      role: "Full Stack Software Developer",
      company: "nadlo",
      location: "Baden, Switzerland",
      description:
        "nadlo is a web agency in Baden. I build its own product and its client projects there. The internship is the practical part of my WISS programme and runs until July 2027.",
      achievements: [
        "Designed and built Ura, nadlo's own product: a snowmobile navigation app for iPhone and Android, written in React with Capacitor and MapLibre, and the Next.js website that introduces it.",
        "Built Fleetmap, a live map of a delivery fleet for a delivery company, on Next.js, Supabase and MapLibre.",
        "Built a game server for a client's mobile app on Nakama, with Docker and GitHub Actions.",
        "Now building a browser game for nadlo's Christmas campaign, with Next.js, Three.js and Supabase.",
      ],
    },
    freelance: {
      role: "Freelance Web Developer",
      company: "Self-employed",
      location: "Zürich, Switzerland",
      description:
        "Websites I build on the side, on Next.js with a CMS, so their owners edit the content themselves.",
      achievements: [
        "perspectas.ch, the website of a consulting and recruiting firm near Zürich, on Next.js and Sanity. Its two partners edit every text and image themselves.",
        "worklifesparring.ch, a second site built in the same codebase as perspectas.ch.",
        "Montu, a journal of Swiss mountain tours, built for a client. A GPX upload draws each route on a Mapbox terrain map with its elevation profile.",
      ],
    },
    gz: {
      role: "IAM Developer",
      company: "Gesundheitswelt Zollikerberg",
      location: "Zollikerberg, Switzerland",
      description:
        "The first internship of my WISS programme, working on identity and access management.",
      achievements: [
        "Automated identity and access management workflows with PowerShell and Python.",
        "Maintained Active Directory and provisioned user accounts.",
        "Worked on improvements to the IT infrastructure.",
        "Earned Microsoft's Applied Skills credential for creating and managing canvas apps in Power Apps (October 2025).",
      ],
    },
    wiss: {
      role: "Computer Scientist EFZ, Application Development",
      company: "WISS",
      location: "Zürich, Switzerland",
      description:
        "A four-year programme that ends with the EFZ in application development in summer 2027. The first two years were full-time school, from August 2023 to July 2025. The last two are internships: first at Gesundheitswelt Zollikerberg, now at nadlo.",
      achievements: [
        "ChatApp, a real-time chat with rooms, on Spring Boot, MongoDB and WebSockets, built for a school module.",
        "A Docker Compose setup that runs MediaWiki, Nextcloud and Gogs side by side, built and documented with a classmate.",
        "WISS Forum, a forum with a React and TypeScript frontend and a Spring Boot and MongoDB backend, built for school modules.",
      ],
    },
    sek: {
      role: "Sek A",
      company: "Lachenzelg",
      location: "Zürich, Switzerland",
      description: "Three years of secondary school in Zürich, at Sek A level.",
      achievements: [
        "Built an environment in Unreal Engine as my final project.",
      ],
    },
  },
  projects: {
    title: "Projects",
    viewDetails: "View Details",
    viewGithub: "View Code",
    sortBy: "Sort by",
    sortOptions: {
      featured: "Featured",
      newest: "Newest",
      oldest: "Oldest",
      name: "Name (A–Z)",
    },
    origin: {
      label: "Project type",
      all: "All",
      personal: "Personal",
      work: "Work",
    },
    personalProject: "Personal project",
    role: {
      nadlo: {
        label: "Built at nadlo",
        sourcePrivate: "Built at nadlo, so the source code is private.",
      },
      freelance: {
        label: "Freelance project",
        sourcePrivate: "A freelance project, so the source code is private.",
      },
    } satisfies Partial<
      Record<WorkKey, { label: string; sourcePrivate: string }>
    >,
    empty: "Nothing here yet",
    emptyDescription: "Projects of this kind will show up here once they ship.",
    visitProject: "Visit Project",
    list: {
      codeExtractor: {
        title: "Website Code Extractor",
        tagline: "Any website's code as one ZIP",
        description:
          "Website Code Extractor is a Chrome and Edge extension that downloads a website's HTML, CSS, JavaScript and images as one ZIP file, with the folder structure kept. One click, no setup. It has about 7,000 users on the Chrome Web Store and works best on static sites.",
        overview:
          "Website Code Extractor is a one-button Chrome and Edge extension for saving a page to study how it's built. The ZIP it downloads opens straight from the folder, because the stylesheets, scripts and images its HTML references are saved next to it and linked by their new paths.",
      },
      applicare: {
        title: "AppliCare",
        tagline: "Every job application in one place",
        description:
          "AppliCare keeps track of your job applications. Add each one with its status, from applied to offer, attach tasks with deadlines, and follow your progress on a dashboard with a success rate and a timeline. Built with React, Ant Design, Spring Boot and MongoDB.",
        overview:
          "AppliCare is a job-application tracker I built end to end, from the React interface to the Java API and the database behind it. The API ties every request to its user through a signed token, so each account only ever sees its own applications and tasks.",
      },
      osint: {
        title: "OSINT Website",
        tagline: "Sharpen your investigative instincts",
        description:
          "OSINT Exercises is a site for practising open-source intelligence: finding information from public sources. Each exercise gives a background and a set of tasks, from easy to expert, and anyone can submit a new exercise through the site.",
      },
      chatapp: {
        title: "ChatApp",
        tagline: "Real-time rooms, built on Spring Boot",
        description:
          "ChatApp is a real-time chat platform: create an account, verify your e-mail, and talk in rooms you create or join. Messages travel over WebSockets, with Spring Boot and MongoDB behind them. Built for a school module.",
      },
      vmDetector: {
        title: "Virtual Machine Detector",
        tagline: "Know when you're running in a VM",
        description:
          "A small Java tool that tells you whether it is running inside a virtual machine. It checks the BIOS, the CPU, the network card's MAC address and the Windows registry for the traces a hypervisor leaves behind.",
      },
      viewCounter: {
        title: "View Counter",
        tagline: "A page view counter on Redis",
        description:
          "A page view counter: every visit to the home page adds one, and the count lives in Redis, so it survives a restart. A small Spring Boot project for learning how Redis fits into a Java web app.",
      },
      dockerService: {
        title: "Docker Service Deployment",
        tagline: "MediaWiki, Nextcloud, and Gogs in Compose",
        description:
          "A Docker Compose setup that runs MediaWiki, Nextcloud and Gogs side by side, with persistent data and Portainer to watch over them. A school project, built and documented together with Benicio Von Felten.",
      },
      phishing: {
        title: "Phishing Website Tutorial",
        tagline: "A hands-on look at how phishing pages work",
        description:
          "A step-by-step look at how a phishing page is put together, written so you can recognise one when you see it. For education only.",
      },
      otw: {
        title: "OverTheWire Guide",
        tagline: "Bandit, levels 0 to 14",
        description:
          "A walkthrough of the first fifteen levels, 0 to 14, of [OverTheWire's Bandit](https://overthewire.org/wargames/bandit/) wargame. Each level has its task and the solution, shown as the commands and their output, and an overview says in a line what every level is about.",
      },
      sola: {
        title: "Sola",
        tagline: "Modern portfolio in React and TypeScript",
        description:
          "Sola is my personal website, the one you're on right now. It's built with React, TypeScript, and Tailwind CSS, and is designed to showcase my projects, skills, and experience in a clean and modern way.",
        overview:
          "Sola is my portfolio site, built with React, TypeScript and Tailwind CSS. Its themes are sets of colour tokens that every component reads instead of fixed colours, so switching one recolours the whole site at once, down to the animated background behind the page.",
      },
      kinoa: {
        title: "Kinoa",
        tagline: "Free streaming, no noise",
        description:
          "Kinoa is a free streaming site for films and series. Open a title and press play on the same page, no account needed; with an account you get a public @handle, a watchlist, a feed and messages, and Watch Together rooms where friends follow one host's playback. Titles come from TMDB, and the video plays in embedded players from third-party hosters.",
        overview:
          "Kinoa is a free site for films and series with a social layer around the player: profiles, a feed, comments, messages and Watch Together rooms. I've built it since November 2025 as a Next.js app on Supabase, and around 40,000 people use it each month.",
      },
      self: {
        title: "Self",
        tagline: "Neofetch, reimagined for Windows",
        description:
          "Self shows your system information in the terminal next to an image or ASCII art, the way Neofetch does on Linux, but for Windows. It installs with one PowerShell command, renders images as coloured blocks or braille, and has themes you can configure. Written in Python.",
        overview:
          "Self brings Neofetch's picture-and-facts screen to Windows PowerShell. I wrote it in Python in May 2025; it installs per user with one PowerShell command and is configured with a short setup wizard.",
      },
      taco: {
        title: "Taco",
        tagline: "A dog's website, built as a reusable template",
        description:
          "Taco is a website about my brother's dog, built as a template I can reuse: pages in English, Spanish and Japanese with automatic language detection, a blog, a gallery and a contact page. Built with Next.js, TypeScript and Tailwind CSS.",
        overview:
          "Taco is my brother's Pomeranian, and this is his website. I set it up so the next small site of its kind can start from the same code and only swap in new colours and new text.",
      },
      thoughts: {
        title: "Thoughts",
        tagline: "Reflections, fragments, and notes",
        description:
          "Thoughts is a small site where I write reflections, fragments and notes, separate from this portfolio. Posts are MDX files, and a guestbook lets visitors leave a note of their own. Inspired by [Shu Ding](https://shud.in)’s personal site.",
        overview:
          "Thoughts is my writing site, kept apart from this portfolio: a few pages of plain text and a guestbook that anyone can sign. I built it in August 2025 as a Next.js app on Vercel, with the posts as MDX files and the guestbook in Postgres.",
      },
      magi: {
        title: "magi",
        tagline: "Async port scanning, built to be correct",
        description:
          "magi is a fast TCP and UDP port scanner written in Rust. It scans with ordinary connections, so it needs no root, and it only reports what it actually observed: a port it could not test is marked untestable instead of closed. One command installs it on Linux, macOS or Windows.",
        overview:
          "magi is a command-line port scanner for TCP and UDP, written in Rust on tokio, with prebuilt releases for Linux, macOS and Windows and a small site at magi.ysz.life. The scanning core is a library with its own integration tests, and the command-line tool is a thin layer over it.",
      },
      luma: {
        title: "Luma",
        tagline: "Bring your own keys, talk to any model",
        description:
          "Luma is a chat app for every major AI model: bring your own API keys and switch between Claude, GPT, Gemini, Grok and more within one conversation. Edit any earlier message and the chat branches, keeping both paths. Your keys are encrypted before they are stored.",
        overview:
          "Luma is a web chat app for many model providers that runs on the user's own API keys, built with Next.js, the Vercel AI SDK and Supabase. Conversations are stored as a tree of messages, and keys are encrypted with AES-256-GCM and decrypted on the server only for the request that uses them.",
      },
      perspectas: {
        title: "perspectas.ch",
        tagline: "A consulting site built around one yellow dot",
        description:
          "The website of [perspectas gmbh](https://www.perspectas.ch), a consulting and recruiting firm near Zürich, rebuilt on Next.js and Sanity. Every text and image lives in the CMS, so the two partners publish changes themselves. The design has one accent: the yellow dot from their logo, which doubles as the headline's full stop.",
        overview:
          "perspectas gmbh is a consulting and recruiting firm in Wetzikon, near Zürich, run by two partners. Its website is in German and speaks to two audiences at once: companies that need help with staffing, and people looking for their next role.",
      },
      ura: {
        title: "Ura",
        tagline: "Snowmobile navigation for Finland, even offline",
        description:
          "Ura is snowmobile navigation for Finland, on iOS and Android. It carries around 2,900 routes and 3,500 places like fuel stations, cafés and huts on the phone, so it works where there is no signal. It tells you whether you are on a route, and when you aren't, how far away the nearest one is.",
        overview:
          "I designed and built Ura at nadlo: the rider app for iPhone and Android, and ura-app.com, the website that introduces it. The app is written in React and TypeScript and runs on both phones through Capacitor, with its map drawn by MapLibre.",
      },
      montu: {
        title: "Montu",
        tagline: "Swiss mountain journal, mapped from its GPX files",
        description:
          "Montu is a mountain-tour journal in German, built for a client who writes the tours and takes the photos himself. He uploads a GPX file, and the page draws the route on a terrain map with its elevation profile. Tours, photos and every other text are edited in a CMS, so publishing a new tour needs no developer.",
        overview:
          "Montu is a journal of Swiss mountain tours in German, from summer crossings to ski and splitboard tours. My client writes the tours and takes the photos himself. Each tour page is his account of the day, with the route, the figures and the way there and back alongside for anyone who wants to follow it.",
      },
      qr: {
        title: "QR",
        tagline: "Styled QR codes, with a decoder attached",
        description:
          "qr.ysz.life is a QR code generator that runs entirely in your browser. Style the dots and corners, add gradients and a logo, then export as PNG, SVG, JPEG or WebP. A built-in scan test reads the finished code back, so you know it still scans before you print it.",
        overview:
          "qr.ysz.life is a QR code generator for styled codes: dot shapes, colours and gradients, and a logo in the middle. Because styling is what breaks a code, it also decodes exported images to check that they still scan.",
      },
      vault: {
        title: "Vault",
        tagline: "Keycloak, FastAPI and a realm defined in Terraform",
        description:
          "Vault is a local sandbox for learning OpenID Connect. Keycloak issues the tokens, a FastAPI service verifies them, and a Next.js frontend shows dashboards gated by role. The identity setup is declared in Terraform, so the whole thing can be torn down and rebuilt with one command.",
        overview:
          "Vault is an OpenID Connect sandbox that runs on one machine, with Keycloak and its database in Docker. Everything Keycloak needs, from the realm to the demo user, is written in Terraform, so one terraform apply rebuilds the whole identity setup from nothing.",
      },
      fleetmap: {
        title: "Fleetmap",
        tagline: "Van phones stream GPS to an office TV",
        description:
          "Fleetmap is a live map of a delivery fleet. Each van's phone reports its position, and a screen in the office shows every van moving, with its stops, ETA and how late it is running. Any day from the last 30 can be replayed from the recorded track. Built with Next.js, Supabase and MapLibre.",
        overview:
          "I built Fleetmap at nadlo for a delivery company in Switzerland, as a screen for its office wall. It is a Next.js app on Supabase, with the map drawn by MapLibre and the road routes and arrival times worked out by OSRM.",
      },
      shipIt: {
        title: "Ship It by Christmas",
        tagline: "Run a tiny agency through December, one door a day",
        description:
          "Ship It by Christmas is nadlo's Christmas campaign: a 3D browser game in which you run a tiny digital agency through December. You take on jobs, hire a team and move into bigger offices, and a new Advent door opens each day. The office is built in code with Three.js, and players who sign in go on a public leaderboard, where a score counts only once the server has replayed the agency's moves under the same rules.",
        overview:
          "I built Ship It by Christmas at nadlo as the agency's Christmas campaign for 2026, and it opened at shipit.nadlo.ch on 1 December. It is a Next.js app with the office drawn in React Three Fiber, and the same TypeScript rules run in the browser and on the server, which replays a signed-in player's moves before their score goes on the leaderboard.",
      },
      gameServer: {
        title: "Game Server",
        tagline: "Seventeen small games for a client's app",
        description:
          "A game server for a client's mobile app: seventeen small games, from card and board games to puzzles and arcade classics, which the app opens one at a time, each at its own address and in the app's own colours. Sixteen of them also play without a connection. Leaderboards and online matches go through Nakama, which keeps scores and open rooms in CockroachDB, and the games and Nakama ship together as one Docker image that GitHub Actions builds for each release.",
        overview:
          "I built the game server at nadlo in May and June 2026 for a client's mobile app: seventeen small games and the server behind them. The games are one React and TypeScript app with a route for each, and leaderboards and online rooms run on Nakama, with two Lua modules of mine.",
      },
      worklifesparring: {
        title: "worklifesparring.ch",
        tagline: "Career sparring, in one app with perspectas.ch",
        description:
          "worklifesparring.ch is the career-sparring site of perspectas gmbh, for experienced specialists and managers working out their next step: the offers, a free check-in to book, and past clients telling it in their own words. It runs in the same Next.js app as perspectas.ch, which serves whichever site the domain asks for, so the two share one build, one deployment and one Sanity project, on a hosting plan that covers a single Node.js site.",
        overview:
          "worklifesparring.ch is where perspectas gmbh offers career sparring: sessions with the firm's two partners for experienced specialists and managers who are working out their next step. The site is in German, and I built it into the Next.js app that already served perspectas.ch, so one app now answers for both domains.",
      },
    },
  },
  skills: {
    title: "Skills",
    subtitle: "Technologies and tools I work with regularly.",
    groups: {
      languages: "Languages",
      frontend: "Frontend",
      backend: "Backend",
      infrastructure: "Infrastructure",
      security: "Security",
      tools: "Tools",
    },
    levels: {
      1: "Learning",
      2: "Familiar",
      3: "Comfortable",
      4: "Proficient",
      5: "Advanced",
    },
    usedIn: "Used in {count} projects",
    usedInOne: "Used in 1 project",
    projectCount: "{count} projects",
    projectCountOne: "1 project",
    everyProject: "Every project",
  },
  notFound: {
    backHome: "Go back home",
  },
  colophon: {
    title: "How this website was made",
    lede: "In old books, the last page tells you how the thing was made. This is that page.",
    built:
      "It is a [React](https://react.dev) app in [TypeScript](https://www.typescriptlang.org), built with [Vite](https://vite.dev) so the loop from save to screen stays out of the way. Colour and space come from [Tailwind CSS](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) — tokens, never a raw palette. What moves in the interface is [Motion](https://motion.dev), and [GSAP](https://gsap.com) folds the title of a project's deep dive. The backgrounds are WebGL shaders, most of them on [three.js](https://threejs.org).",
    faces:
      "The faces are [Geist](https://vercel.com/font) for the reading, [Mona Sans](https://github.com/github/mona-sans) set wide for the names, [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) for code, and [Shippori Mincho B1](https://fonts.google.com/specimen/Shippori+Mincho+B1) for ink like this. Japanese and Korean are set in the faces an Apple device brings, and in [Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP) and [Noto Sans KR](https://fonts.google.com/noto/specimen/Noto+Sans+KR) everywhere else. It lives on [Vercel](https://vercel.com); the source is on [GitHub](https://github.com/lyfe691/sola).",
    close: "Set by hand in Zürich. Thanks for stopping by.",
    back: "Go back",
  },
  changelog: {
    title: "Changelog",
    subtitle:
      "The live git history of this site. Expand a commit to read the message, the file tree, and the patch.",
    empty: "No commits to show.",
    error: "Couldn't load the git history.",
    retry: "Retry",
    older: "Load older",
    viewOnGitHub: "View on GitHub",
    thisDeploy: "this deploy",
    truncated: "Diff truncated. Full commit on GitHub.",
    unavailable: "Patch omitted (binary or too large).",
    files: "{count} files",
    expand: "Show commit",
    collapse: "Hide commit",
    showMore: "Show more",
    showLess: "Show less",
    pr: "PR #{number}",
  },
  footer: {
    atw: "about this website",
    madeWith: "Made with",
    by: "by",
    rights: "All rights reserved.",
    navigation: "Navigation",
    connect: "Connect",
    contact: "Contact",
    contactForm: "Contact Form",
    privacy: "Privacy Policy",
    legal: "Legal",
    changelog: "Changelog",
  },
  about: {
    title: "About",
    intro:
      "I'm Yanis Sebastian Zürcher, an {age}-year-old software developer based in Zürich. I studied Computer Science at [WISS](https://www.wiss.ch) for two years. I'm interning at [nadlo](https://nadlo.ch) through July 2027, as part of that program.",
    hobbies:
      "I work full-stack, but UI and design are what I enjoy. I like figuring out how something should look and how it should feel to use — that's the part of the work I actually want to spend time on.",
    philosophy: {
      title: "How I work",
      clean:
        "Code should still make sense in six months. I rewrite the clever bits until they're boring.",
      simplicity:
        "If a feature needs a paragraph to explain, it's probably two features. I cut until what's left is obvious.",
      learning:
        "I learn by building the next thing I don't know how to build yet. Docs, repos, and breaking stuff in public.",
    },
    interests: {
      title: "Interests",
      nature: {
        title: "Outdoors",
        description:
          "I try to get outside regularly — mostly hiking, sometimes just long walks with no destination. Living in Switzerland makes that easy; the Alps are close, and a few hours on a trail is still one of the better ways I know to clear my head after too many hours at a screen.",
      },
      tech: {
        title: "Open source",
        description:
          "I contribute to open source when a project actually catches my interest, not as a checklist item. That usually means performance work, accessibility fixes, or small quality-of-life improvements in tools I already use day to day.",
      },
      learning: {
        title: "Learning",
        description:
          "Outside of school I keep learning through a mix of books, documentation, and the occasional course when something is new to me. Lately that has been systems topics and how browsers actually work under the hood, which feeds straight back into the projects I ship.",
      },
      workspace: {
        title: "Setup",
        description:
          "My desk is simple on purpose: two monitors, a mechanical keyboard, and not a lot of clutter. I care more about having a setup that stays out of the way than about collecting gadgets, so I can sit down and work without rearranging half the room first.",
      },
    },
    testimonials: {
      title: "Testimonials",
      link: "Work with me",
      viewMore: "View more",
      visitWebsite: "Visit Website",
      website: "Website",
      roleAtCompany: "{role} at {company}",
      viewLinkedIn: "View LinkedIn",
      modalTitle: "Testimonial",
      modalDescription: "Full testimonial from {author}",
      items: {
        koenitzer: {
          quote:
            "Working with Yanis on every Software Engineering (IT) subject was a genuine highlight. His technical skills, reliability, and problem-solving were on another level. A truly exceptional developer and teammate.",
          role: "Intern",
        },
        bichsel: {
          quote:
            "Working with Yanis was a fantastic experience. He carried me through every subject, consistently bringing creative solutions to complex problems and delivering everything on time. Truly an exceptional developer.",
          role: "Intern",
        },
        venzin: {
          quote:
            "Yanis has a rare combination of technical skill and design sensibility. The WISS Forum he created for us exceeded all expectations and has significantly improved our online presence.",
          role: "Teacher",
        },
      },
    },
    certifications: {
      link: "Certifications",
    },
    resume: {
      buttonLabel: "Resume",
      title: "Resume",
      description:
        "Two pages, in English or German. My address and phone number are blacked out here; the full copy is an [email](mailto:yanis.sebastian.zuercher@gmail.com) away.",
      languageLabel: "Language",
      read: "Read it here",
      download: "Download PDF",
      open: "Open PDF",
      back: "Back",
      failed: "Couldn't render it here. Open the PDF instead.",
    },
    github: {
      title: "GitHub Activity",
      overview: "Overview",
      totalCount: "{{count}} contributions in {{year}}",
      totalCountLastYear: "{{count}} contributions in the last year",
      legendLess: "Less",
      legendMore: "More",
      dayTooltip: "{count} contributions on {date}",
      loadError: "Contribution data couldn't be loaded right now.",
    },
    philosophyLabels: {
      clean: "Readable code",
      simplicity: "Less, not more",
      learning: "Build to learn",
    },
  },
  contact: {
    title: "Get in Touch",
    description:
      "Have a question or want to work together? Feel free to reach out!",
    formTitle: "Send a message",
    reachOut: "Or reach me directly",
    formNote:
      "Sent with [Formspree](https://formspree.io) · [Privacy Policy](/privacy)",
    expectations: {
      title: "What to expect",
      items: [
        "A reply within a day or two",
        "A clear, no-pressure conversation about your idea",
        "Honest thoughts on scope, timeline, and fit",
        "Your details are only used to reply",
      ],
    },
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "your.email@example.com",
    messageLabel: "Message",
    messagePlaceholder: "Your message here...",
    send: "Send Message",
    sending: "Sending...",
    successMessage: "Thanks for your message! I'll get back to you soon.",
    errorMessage: "Something went wrong. Please try again.",
    subjectLabel: "Subject",
    subjectPlaceholder: "Enter your subject",
    validation: {
      nameRequired: "Please enter your name.",
      emailRequired: "Please enter your email.",
      emailInvalid: "Please enter a valid email address.",
      subjectRequired: "Please enter a subject.",
      messageRequired: "Please enter a message.",
    },
  },
  services: {
    title: "Services",
    getStarted: "Get Started",
    services: {
      fullstack: {
        title: "Full Stack Development",
        price: "from CHF 75/h",
        features: [
          "Responsive web applications",
          "RESTful API development",
          "Database design and implementation",
          "Performance optimization",
        ],
      },
      frontend: {
        title: "Frontend Development",
        price: "from CHF 65/h",
        features: [
          "React development",
          "UI/UX implementation",
          "Animation and interactivity",
          "Mobile-first design",
        ],
      },
      backend: {
        title: "Backend Development",
        price: "from CHF 70/h",
        features: [
          "API architecture",
          "Database management",
          "Server optimization",
          "Security implementation",
        ],
      },
    },
    page: {
      statement:
        "Websites, web apps and the backends behind them, built in Zürich.",
      offeringsLabel: "What I do",
      offerings: {
        websites: {
          name: "Websites",
          line: "Company and product sites that load fast and read well on any screen.",
        },
        apps: {
          name: "Web apps",
          line: "Products people sign in to and use every day, from the first screen to the database.",
        },
        backend: {
          name: "Backends",
          line: "APIs, databases, sign-in and the infrastructure they run on.",
        },
      },
      cta: "Get in touch",
      closing: {
        title: "Have something to build?",
        line: "Send me a few lines about it and I'll tell you whether I'm the right person for the job.",
      },
    },
    contactTemplate: {
      inquiry: "Inquiry",
      greeting: "Hi Yanis,",
      interested: "I'm interested in your {service} services.",
      discuss: "I'd like to discuss:",
      closing: "Looking forward to hearing from you!",
    },
  },
  errorBoundary: {
    title: "Something went wrong",
    message:
      "An unexpected error occurred. Reloading the page usually fixes it.",
    reload: "Reload",
  },
};

export type Translation = typeof en;
