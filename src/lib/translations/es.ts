/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */
import type { Translation } from "./en";

export const es = {
  seo: {
    home: {
      description:
        "Desarrollador de software con enfoque en sistemas escalables, rápidos y bien diseñados: infraestructura, identidad e interfaces.",
    },
    about: {
      description:
        "Yanis Sebastian Zürcher — {age}, Zúrich. Desarrollador full-stack: trayectoria, actividad en GitHub y cómo trabajo.",
    },
    projects: {
      description:
        "Selección de proyectos: full‑stack, frontend, backend y herramientas.",
    },
    skills: {
      description:
        "Tecnologías y herramientas: React, TypeScript, Spring Boot, Docker y más.",
    },
    experience: {
      description:
        "Prácticas en nadlo y en Gesundheitswelt Zollikerberg, sitios web como freelance y el programa de WISS que termina en 2027 con el EFZ en desarrollo de aplicaciones.",
    },
    contact: {
      description:
        "Ponte en contacto para proyectos, colaboración u oportunidades.",
    },
    services: {
      description:
        "Sitios web, aplicaciones web y los backends que hay detrás, hechos en Zúrich.",
    },
    privacy: {
      description:
        "Qué trata sola.ysz.life y quién lo recibe: alojamiento, analíticas, el formulario de contacto, solicitudes a terceros, almacenamiento del navegador y tus derechos.",
    },
    notFound: {
      description: "El recurso solicitado no se encontró.",
    },
    certifications: {
      description:
        "Certificaciones y credenciales, con enlaces de verificación.",
    },
    changelog: {
      description:
        "Git log de sola: commits, árboles de archivos y patches del historial de GitHub.",
    },
  },
  certifications: {
    title: "Certificaciones",
    subtitle:
      "Cursos y exámenes que he aprobado. Abre un certificado para leerlo completo.",
    certificateAlt: "{title}, emitido por {issuer}",
    empty: "Aún no hay certificaciones publicadas.",
    verify: "Verificar",
    expired: "Vencido",
    credentialId: "ID de credencial",
    expires: "Vence",
    viewPdf: "Ver PDF",
  },
  common: {
    home: "Inicio",
    present: "Presente",
    overview: "Resumen",
    a11y: {
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      contactTopics: "Elegir el tema",
      primaryNav: "Navegación principal",
      toggleLanguage: "Cambiar idioma",
      toggleTheme: "Cambiar tema",
      commandPalette: "Paleta de comandos",
      commandPaletteHint: "Busca un comando…",
      scrollToTop: "Volver arriba",
      terminal: "Terminal",
      browserBack: "Atrás",
      browserForward: "Adelante",
      browserReload: "Recargar",
      browserWindow: "Ventana del navegador con {url}",
      browserPages: "Páginas",
      codeSteps: "Pasos del código",
    },
    menu: {
      appearance: "Apariencia",
      themes: "Temas",
      customThemes: "Temas personalizados",
      background: "Fondos",
    },
    diff: {
      showDiff: "Mostrar git diff",
      exit: "Ocultar git diff",
      hint: "Muestra el último commit que modificó la página actual.",
      deployed: "El commit del que se construyó este despliegue.",
      noChanges: "No hay cambios registrados para esta página.",
      viewOnGitHub: "Ver en GitHub",
      error: "No se pudo cargar el diff.",
      retry: "Reintentar",
      unavailable: "No hay diff de texto para este archivo.",
      truncated: "Recortado: mira el diff completo en GitHub.",
      file: "archivo",
      files: "archivos",
      filesNav: "Archivos de este commit",
    },
    backgroundHints: {
      section: "Algunos fondos se ven mucho mejor en modo oscuro.",
    },
    callout: {
      title: "Hazlo tuyo",
      content:
        "{themes} temas y {backgrounds} fondos animados, todos en este menú.",
      open: "Explorar",
      done: "Entendido",
    },
    none: "Ninguno",
    search: "Buscar",
    searchSite: "Buscar en el sitio…",
    searchProjects: "Buscar proyectos…",
    copied: "Copiado.",
    copyCode: "Copiar código",
    copyFailed: "No se pudo copiar.",
    wrapLines: "Ajustar líneas",
    command: {
      placeholder: "Busca en el sitio o ejecuta un comando…",
      scopedPlaceholder: "Buscar…",
      noResultsFor: "Sin resultados para «{query}»",
      noResultsHint: "Prueba con un proyecto, una tecnología o una página.",
      groups: {
        navigation: "Navegación",
        theme: "Tema",
        language: "Idioma",
        background: "Fondo",
        sections: "Detalles de proyectos",
      },
      footer: {
        navigate: "Navegar",
        select: "Seleccionar",
        close: "Cerrar",
      },
    },
    techStack: "Tecnologías",
    links: "Enlaces",
    chromeStore: "Chrome Web Store",
    visitSite: "Visitar sitio",
    sourceCode: "Código fuente",
    sourcePrivate: "El código fuente es privado.",
    linkPrivate: "La app en vivo es privada.",
    demo: "Demo",
    moreProjects: "Más proyectos",
    onThisPage: "En esta página",
    onlyInEnglish: "Por ahora, este artículo solo está disponible en inglés.",
    linkToSection: "Enlace a la sección: {title}",
    close: "Cerrar",
    expandImage: "Ampliar imagen",
    expandImageNamed: "Ampliar imagen: {alt}",
    expandedImage: "Imagen ampliada",
    previousImage: "Imagen anterior",
    nextImage: "Imagen siguiente",
    imageOf: "Imagen {current} de {total}",
    expandVideo: "Ampliar vídeo",
    expandVideoNamed: "Ampliar vídeo: {alt}",
    play: "Reproducir",
    pause: "Pausar",
    videoPosition: "Posición de reproducción",
    moreOnGithub: "Más en GitHub",
    view: "Ver",
    update: {
      title: "Actualicé el sitio",
      description: "Recarga la página para ver los cambios.",
      later: "Más tarde",
      refresh: "Actualizar",
      dismiss: "Cerrar",
    },
  },
  feed: {
    recentActivity: "Actividad reciente",
    lastEvents: "Últimos {count} eventos",
    noActivity: "No hay actividad reciente",
    loadError: "No se pudo cargar la actividad reciente",
    checkBack: "Vuelve más tarde para ver novedades",
    moreSuffix: "más",
    commit: "{count} commit",
    commits: "{count} commits",
  },
  nav: {
    viewAll: "Ver todo",
    about: "Sobre mí",
    experience: "Experiencia",
    projects: "Proyectos",
    skills: "Habilidades",
    contact: "Contacto",
    services: "Servicios",
  },
  i18n: {
    detectedNote: "Detectado: {lang}",
  },
  index: {
    greeting: "Hola, soy ",
    description1:
      "Desarrollador de software de {age} años con base en Zúrich, Suiza.",
    description2:
      "Construyo sistemas escalables, rápidos y cuidadosamente diseñados.",
    description3:
      "Trabajo en infraestructura, identidad y diseño de interfaces.",
    description4: "Enfocado en estructura, claridad y precisión.",
    nameSwitch: "cambiar de nombre",
    currentlyWorkingOn: "Actualmente trabajo en {projects}",
    currentProjects: "Proyectos en curso",
    contactMe: "Contáctame",
    viewProjects: "Ver proyectos",
  },
  experience: {
    title: "Experiencia",
    subtitle:
      "Dos prácticas, sitios web como freelance en paralelo y el programa de cuatro años de WISS del que forman parte las prácticas.",
    sections: {
      work: "Trabajo",
      education: "Educación",
    },
    chips: {
      onsite: "Presencial",
      remote: "Remoto",
      hybrid: "Híbrido",
      internship: "Pasantía",
      full_time: "Tiempo completo",
      part_time: "Medio tiempo",
      contract: "Contrato",
      freelance: "Freelance",
    },

    nadlo: {
      role: "Desarrollador de Software Full Stack",
      company: "nadlo",
      location: "Baden, Suiza",
      description:
        "nadlo es una agencia web de Baden. Allí construyo su propio producto y los proyectos de sus clientes. Estas prácticas forman parte de mi programa en WISS y duran hasta julio de 2027.",
      achievements: [
        "Diseñé y construí Ura, el producto propio de nadlo: una app de navegación para motonieve en iPhone y Android, escrita en React con Capacitor y MapLibre, y el sitio web en Next.js que la presenta.",
        "Construí Fleetmap, un mapa en vivo de una flota de reparto para una empresa de reparto, con Next.js, Supabase y MapLibre.",
        "Construí un servidor de juegos para la app móvil de un cliente sobre Nakama, con Docker y GitHub Actions.",
        "Ahora construyo un juego de navegador para la campaña de Navidad de nadlo, con Next.js, Three.js y Supabase.",
      ],
    },
    freelance: {
      role: "Desarrollador Web Freelance",
      company: "Autónomo",
      location: "Zürich, Suiza",
      description:
        "Sitios web que construyo en paralelo, con Next.js y un CMS, para que sus dueños editen el contenido ellos mismos.",
      achievements: [
        "perspectas.ch, el sitio web de una firma de consultoría y selección de personal cerca de Zúrich, con Next.js y Sanity. Sus dos socios editan ellos mismos cada texto e imagen.",
        "worklifesparring.ch, un segundo sitio construido en la misma base de código que perspectas.ch.",
        "Montu, un diario de rutas de montaña suizas, hecho para un cliente. Al subir un archivo GPX, cada ruta se dibuja sobre un mapa de relieve de Mapbox con su perfil de altitud.",
      ],
    },
    gz: {
      role: "Desarrollador IAM",
      company: "Gesundheitswelt Zollikerberg",
      location: "Zollikerberg, Suiza",
      description:
        "Las primeras prácticas de mi programa en WISS, dedicadas a la gestión de identidad y acceso.",
      achievements: [
        "Automaticé flujos de trabajo de gestión de identidad y acceso con PowerShell y Python.",
        "Mantuve Active Directory y aprovisioné cuentas de usuario.",
        "Trabajé en mejoras de la infraestructura de TI.",
        "Obtuve la credencial Microsoft Applied Skills de creación y gestión de aplicaciones de lienzo en Power Apps (octubre de 2025).",
      ],
    },
    wiss: {
      role: "Informático EFZ, Desarrollo de Aplicaciones",
      company: "WISS",
      location: "Zúrich, Suiza",
      description:
        "Un programa de cuatro años que termina con el EFZ en desarrollo de aplicaciones en verano de 2027. Los dos primeros años fueron de escuela a tiempo completo, de agosto de 2023 a julio de 2025. Los dos últimos son prácticas: primero en Gesundheitswelt Zollikerberg, ahora en nadlo.",
      achievements: [
        "ChatApp, un chat en tiempo real con salas, con Spring Boot, MongoDB y WebSockets, hecho para un módulo de la escuela.",
        "Una configuración de Docker Compose que ejecuta MediaWiki, Nextcloud y Gogs en paralelo, montada y documentada con un compañero de clase.",
        "WISS Forum, un foro con frontend en React y TypeScript y backend en Spring Boot y MongoDB, hecho para módulos de la escuela.",
      ],
    },
    sek: {
      role: "Sek A",
      company: "Lachenzelg",
      location: "Zúrich, Suiza",
      description: "Tres años de secundaria en Zúrich, en el nivel Sek A.",
      achievements: [
        "Construí un entorno en Unreal Engine como proyecto final.",
      ],
    },
  },
  projects: {
    title: "Proyectos",
    viewDetails: "Ver Detalles",
    viewGithub: "Ver Código",
    sortBy: "Ordenar por",
    sortOptions: {
      featured: "Destacados",
      newest: "Más recientes",
      oldest: "Más antiguos",
      name: "Nombre (A–Z)",
    },
    origin: {
      label: "Tipo de proyecto",
      all: "Todos",
      personal: "Personales",
      work: "Profesionales",
    },
    personalProject: "Proyecto personal",
    role: {
      nadlo: {
        label: "Hecho en nadlo",
        sourcePrivate: "Hecho en nadlo, por eso el código fuente es privado.",
      },
      freelance: {
        label: "Proyecto freelance",
        sourcePrivate:
          "Un proyecto freelance, por eso el código fuente es privado.",
      },
    },
    empty: "Nada por aquí todavía",
    emptyDescription:
      "Los proyectos de este tipo aparecerán aquí cuando estén listos.",
    visitProject: "Visitar proyecto",
    list: {
      codeExtractor: {
        title: "Extractor de Código Web",
        tagline: "El código de cualquier web en un ZIP",
        description:
          "Website Code Extractor es una extensión para Chrome y Edge que descarga el HTML, CSS, JavaScript y las imágenes de un sitio web en un solo archivo ZIP, conservando la estructura de carpetas. Un clic, sin configuración. Tiene unos 7000 usuarios en la Chrome Web Store y funciona mejor con sitios estáticos.",
        overview:
          "Website Code Extractor es una extensión de Chrome y Edge de un solo botón para guardar una página y estudiar cómo está hecha. El ZIP que descarga se abre directamente desde la carpeta, porque las hojas de estilo, los scripts y las imágenes a los que hace referencia su HTML se guardan a su lado y se enlazan con sus nuevas rutas.",
      },
      applicare: {
        title: "AppliCare",
        tagline: "Todas tus candidaturas en un solo lugar",
        description:
          "AppliCare lleva el control de tus candidaturas de empleo. Añade cada una con su estado, de enviada a oferta, asóciale tareas con fecha límite y sigue tu progreso en un panel con tasa de éxito y una línea de tiempo. Hecho con React, Ant Design, Spring Boot y MongoDB.",
        overview:
          "AppliCare es un seguimiento de candidaturas de empleo que construí de principio a fin, desde la interfaz en React hasta la API en Java y la base de datos que hay detrás. La API vincula cada solicitud con su usuario mediante un token firmado, así que cada cuenta nunca ve más que sus propias candidaturas y tareas.",
      },
      osint: {
        title: "Sitio Web OSINT",
        tagline: "Afina tu instinto investigador",
        description:
          "OSINT Exercises es un sitio para practicar inteligencia de fuentes abiertas: encontrar información a partir de fuentes públicas. Cada ejercicio ofrece un contexto y una serie de tareas, de fácil a experto, y cualquiera puede enviar un ejercicio nuevo a través del sitio.",
      },
      chatapp: {
        title: "ChatApp",
        tagline: "Salas en tiempo real sobre Spring Boot",
        description:
          "ChatApp es una plataforma de chat en tiempo real: crea una cuenta, verifica tu correo y conversa en salas que creas o a las que te unes. Los mensajes viajan por WebSockets, con Spring Boot y MongoDB detrás. Hecho para un módulo escolar.",
      },
      vmDetector: {
        title: "Detector de Máquinas Virtuales",
        tagline: "Detecta si corres en una máquina virtual",
        description:
          "Una pequeña herramienta en Java que te dice si se está ejecutando dentro de una máquina virtual. Revisa la BIOS, la CPU, la dirección MAC de la tarjeta de red y el registro de Windows en busca de los rastros que deja un hipervisor.",
      },
      viewCounter: {
        title: "Contador de Vistas",
        tagline: "Un contador de vistas sobre Redis",
        description:
          "Un contador de visitas: cada visita a la página de inicio suma una, y el total se guarda en Redis, así que sobrevive a un reinicio. Un pequeño proyecto con Spring Boot para aprender cómo encaja Redis en una aplicación web en Java.",
      },
      dockerService: {
        title: "Despliegue de Servicios Docker",
        tagline: "MediaWiki, Nextcloud y Gogs con Compose",
        description:
          "Una configuración de Docker Compose que ejecuta MediaWiki, Nextcloud y Gogs en paralelo, con datos persistentes y Portainer para supervisarlos. Un proyecto escolar, construido y documentado junto con Benicio Von Felten.",
      },
      phishing: {
        title: "Tutorial de Sitio Web de Phishing",
        tagline: "Cómo funcionan las páginas de phishing",
        description:
          "Un recorrido paso a paso por cómo se arma una página de phishing, escrito para que sepas reconocer una cuando la veas. Solo con fines educativos.",
      },
      otw: {
        title: "Guía OverTheWire",
        tagline: "Bandit, niveles 0 a 14",
        description:
          "Una guía de los quince primeros niveles, del 0 al 14, del wargame [Bandit de OverTheWire](https://overthewire.org/wargames/bandit/). Cada nivel tiene su tarea y la solución, mostrada como los comandos y su salida, y un resumen dice en una línea de qué trata cada nivel.",
      },
      sola: {
        title: "Sola",
        tagline: "Portafolio moderno en React y TypeScript",
        description:
          "Sola es mi sitio web personal, el que estás viendo ahora mismo. Está construido con React, TypeScript y Tailwind CSS, y está diseñado para mostrar mis proyectos, habilidades y experiencia de una manera limpia y moderna.",
        overview:
          "Sola es mi portafolio, construido con React, TypeScript y Tailwind CSS. Sus temas son conjuntos de tokens de color que cada componente lee en lugar de colores fijos, así que cambiar de tema cambia los colores de todo el sitio a la vez, hasta el fondo animado detrás de la página.",
      },
      kinoa: {
        title: "Kinoa",
        tagline: "Streaming gratis, sin ruido",
        description:
          "Kinoa es un sitio gratuito de streaming de películas y series. Abre un título y dale a reproducir en la misma página, sin necesidad de cuenta; con una cuenta tienes un @usuario público, una lista, un feed, mensajes y salas de Watch Together donde tus amigos siguen la reproducción de un anfitrión. Los títulos vienen de TMDB y el vídeo se reproduce en reproductores integrados de proveedores externos.",
        overview:
          "Kinoa es un sitio gratuito de películas y series con una capa social alrededor del reproductor: perfiles, un feed, comentarios, mensajes y salas de Watch Together. Lo he ido construyendo desde noviembre de 2025 como una aplicación de Next.js sobre Supabase, y unas 40 000 personas lo usan cada mes.",
      },
      self: {
        title: "Self",
        tagline: "Neofetch, reinventado para Windows",
        description:
          "Self muestra la información de tu sistema en la terminal junto a una imagen o arte ASCII, como hace Neofetch en Linux, pero para Windows. Se instala con un solo comando de PowerShell, dibuja las imágenes con bloques de color o braille y tiene temas configurables. Escrito en Python.",
        overview:
          "Self lleva a Windows PowerShell la pantalla de imagen y datos de Neofetch. La escribí en Python en mayo de 2025; se instala por usuario con un solo comando de PowerShell y se configura con un breve asistente.",
      },
      taco: {
        title: "Taco",
        tagline: "La web de un perro, hecha como plantilla reutilizable",
        description:
          "Taco es un sitio web sobre el perro de mi hermano, hecho como una plantilla que puedo reutilizar: páginas en inglés, español y japonés con detección automática del idioma, un blog, una galería y una página de contacto. Hecho con Next.js, TypeScript y Tailwind CSS.",
        overview:
          "Taco es el pomerania de mi hermano, y este es su sitio web. Lo preparé para que el próximo sitio pequeño de este tipo pueda partir del mismo código y solo tenga que poner colores y textos nuevos.",
      },
      thoughts: {
        title: "Thoughts",
        tagline: "Reflexiones, fragmentos y notas",
        description:
          "Thoughts es un sitio pequeño donde escribo reflexiones, fragmentos y notas, separado de este portafolio. Las entradas son archivos MDX, y un libro de visitas permite a quien pase dejar su propia nota. Inspirado en el sitio personal de [Shu Ding](https://shud.in).",
        overview:
          "Thoughts es mi sitio de escritura, separado de este portafolio: unas pocas páginas de texto sencillo y un libro de visitas que cualquiera puede firmar. Lo construí en agosto de 2025 como una aplicación de Next.js en Vercel, con las entradas como archivos MDX y el libro de visitas en Postgres.",
      },
      magi: {
        title: "magi",
        tagline: "Escaneo de puertos asíncrono y correcto",
        description:
          "magi es un escáner de puertos TCP y UDP rápido, escrito en Rust. Escanea con conexiones normales, así que no necesita root, y solo informa de lo que realmente observó: un puerto que no pudo probar se marca como untestable en lugar de closed. Un solo comando lo instala en Linux, macOS o Windows.",
        overview:
          "magi es un escáner de puertos de línea de comandos para TCP y UDP, escrito en Rust sobre tokio, con versiones precompiladas para Linux, macOS y Windows y un pequeño sitio en magi.ysz.life. El núcleo del escaneo es una biblioteca con sus propias pruebas de integración, y la herramienta de línea de comandos es una capa delgada sobre ella.",
      },
      luma: {
        title: "Luma",
        tagline: "Trae tus claves, habla con cualquier modelo",
        description:
          "Luma es una app de chat para todos los grandes modelos de IA: trae tus propias claves de API y cambia entre Claude, GPT, Gemini, Grok y más dentro de una misma conversación. Edita cualquier mensaje anterior y el chat se ramifica, conservando ambos caminos. Tus claves se cifran antes de guardarse.",
        overview:
          "Luma es una aplicación web de chat para muchos proveedores de modelos que funciona con las propias claves de API del usuario, construida con Next.js, el Vercel AI SDK y Supabase. Las conversaciones se guardan como un árbol de mensajes, y las claves se cifran con AES-256-GCM y se descifran en el servidor solo para la solicitud que las usa.",
      },
      perspectas: {
        title: "perspectas.ch",
        tagline: "Sitio de consultoría alrededor de un punto amarillo",
        description:
          "El sitio web de [perspectas gmbh](https://www.perspectas.ch), una empresa de consultoría y selección de personal cerca de Zúrich, rehecho con Next.js y Sanity. Cada texto e imagen vive en el CMS, así que los dos socios publican los cambios ellos mismos. El diseño tiene un solo acento: el punto amarillo de su logo, que también es el punto final del titular.",
        overview:
          "perspectas gmbh es una firma de consultoría y selección de personal en Wetzikon, cerca de Zúrich, dirigida por dos socios. Su sitio web está en alemán y se dirige a dos públicos a la vez: empresas que necesitan ayuda con su personal y personas que buscan su próximo puesto.",
      },
      ura: {
        title: "Ura",
        tagline: "Navegación en motonieve por Finlandia, también sin conexión",
        description:
          "Ura es navegación para motonieve en Finlandia, para iOS y Android. Lleva unas 2900 rutas y 3500 lugares como gasolineras, cafés y refugios en el teléfono, así que funciona donde no hay señal. Te dice si estás en una ruta y, si no lo estás, a qué distancia queda la más cercana.",
        overview:
          "Diseñé y construí Ura en nadlo: la app para conductores de motonieve en iPhone y Android, y ura-app.com, el sitio web que la presenta. La app está escrita en React y TypeScript y funciona en los dos sistemas a través de Capacitor, con su mapa dibujado por MapLibre.",
      },
      montu: {
        title: "Montu",
        tagline: "Diario de montaña suizo, trazado desde sus archivos GPX",
        description:
          "Montu es un diario de rutas de montaña en alemán, hecho para un cliente que escribe las rutas y toma las fotos él mismo. Sube un archivo GPX y la página dibuja la ruta sobre un mapa de relieve con su perfil de altitud. Rutas, fotos y todos los demás textos se editan en un CMS, así que publicar una ruta nueva no requiere a ningún desarrollador.",
        overview:
          "Montu es un diario de rutas de montaña suizas en alemán, desde travesías de verano hasta rutas de esquí y splitboard. Mi cliente escribe las rutas y toma las fotos él mismo. Cada página de ruta es su relato del día, con el recorrido, las cifras y el camino de ida y vuelta al lado para quien quiera seguirla.",
      },
      qr: {
        title: "QR",
        tagline: "QR con estilo y prueba de escaneo",
        description:
          "qr.ysz.life es un generador de códigos QR que funciona por completo en tu navegador. Da estilo a los puntos y las esquinas, añade degradados y un logo, y exporta en PNG, SVG, JPEG o WebP. Una prueba de escaneo integrada vuelve a leer el código terminado, para que sepas que sigue funcionando antes de imprimirlo.",
        overview:
          "qr.ysz.life es un generador de códigos QR con estilo: formas de puntos, colores y degradados, y un logo en el centro. Como el estilo es lo que rompe un código, también decodifica las imágenes exportadas para comprobar que todavía se escanean.",
      },
      vault: {
        title: "Vault",
        tagline: "Keycloak, FastAPI y un realm definido en Terraform",
        description:
          "Vault es un sandbox local para aprender OpenID Connect. Keycloak emite los tokens, un servicio en FastAPI los verifica y un frontend en Next.js muestra paneles restringidos por rol. La configuración de identidad se declara en Terraform, así que todo se puede desmontar y volver a levantar con un solo comando.",
        overview:
          "Vault es un sandbox de OpenID Connect que corre en una sola máquina, con Keycloak y su base de datos en Docker. Todo lo que Keycloak necesita, del realm al usuario demo, está escrito en Terraform, así que un solo terraform apply reconstruye desde cero toda la configuración de identidad.",
      },
      fleetmap: {
        title: "Fleetmap",
        tagline: "GPS de cada furgoneta en la pantalla",
        description:
          "Fleetmap es un mapa en vivo de una flota de reparto. El teléfono de cada furgoneta informa su posición y una pantalla en la oficina muestra cada vehículo en movimiento, con sus paradas, su ETA y su retraso. Cualquier día de los últimos 30 se puede reproducir a partir del recorrido grabado. Hecho con Next.js, Supabase y MapLibre.",
        overview:
          "Construí Fleetmap en nadlo para una empresa de reparto en Suiza, como una pantalla para la pared de su oficina. Es una aplicación de Next.js sobre Supabase, con el mapa dibujado por MapLibre y las rutas por carretera y las horas de llegada calculadas por OSRM.",
      },
      shipIt: {
        title: "Ship It by Christmas",
        tagline: "Una pequeña agencia durante diciembre, una puerta al día",
        description:
          "Ship It by Christmas es la campaña de Navidad de nadlo: un juego 3D de navegador en el que diriges una pequeña agencia digital durante diciembre. Aceptas encargos, contratas a un equipo y te mudas a oficinas más grandes, y cada día se abre una nueva puerta del calendario de Adviento. La oficina está construida en código con Three.js, y quien inicia sesión entra en una clasificación pública, donde una puntuación solo cuenta cuando el servidor ha vuelto a jugar los movimientos de la agencia con las mismas reglas.",
        overview:
          "Construí Ship It by Christmas en nadlo como la campaña de Navidad de la agencia para 2026, y abrió en shipit.nadlo.ch el 1 de diciembre. Es una aplicación de Next.js cuya oficina dibuja React Three Fiber, y las mismas reglas en TypeScript se ejecutan en el navegador y en el servidor, que vuelve a jugar los movimientos de quien inicia sesión antes de que su puntuación entre en la clasificación.",
      },
      gameServer: {
        title: "Servidor de juegos",
        tagline: "Diecisiete juegos pequeños para la app de un cliente",
        description:
          "Un servidor de juegos para la app móvil de un cliente: diecisiete juegos pequeños, desde juegos de cartas y de mesa hasta puzles y clásicos de arcade, que la app abre de uno en uno, cada uno en su propia dirección y con los colores de la app. Dieciséis de ellos también funcionan sin conexión. Las clasificaciones y las partidas en línea pasan por Nakama, que guarda las puntuaciones y las salas abiertas en CockroachDB, y los juegos y Nakama se entregan juntos en una sola imagen de Docker que GitHub Actions construye en cada versión.",
        overview:
          "Construí el servidor de juegos en nadlo en mayo y junio de 2026 para la app móvil de un cliente: diecisiete juegos pequeños y el servidor que hay detrás. Los juegos son una sola aplicación en React y TypeScript con una ruta para cada uno, y las clasificaciones y las salas en línea funcionan sobre Nakama, con dos módulos de Lua míos.",
      },
      worklifesparring: {
        title: "worklifesparring.ch",
        tagline: "Sparring de carrera, en la misma app que perspectas.ch",
        description:
          "worklifesparring.ch es el sitio de sparring de carrera de perspectas gmbh, para especialistas y directivos con experiencia que quieren aclarar su próximo paso: las ofertas, un check-in gratuito para reservar y antiguos clientes que lo cuentan con sus propias palabras. Funciona en la misma aplicación de Next.js que perspectas.ch, que sirve un sitio u otro según el dominio, así que los dos comparten un build, un despliegue y un proyecto de Sanity, en un plan de hosting que incluye un solo sitio de Node.js.",
        overview:
          "En worklifesparring.ch, perspectas gmbh ofrece sparring de carrera: sesiones con los dos socios de la empresa para especialistas y directivos con experiencia que quieren aclarar su próximo paso. El sitio está en alemán, y lo construí dentro de la aplicación de Next.js que ya servía perspectas.ch, así que ahora una sola aplicación responde a los dos dominios.",
      },
    },
  },
  skills: {
    title: "Habilidades",
    subtitle: "Tecnologías y herramientas con las que trabajo regularmente.",
    groups: {
      languages: "Lenguajes",
      frontend: "Frontend",
      backend: "Backend",
      infrastructure: "Infraestructura",
      security: "Seguridad",
      tools: "Herramientas",
    },
    levels: {
      1: "Aprendiendo",
      2: "Básico",
      3: "Con soltura",
      4: "Competente",
      5: "Avanzado",
    },
    usedIn: "Usado en {count} proyectos",
    usedInOne: "Usado en 1 proyecto",
    projectCount: "{count} proyectos",
    projectCountOne: "1 proyecto",
    everyProject: "Todos los proyectos",
  },
  notFound: {
    backHome: "Regresar al inicio",
  },
  colophon: {
    title: "Cómo se hizo este sitio",
    lede: "En los libros antiguos, la última página cuenta cómo se hizo todo. Esta es esa página.",
    built:
      "Es una app de [React](https://react.dev) en [TypeScript](https://www.typescriptlang.org), construida con [Vite](https://vite.dev) para que el camino del guardado a la pantalla no se note. El color y el espacio vienen de [Tailwind CSS](https://tailwindcss.com) y [shadcn/ui](https://ui.shadcn.com) — tokens, nunca una paleta cruda. Lo que se mueve en la interfaz es [Motion](https://motion.dev), y [GSAP](https://gsap.com) pliega el título del artículo de un proyecto. Los fondos son shaders de WebGL, la mayoría sobre [three.js](https://threejs.org).",
    faces:
      "Las letras son [Geist](https://vercel.com/font) para leer, [Mona Sans](https://github.com/github/mona-sans) ancha para los nombres, [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) para el código y [Shippori Mincho B1](https://fonts.google.com/specimen/Shippori+Mincho+B1) para tinta como esta. El japonés y el coreano se componen en las letras que trae un dispositivo Apple, y en [Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP) y [Noto Sans KR](https://fonts.google.com/noto/specimen/Noto+Sans+KR) en todos los demás. Vive en [Vercel](https://vercel.com); el código está en [GitHub](https://github.com/lyfe691/sola).",
    close: "Compuesto a mano en Zúrich. Gracias por la visita.",
    back: "Volver",
  },
  changelog: {
    title: "Changelog",
    subtitle:
      "El historial git en vivo de este sitio. Expande un commit para leer el mensaje, el árbol de archivos y el patch.",
    empty: "No hay commits que mostrar.",
    error: "No se pudo cargar el historial de git.",
    retry: "Reintentar",
    older: "Cargar anteriores",
    viewOnGitHub: "Ver en GitHub",
    thisDeploy: "este deploy",
    truncated: "Diff recortado. Commit completo en GitHub.",
    unavailable: "Patch omitido (binario o demasiado grande).",
    files: "{count} archivos",
    expand: "Mostrar commit",
    collapse: "Ocultar commit",
    showMore: "Mostrar más",
    showLess: "Mostrar menos",
    pr: "PR #{number}",
  },
  footer: {
    atw: "acerca de este sitio web",
    madeWith: "Hecho con",
    by: "por",
    rights: "Todos los derechos reservados.",
    navigation: "Navegación",
    connect: "Conectarse",
    contact: "Contacto",
    contactForm: "Formulario de contacto",
    privacy: "Política de privacidad",
    legal: "Legal",
    changelog: "Changelog",
  },
  about: {
    title: "Sobre mí",
    intro:
      "Soy Yanis Sebastian Zürcher, desarrollador de software de {age} años en Zúrich. Estudié Ciencias de la Computación en [WISS](https://www.wiss.ch) durante dos años. Estoy de prácticas en [nadlo](https://nadlo.ch) hasta julio de 2027, como parte de ese programa.",
    hobbies:
      "Trabajo full-stack, pero lo que me gusta es la UI y el diseño. Me gusta decidir cómo debería verse algo y cómo debería sentirse al usarlo — esa es la parte del trabajo en la que de verdad quiero invertir tiempo.",
    philosophy: {
      title: "Cómo trabajo",
      clean:
        "El código tiene que seguir teniendo sentido dentro de seis meses. Reescribo lo ingenioso hasta que es aburrido.",
      simplicity:
        "Si una función necesita un párrafo para explicarse, probablemente son dos. Recorto hasta que lo que queda es obvio.",
      learning:
        "Aprendo construyendo lo siguiente que aún no sé hacer. Docs, repos y romper cosas en público.",
    },
    interests: {
      title: "Intereses",
      nature: {
        title: "Aire libre",
        description:
          "Intento salir con regularidad: sobre todo senderismo, a veces solo caminatas largas sin destino. Vivir en Suiza lo pone fácil; los Alpes están cerca, y unas horas en un sendero siguen siendo de las mejores formas que conozco de despejar la cabeza después de demasiadas horas delante de una pantalla.",
      },
      tech: {
        title: "Open source",
        description:
          "Contribuyo a open source cuando un proyecto me interesa de verdad, no como un ítem de lista. Suele ser trabajo de rendimiento, accesibilidad o pequeñas mejoras en herramientas que ya uso a diario.",
      },
      learning: {
        title: "Aprendizaje",
        description:
          "Fuera de clase sigo aprendiendo con una mezcla de libros, documentación y algún curso cuando algo es nuevo para mí. Últimamente me he centrado en sistemas y en cómo funcionan los navegadores por dentro, y eso vuelve directo a los proyectos que saco.",
      },
      workspace: {
        title: "Setup",
        description:
          "Mi escritorio es simple a propósito: dos monitores, un teclado mecánico y poco desorden. Me importa más un setup que no estorbe que coleccionar gadgets, para poder sentarme a trabajar sin reordenar media habitación antes.",
      },
    },
    testimonials: {
      title: "Testimonios",
      link: "Trabajar conmigo",
      viewMore: "Ver más",
      visitWebsite: "Visitar sitio web",
      website: "Sitio web",
      roleAtCompany: "{role} en {company}",
      viewLinkedIn: "Ver LinkedIn",
      modalTitle: "Testimonio",
      modalDescription: "Testimonio completo de {author}",
      items: {
        koenitzer: {
          quote:
            "Trabajar con Yanis en todas las asignaturas de Ingeniería de Software (TI) fue una experiencia memorable. Sus habilidades técnicas, su fiabilidad y su capacidad para resolver problemas estaban a otro nivel. Un desarrollador y compañero de equipo verdaderamente excepcional.",
          role: "Becario",
        },
        bichsel: {
          quote:
            "Trabajar con Yanis fue una experiencia fantástica. Me sacó adelante en todas las asignaturas, aportando siempre soluciones creativas a problemas complejos y entregando todo a tiempo. Un desarrollador verdaderamente excepcional.",
          role: "Becario",
        },
        venzin: {
          quote:
            "Yanis combina de una forma poco común la destreza técnica con la sensibilidad por el diseño. El WISS Forum que creó para nosotros superó todas las expectativas y ha mejorado notablemente nuestra presencia en línea.",
          role: "Profesor",
        },
      },
    },
    certifications: {
      link: "Certificaciones",
    },
    resume: {
      buttonLabel: "Currículum",
      title: "Currículum",
      description:
        "Dos páginas, en inglés o alemán. Aquí mi dirección y mi teléfono van tachados; la copia completa está a un [correo](mailto:yanis.sebastian.zuercher@gmail.com) de distancia.",
      languageLabel: "Idioma",
      read: "Leerlo aquí",
      download: "Descargar PDF",
      open: "Abrir PDF",
      back: "Volver",
      failed: "No se pudo mostrar aquí. Abre el PDF en su lugar.",
    },
    github: {
      title: "Actividad de GitHub",
      overview: "Resumen",
      totalCount: "{{count}} contribuciones en {{year}}",
      totalCountLastYear: "{{count}} contribuciones en el último año",
      legendLess: "Menos",
      legendMore: "Más",
      dayTooltip: "{count} contribuciones el {date}",
      loadError: "No se pudieron cargar los datos de contribuciones.",
    },
    philosophyLabels: {
      clean: "Código legible",
      simplicity: "Menos, no más",
      learning: "Construir para aprender",
    },
  },
  contact: {
    title: "Contacto",
    description:
      "¿Tienes una pregunta o quieres trabajar juntos? ¡No dudes en contactarme!",
    formTitle: "Enviar un mensaje",
    reachOut: "O contáctame directamente",
    formNote:
      "Enviado con [Formspree](https://formspree.io) · [Política de privacidad](/privacy)",
    expectations: {
      title: "Qué esperar",
      items: [
        "Una respuesta en uno o dos días",
        "Una conversación clara y sin compromiso sobre tu idea",
        "Opiniones honestas sobre alcance, plazos y encaje",
        "Tus datos solo se usan para responderte",
      ],
    },
    nameLabel: "Nombre",
    namePlaceholder: "Tu nombre",
    emailLabel: "Correo electrónico",
    emailPlaceholder: "tu.email@ejemplo.com",
    messageLabel: "Mensaje",
    messagePlaceholder: "Tu mensaje aquí...",
    send: "Enviar mensaje",
    sending: "Enviando...",
    successMessage:
      "¡Gracias por tu mensaje! Me pondré en contacto contigo pronto.",
    errorMessage: "Algo salió mal. Por favor, inténtalo de nuevo.",
    subjectLabel: "Asunto",
    subjectPlaceholder: "Ingresa el asunto",
    validation: {
      nameRequired: "Por favor, escribe tu nombre.",
      emailRequired: "Por favor, escribe tu correo electrónico.",
      emailInvalid: "Por favor, escribe un correo electrónico válido.",
      subjectRequired: "Por favor, escribe un asunto.",
      messageRequired: "Por favor, escribe un mensaje.",
    },
  },
  services: {
    title: "Servicios",
    getStarted: "Comenzar",
    services: {
      fullstack: {
        title: "Desarrollo Full Stack",
        price: "desde CHF 75/h",
        features: [
          "Aplicaciones web responsivas",
          "Desarrollo de API RESTful",
          "Diseño e implementación de bases de datos",
          "Optimización de rendimiento",
        ],
      },
      frontend: {
        title: "Desarrollo Frontend",
        price: "desde CHF 65/h",
        features: [
          "Desarrollo con React",
          "Implementación de UI/UX",
          "Animación e interactividad",
          "Diseño mobile-first",
        ],
      },
      backend: {
        title: "Desarrollo Backend",
        price: "desde CHF 70/h",
        features: [
          "Arquitectura de API",
          "Administración de bases de datos",
          "Optimización de servidores",
          "Implementación de seguridad",
        ],
      },
    },
    page: {
      statement:
        "Sitios web, aplicaciones web y los backends que hay detrás, hechos en Zúrich.",
      offeringsLabel: "Qué hago",
      offerings: {
        websites: {
          name: "Sitios web",
          line: "Sitios de empresa y de producto que cargan rápido y se leen bien en cualquier pantalla.",
        },
        apps: {
          name: "Aplicaciones web",
          line: "Productos en los que la gente inicia sesión y que usa a diario, de la primera pantalla a la base de datos.",
        },
        backend: {
          name: "Backends",
          line: "APIs, bases de datos, inicio de sesión y la infraestructura sobre la que corren.",
        },
      },
      cta: "Contáctame",
      closing: {
        title: "¿Tiene algo que construir?",
        line: "Escríbame unas líneas y le diré si soy la persona adecuada para hacerlo.",
      },
    },
    contactTemplate: {
      inquiry: "Consulta",
      greeting: "Hola Yanis,",
      interested: "Estoy interesado en sus servicios de {service}.",
      discuss: "Me gustaría hablar sobre:",
      closing: "¡Espero su respuesta!",
    },
  },
  errorBoundary: {
    title: "Algo salió mal",
    message:
      "Se produjo un error inesperado. Recargar la página suele solucionarlo.",
    reload: "Recargar",
  },
} satisfies Translation;
