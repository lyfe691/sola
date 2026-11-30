/*
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 *
 * WARNING: Copying this file is strictly prohibited - it will lead to legal action.
 */

import { Reveal } from "@/components/Reveal";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useLanguage, useTranslation } from "@/lib/language-provider";
import { INTL_LOCALE } from "@/lib/dates";
import { LinkPreview } from "@/components/ui/custom/link-preview";
import { IconButton } from "@/components/ui/custom/icon-button";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import { Card } from "@/components/ui/card";
import { Link, useNavigate } from "@/lib/locale-router";

const Privacy = () => {
  const n = useNavigate();
  const { language } = useLanguage();
  const t = useTranslation();

  const L = {
    en: {
      pageTitle: "Privacy Policy",
      legalLabel: "Legal basis: ",
      intro: {
        title: "Introduction",
        p1: (
          <>
            This personal portfolio website ({" "}
            <LinkPreview href="https://sola.ysz.life" className="link" compact>
              {"https://sola.ysz.life"}
            </LinkPreview>{" "}
            ) showcases my projects and freelance services. This privacy policy
            complies with the Swiss Federal Act on Data Protection (revFADP
            2023) and the EU General Data Protection Regulation (GDPR) and
            explains what data are processed and why.
          </>
        ),
        controller: "Data Controller:",
        controllerVal: "Yanis Sebastian Zürcher, Switzerland",
        contact: "Contact:",
        email: "yanis.sebastian.zuercher@gmail.com",
      },
      hosting: {
        title: "Hosting",
        p1: (
          <>
            The site is hosted by{" "}
            <LinkPreview href="https://vercel.com" className="link" compact>
              Vercel Inc.
            </LinkPreview>
            , 340 S Lemon Ave #4133, Walnut, CA 91789, USA. Vercel stores
            connection data (e.g., IP address, browser type, access time) in
            server logs to deliver the website securely and reliably. The
            site&apos;s own server functions (the GitHub activity feed, the
            changelog, the version check and the link-preview cards) run on
            Vercel as well.
          </>
        ),
        legal:
          "Art. 6(1)(f) GDPR — legitimate interests in operating and safeguarding the site.",
      },
      analytics: {
        title: "Analytics",
        p1: "Visitor statistics are collected with Vercel Analytics. Data are anonymised prior to storage; no cookies or cross‑site identifiers are set.",
        legal:
          "Art. 6(1)(f) GDPR — legitimate interests in analysing and improving performance without infringing on privacy.",
      },
      cookies: {
        title: "Cookies",
        p1: "This site does not set tracking cookies. Essential cookies may be used by the hosting platform only where strictly necessary for security and delivery.",
      },
      contact: {
        title: "Contact",
        p1: (
          <>
            The contact form sends your name, email address, subject and message
            to{" "}
            <LinkPreview href="https://formspree.io" className="link" compact>
              Formspree
            </LinkPreview>
            , the form service that receives submissions for me. If you email me
            instead, Formspree is not involved. Either way, what you send is
            used solely to handle your enquiry and possible follow‑ups.
          </>
        ),
        legal:
          "Art. 6(1)(a) GDPR — consent; and, where relevant, Art. 6(1)(b) GDPR — pre‑contractual steps at your request.",
      },
      github: {
        title: "GitHub Content",
        p1: (
          <>
            Some content is loaded from{" "}
            <LinkPreview href="https://github.com" className="link" compact>
              GitHub, Inc.
            </LinkPreview>{" "}
            (USA): my portrait on the About page and in the command palette and
            one testimonial photo (avatars.githubusercontent.com), and the
            latest commit behind the label in the footer, requested from
            api.github.com when you hover, focus or open it. Your IP address is
            transmitted when these resources are requested. GitHub participates
            in the EU–US Data Privacy Framework. The activity feed on the About
            page and the changelog are fetched from GitHub by this site&apos;s
            server, so your browser does not contact GitHub for them.
          </>
        ),
        legal:
          "Art. 6(1)(f) GDPR — legitimate interests in presenting open‑source activity.",
      },
      requests: {
        title: "Other Third‑Party Requests",
        p1: "A few features load content from other services. Each request reaches the service with your IP address and browser details, as any web request does, plus what is listed here. None of them carries anything you typed into this site.",
        items: [
          {
            term: "github-contributions-api.jogruber.de",
            text: "The contribution calendar on the About page is loaded from this independent service when the page opens. The request names my GitHub account and the years it covers.",
          },
          {
            term: "unavatar.io",
            text: "Testimonial photos on the About page are loaded through this avatar service. The request names the testimonial author's LinkedIn handle.",
          },
          {
            term: "icons.duckduckgo.com",
            text: "Hovering or focusing an external link that has a preview loads the linked site's icon from DuckDuckGo. The request names the linked site's domain.",
          },
          {
            term: "image.thum.io",
            text: "In project deep dives, hovering or focusing an external link also loads a screenshot of the linked page from this service. The request contains the link's full address and is sent without a referrer.",
          },
        ],
        legal:
          "Art. 6(1)(f) GDPR — legitimate interests in presenting GitHub activity, testimonials and link previews.",
      },
      storage: {
        title: "Browser Storage",
        p1: "The site keeps a few entries in your browser's local and session storage. They stay on your device: the site does not send them to a server, and clearing the site's data in your browser removes them. Session entries go when the tab closes.",
        items: [
          {
            term: "vite-ui-theme, vite-ui-scheme",
            text: "The theme in use, and whether it is light or dark.",
          },
          {
            term: "background",
            text: "The background in use. An older key, aurora-enabled, is read once and deleted.",
          },
          {
            term: "app-language",
            text: "The language you picked.",
          },
          {
            term: "sola-theme-callout-v1",
            text: "That you dismissed the first-visit theme hint.",
          },
          {
            term: "sola-seen-projects",
            text: "Which project deep dives you opened and when, used to order the related projects under a deep dive.",
          },
          {
            term: "sola-update-dismissed-version (session)",
            text: "That you dismissed the notice about a new version of the site.",
          },
          {
            term: "sola-page-diff:… (session)",
            text: "A cached copy of the commit shown from the footer.",
          },
          {
            term: "preload-reload-at (session)",
            text: "When the page last reloaded itself after an update.",
          },
        ],
        legal:
          "Art. 6(1)(f) GDPR — legitimate interests in remembering your settings and what you have already seen.",
      },
      processors: {
        title: "Processors",
        p1: "Processing by Vercel and Vercel Analytics is governed by data‑processing agreements compliant with Art. 28 GDPR and Art. 9 revFADP. Formspree handles contact‑form submissions on my behalf.",
      },
      rights: {
        title: "Your Rights",
        p1: "You may request access, rectification, erasure, restriction, data portability, or object to processing based on legitimate interests.",
        p2: (
          <>
            To exercise these rights, email{" "}
            <a
              href="mailto:yanis.sebastian.zuercher@gmail.com"
              className="link"
            >
              yanis.sebastian.zuercher@gmail.com
            </a>
            . Swiss residents may contact the FDPIC; EU residents may lodge a
            complaint with a competent supervisory authority.
          </>
        ),
        items: [
          "Access to your data (Art. 15 GDPR)",
          "Rectification (Art. 16 GDPR)",
          "Erasure (Art. 17 GDPR)",
          "Restriction of processing (Art. 18 GDPR)",
          "Data portability (Art. 20 GDPR)",
          "Objection to legitimate interests (Art. 21 GDPR)",
        ],
      },
      changes: {
        title: "Changes",
        p1: (
          <>
            This policy may change due to legal or functional updates. The
            current version is available at{" "}
            <LinkPreview
              href="https://sola.ysz.life/privacy"
              className="link"
              compact
            >
              {"https://sola.ysz.life/privacy"}
            </LinkPreview>
            .
          </>
        ),
      },
      impressum: {
        title: "Impressum",
        responsible: "Responsible for this website:",
        name: "Yanis Sebastian Zürcher",
        location: "Zurich, Switzerland",
        emailLabel: "Email:",
      },
      back: "Go back",
    },
    de: {
      pageTitle: "Datenschutzerklärung",
      legalLabel: "Rechtsgrundlage: ",
      intro: {
        title: "Einführung",
        p1: (
          <>
            Diese persönliche Portfolio‑Website ({" "}
            <LinkPreview href="https://sola.ysz.life" className="link" compact>
              {"https://sola.ysz.life"}
            </LinkPreview>{" "}
            ) stellt Projekte und freiberufliche Leistungen vor. Diese Erklärung
            entspricht dem revDSG (2023) und der EU‑DSGVO und erläutert, welche
            Daten zu welchem Zweck verarbeitet werden.
          </>
        ),
        controller: "Verantwortlicher:",
        controllerVal: "Yanis Sebastian Zürcher, Schweiz",
        contact: "Kontakt:",
        email: "yanis.sebastian.zuercher@gmail.com",
      },
      hosting: {
        title: "Hosting",
        p1: (
          <>
            Das Hosting erfolgt bei{" "}
            <LinkPreview href="https://vercel.com" className="link" compact>
              Vercel Inc.
            </LinkPreview>
            , 340 S Lemon Ave #4133, Walnut, CA 91789, USA. Vercel speichert
            Verbindungsdaten (z. B. IP‑Adresse, Browsertyp, Zugriffszeit) in
            Server‑Logs, um die Website sicher und zuverlässig bereitzustellen.
            Auch die eigenen Serverfunktionen der Website (der
            GitHub‑Aktivitätsfeed, das Changelog, die Versionsprüfung und die
            Linkvorschau‑Karten) laufen auf Vercel.
          </>
        ),
        legal:
          "Art. 6 Abs. 1 lit. f DSGVO — berechtigtes Interesse am Betrieb und an der Absicherung der Website.",
      },
      analytics: {
        title: "Analytics",
        p1: "Besucherstatistiken werden mit Vercel Analytics erhoben. Die Daten werden vor Speicherung anonymisiert; es werden keine Cookies oder Cross‑Site‑Identifier gesetzt.",
        legal:
          "Art. 6 Abs. 1 lit. f DSGVO — berechtigtes Interesse an Analyse und Performanceverbesserung bei Wahrung der Privatsphäre.",
      },
      cookies: {
        title: "Cookies",
        p1: "Diese Seite setzt keine Tracking‑Cookies. Plattformbedingt können nur technisch notwendige Cookies für Sicherheit und Auslieferung verwendet werden.",
      },
      contact: {
        title: "Kontakt",
        p1: (
          <>
            Das Kontaktformular übermittelt Ihren Namen, Ihre E‑Mail‑Adresse,
            den Betreff und die Nachricht an{" "}
            <LinkPreview href="https://formspree.io" className="link" compact>
              Formspree
            </LinkPreview>
            , den Formulardienst, der die Einsendungen für mich entgegennimmt.
            Schreiben Sie mir stattdessen eine E‑Mail, ist Formspree nicht
            beteiligt. In beiden Fällen wird das, was Sie senden, ausschließlich
            zur Bearbeitung Ihrer Anfrage und etwaiger Rückfragen verwendet.
          </>
        ),
        legal:
          "Art. 6 Abs. 1 lit. a DSGVO — Einwilligung; ggf. Art. 6 Abs. 1 lit. b DSGVO — vorvertragliche Maßnahmen auf Ihre Anfrage.",
      },
      github: {
        title: "GitHub‑Inhalte",
        p1: (
          <>
            Einige Inhalte werden von{" "}
            <LinkPreview href="https://github.com" className="link" compact>
              GitHub, Inc.
            </LinkPreview>{" "}
            (USA) geladen: mein Porträt auf der Seite „Über mich“ und in der
            Befehlspalette sowie ein Foto bei den Referenzen
            (avatars.githubusercontent.com) und der neueste Commit hinter der
            Beschriftung in der Fußzeile, der von api.github.com abgerufen wird,
            wenn Sie mit der Maus darauf zeigen, sie fokussieren oder öffnen.
            Dabei wird Ihre IP‑Adresse übermittelt. GitHub ist dem EU‑US Data
            Privacy Framework beigetreten. Den Aktivitätsfeed auf der Seite
            „Über mich“ und das Changelog ruft der Server dieser Website bei
            GitHub ab; Ihr Browser kontaktiert GitHub dafür nicht.
          </>
        ),
        legal:
          "Art. 6 Abs. 1 lit. f DSGVO — berechtigtes Interesse an der Darstellung von Open‑Source‑Aktivität.",
      },
      requests: {
        title: "Weitere Anfragen an Drittanbieter",
        p1: "Einige Funktionen laden Inhalte von anderen Diensten. Jede Anfrage übermittelt dem Dienst, wie jede Webanfrage, Ihre IP‑Adresse und Angaben zu Ihrem Browser sowie das, was hier aufgeführt ist. Keine davon enthält etwas, das Sie auf dieser Website eingegeben haben.",
        items: [
          {
            term: "github-contributions-api.jogruber.de",
            text: "Der Beitragskalender auf der Seite „Über mich“ wird beim Öffnen der Seite von diesem unabhängigen Dienst geladen. Die Anfrage nennt mein GitHub‑Konto und die Jahre, die sie abdeckt.",
          },
          {
            term: "unavatar.io",
            text: "Die Fotos bei den Referenzen auf der Seite „Über mich“ werden über diesen Avatar‑Dienst geladen. Die Anfrage nennt das LinkedIn‑Handle der Person, die die Referenz verfasst hat.",
          },
          {
            term: "icons.duckduckgo.com",
            text: "Wenn Sie mit der Maus auf einen externen Link mit Vorschau zeigen oder ihn fokussieren, wird das Icon der verlinkten Website von DuckDuckGo geladen. Die Anfrage nennt die Domain der verlinkten Website.",
          },
          {
            term: "image.thum.io",
            text: "Auf den ausführlichen Projektseiten wird beim Zeigen auf einen externen Link oder beim Fokussieren zusätzlich ein Screenshot der verlinkten Seite von diesem Dienst geladen. Die Anfrage enthält die vollständige Adresse des Links und wird ohne Referrer gesendet.",
          },
        ],
        legal:
          "Art. 6 Abs. 1 lit. f DSGVO — berechtigtes Interesse an der Darstellung von GitHub‑Aktivität, Referenzen und Linkvorschauen.",
      },
      storage: {
        title: "Browserspeicher",
        p1: "Die Website legt einige Einträge im lokalen Speicher und im Sitzungsspeicher Ihres Browsers ab. Sie bleiben auf Ihrem Gerät: Die Website sendet sie an keinen Server, und wenn Sie die Websitedaten in Ihrem Browser löschen, werden sie entfernt. Sitzungseinträge verschwinden, wenn der Tab geschlossen wird.",
        items: [
          {
            term: "vite-ui-theme, vite-ui-scheme",
            text: "Das verwendete Theme und ob es hell oder dunkel ist.",
          },
          {
            term: "background",
            text: "Der verwendete Hintergrund. Ein älterer Schlüssel, aurora-enabled, wird einmal gelesen und gelöscht.",
          },
          {
            term: "app-language",
            text: "Die von Ihnen gewählte Sprache.",
          },
          {
            term: "sola-theme-callout-v1",
            text: "Dass Sie den Theme‑Hinweis beim ersten Besuch geschlossen haben.",
          },
          {
            term: "sola-seen-projects",
            text: "Welche ausführlichen Projektseiten Sie wann geöffnet haben; damit werden die verwandten Projekte unter einer Projektseite sortiert.",
          },
          {
            term: "sola-update-dismissed-version (Sitzung)",
            text: "Dass Sie den Hinweis auf eine neue Version der Website geschlossen haben.",
          },
          {
            term: "sola-page-diff:… (Sitzung)",
            text: "Eine zwischengespeicherte Kopie des Commits, der über die Fußzeile angezeigt wird.",
          },
          {
            term: "preload-reload-at (Sitzung)",
            text: "Wann sich die Seite zuletzt nach einem Update selbst neu geladen hat.",
          },
        ],
        legal:
          "Art. 6 Abs. 1 lit. f DSGVO — berechtigtes Interesse daran, sich Ihre Einstellungen und bereits Gesehenes zu merken.",
      },
      processors: {
        title: "Auftragsverarbeiter",
        p1: "Die Verarbeitung durch Vercel und Vercel Analytics erfolgt auf Grundlage von Auftragsverarbeitungsverträgen gem. Art. 28 DSGVO bzw. Art. 9 revDSG. Formspree verarbeitet Einsendungen über das Kontaktformular in meinem Auftrag.",
      },
      rights: {
        title: "Ihre Rechte",
        p1: "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit sowie Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen.",
        p2: (
          <>
            Zur Ausübung wenden Sie sich per E‑Mail an{" "}
            <a
              href="mailto:yanis.sebastian.zuercher@gmail.com"
              className="link"
            >
              yanis.sebastian.zuercher@gmail.com
            </a>
            . In der Schweiz: EDÖB; in der EU: zuständige Aufsichtsbehörde.
          </>
        ),
        items: [
          "Auskunft (Art. 15 DSGVO)",
          "Berichtigung (Art. 16 DSGVO)",
          "Löschung (Art. 17 DSGVO)",
          "Einschränkung (Art. 18 DSGVO)",
          "Datenübertragbarkeit (Art. 20 DSGVO)",
          "Widerspruch (Art. 21 DSGVO)",
        ],
      },
      changes: {
        title: "Änderungen",
        p1: (
          <>
            Diese Erklärung kann sich aufgrund gesetzlicher oder funktionaler
            Änderungen ändern. Die aktuelle Version finden Sie unter{" "}
            <LinkPreview
              href="https://sola.ysz.life/privacy"
              className="link"
              compact
            >
              {"https://sola.ysz.life/privacy"}
            </LinkPreview>
            .
          </>
        ),
      },
      impressum: {
        title: "Impressum",
        responsible: "Verantwortlich für diese Website:",
        name: "Yanis Sebastian Zürcher",
        location: "Zürich, Schweiz",
        emailLabel: "E‑Mail:",
      },
      back: "Zurück",
    },
    es: {
      pageTitle: "Política de Privacidad",
      legalLabel: "Base jurídica: ",
      intro: {
        title: "Introducción",
        p1: (
          <>
            Este sitio personal ({" "}
            <LinkPreview href="https://sola.ysz.life" className="link" compact>
              {"https://sola.ysz.life"}
            </LinkPreview>{" "}
            ) presenta mis proyectos y servicios. Cumple con la LPD suiza
            (revFADP 2023) y el RGPD de la UE, explicando qué datos se tratan y
            por qué.
          </>
        ),
        controller: "Responsable:",
        controllerVal: "Yanis Sebastian Zürcher, Suiza",
        contact: "Contacto:",
        email: "yanis.sebastian.zuercher@gmail.com",
      },
      hosting: {
        title: "Alojamiento",
        p1: (
          <>
            Alojado en{" "}
            <LinkPreview href="https://vercel.com" className="link" compact>
              Vercel Inc.
            </LinkPreview>{" "}
            (EE. UU.). Vercel registra datos de conexión (IP, navegador, hora)
            para entregar el sitio de forma segura. Las funciones de servidor
            propias del sitio (el feed de actividad de GitHub, el changelog, la
            comprobación de versión y las tarjetas de vista previa de enlaces)
            también se ejecutan en Vercel.
          </>
        ),
        legal:
          "art. 6.1.f RGPD — interés legítimo en operar y proteger el sitio.",
      },
      analytics: {
        title: "Analítica",
        p1: "Las estadísticas se recogen con Vercel Analytics. Los datos se anonimizan antes de almacenarse; no se usan cookies ni identificadores entre sitios.",
        legal:
          "art. 6.1.f RGPD — interés legítimo en analizar y mejorar el rendimiento respetando la privacidad.",
      },
      cookies: {
        title: "Cookies",
        p1: "Este sitio no utiliza cookies de seguimiento. La plataforma puede usar solo cookies esenciales cuando sea estrictamente necesario.",
      },
      contact: {
        title: "Contacto",
        p1: (
          <>
            El formulario de contacto envía tu nombre, correo electrónico,
            asunto y mensaje a{" "}
            <LinkPreview href="https://formspree.io" className="link" compact>
              Formspree
            </LinkPreview>
            , el servicio de formularios que recibe los envíos por mí. Si me
            escribes por correo, Formspree no interviene. En ambos casos, lo que
            envías se usa solo para atender tu solicitud y posibles
            seguimientos.
          </>
        ),
        legal:
          "art. 6.1.a RGPD — consentimiento; y, en su caso, art. 6.1.b RGPD — medidas precontractuales a petición del interesado.",
      },
      github: {
        title: "Contenido de GitHub",
        p1: (
          <>
            Parte del contenido se carga desde{" "}
            <LinkPreview href="https://github.com" className="link" compact>
              GitHub, Inc.
            </LinkPreview>{" "}
            (EE. UU.): mi retrato en la página Sobre mí y en la paleta de
            comandos y la foto de un testimonio (avatars.githubusercontent.com),
            y el último commit tras la etiqueta del pie de página, que se
            solicita a api.github.com cuando pasas el cursor por ella, la
            enfocas o la abres. Se transmite tu IP al solicitar dichos recursos.
            GitHub participa en el EU–US Data Privacy Framework. El servidor de
            este sitio obtiene de GitHub el feed de actividad de la página Sobre
            mí y el changelog, así que tu navegador no contacta con GitHub para
            ellos.
          </>
        ),
        legal:
          "art. 6.1.f RGPD — interés legítimo en mostrar actividad de código abierto.",
      },
      requests: {
        title: "Otras solicitudes a terceros",
        p1: "Algunas funciones cargan contenido de otros servicios. Cada solicitud llega al servicio con tu dirección IP y los datos de tu navegador, como cualquier solicitud web, además de lo que se indica aquí. Ninguna incluye nada de lo que hayas escrito en este sitio.",
        items: [
          {
            term: "github-contributions-api.jogruber.de",
            text: "El calendario de contribuciones de la página Sobre mí se carga desde este servicio independiente al abrir la página. La solicitud indica mi cuenta de GitHub y los años que abarca.",
          },
          {
            term: "unavatar.io",
            text: "Las fotos de los testimonios de la página Sobre mí se cargan a través de este servicio de avatares. La solicitud indica el usuario de LinkedIn del autor del testimonio.",
          },
          {
            term: "icons.duckduckgo.com",
            text: "Al pasar el cursor por un enlace externo con vista previa o enfocarlo, se carga desde DuckDuckGo el icono del sitio enlazado. La solicitud indica el dominio del sitio enlazado.",
          },
          {
            term: "image.thum.io",
            text: "En las páginas detalladas de los proyectos, al pasar el cursor por un enlace externo o enfocarlo también se carga desde este servicio una captura de la página enlazada. La solicitud contiene la dirección completa del enlace y se envía sin referrer.",
          },
        ],
        legal:
          "art. 6.1.f RGPD — interés legítimo en mostrar actividad de GitHub, testimonios y vistas previas de enlaces.",
      },
      storage: {
        title: "Almacenamiento del navegador",
        p1: "El sitio guarda algunas entradas en el almacenamiento local y de sesión de tu navegador. Se quedan en tu dispositivo: el sitio no las envía a ningún servidor, y al borrar los datos del sitio en tu navegador se eliminan. Las entradas de sesión desaparecen al cerrar la pestaña.",
        items: [
          {
            term: "vite-ui-theme, vite-ui-scheme",
            text: "El tema en uso y si es claro u oscuro.",
          },
          {
            term: "background",
            text: "El fondo en uso. Una clave anterior, aurora-enabled, se lee una vez y se elimina.",
          },
          {
            term: "app-language",
            text: "El idioma que elegiste.",
          },
          {
            term: "sola-theme-callout-v1",
            text: "Que cerraste la sugerencia de temas de la primera visita.",
          },
          {
            term: "sola-seen-projects",
            text: "Qué páginas detalladas de proyectos abriste y cuándo; se usa para ordenar los proyectos relacionados que aparecen bajo cada una.",
          },
          {
            term: "sola-update-dismissed-version (sesión)",
            text: "Que cerraste el aviso sobre una nueva versión del sitio.",
          },
          {
            term: "sola-page-diff:… (sesión)",
            text: "Una copia en caché del commit que se muestra desde el pie de página.",
          },
          {
            term: "preload-reload-at (sesión)",
            text: "Cuándo se recargó la página por sí misma por última vez tras una actualización.",
          },
        ],
        legal:
          "art. 6.1.f RGPD — interés legítimo en recordar tus ajustes y lo que ya has visto.",
      },
      processors: {
        title: "Encargados del tratamiento",
        p1: "Vercel y Vercel Analytics operan bajo acuerdos de tratamiento conformes con el art. 28 RGPD y art. 9 revFADP. Formspree gestiona los envíos del formulario de contacto en mi nombre.",
      },
      rights: {
        title: "Tus derechos",
        p1: "Acceso, rectificación, supresión, limitación, portabilidad y oposición a tratamientos basados en intereses legítimos.",
        p2: (
          <>
            Para ejercerlos, escribe a{" "}
            <a
              href="mailto:yanis.sebastian.zuercher@gmail.com"
              className="link"
            >
              yanis.sebastian.zuercher@gmail.com
            </a>
            . En Suiza: PFPDT; en la UE: autoridad de control competente.
          </>
        ),
        items: [
          "Acceso (art. 15 RGPD)",
          "Rectificación (art. 16 RGPD)",
          "Supresión (art. 17 RGPD)",
          "Limitación (art. 18 RGPD)",
          "Portabilidad (art. 20 RGPD)",
          "Oposición (art. 21 RGPD)",
        ],
      },
      changes: {
        title: "Cambios",
        p1: (
          <>
            Esta política puede cambiar por motivos legales o funcionales. La
            versión vigente está en{" "}
            <LinkPreview
              href="https://sola.ysz.life/privacy"
              className="link"
              compact
            >
              {"https://sola.ysz.life/privacy"}
            </LinkPreview>
            .
          </>
        ),
      },
      impressum: {
        title: "Aviso Legal",
        responsible: "Responsable del sitio:",
        name: "Yanis Sebastian Zürcher",
        location: "Zúrich, Suiza",
        emailLabel: "Correo:",
      },
      back: "Volver",
    },
    ja: {
      pageTitle: "プライバシーポリシー",
      legalLabel: "法的根拠: ",
      intro: {
        title: "はじめに",
        p1: (
          <>
            本サイト（{" "}
            <LinkPreview href="https://sola.ysz.life" className="link" compact>
              {"https://sola.ysz.life"}
            </LinkPreview>{" "}
            ）は私のプロジェクトと活動を紹介する個人サイトです。本ポリシーはスイス改正データ保護法（revFADP
            2023）およびEU
            GDPRに準拠し、どのようなデータがなぜ処理されるかを説明します。
          </>
        ),
        controller: "管理者:",
        controllerVal: "Yanis Sebastian Zürcher（スイス）",
        contact: "連絡先:",
        email: "yanis.sebastian.zuercher@gmail.com",
      },
      hosting: {
        title: "ホスティング",
        p1: (
          <>
            本サイトは米国の{" "}
            <LinkPreview href="https://vercel.com" className="link" compact>
              Vercel Inc.
            </LinkPreview>{" "}
            でホスティングされています。安全で安定した配信のため、Vercel
            は接続データ（IPアドレス、ブラウザ種別、アクセス時刻等）をサーバーログに保存します。本サイト独自のサーバー機能（GitHub
            アクティビティフィード、Changelog、バージョン確認、リンクプレビューカード）も
            Vercel 上で動作しています。
          </>
        ),
        legal: "GDPR第6条1項(f) — 正当な利益（サイト運営・保護）。",
      },
      analytics: {
        title: "アクセス解析",
        p1: "Vercel Analytics を用いて統計を収集します。保存前に匿名化され、クッキーやクロスサイト識別子は使用しません。",
        legal:
          "GDPR第6条1項(f) — プライバシーを損なわない範囲での性能改善という正当な利益。",
      },
      cookies: {
        title: "クッキー",
        p1: "本サイトはトラッキングクッキーを使用しません。必要最小限のセキュリティ・配信目的に限り、プラットフォーム由来のクッキーが用いられる場合があります。",
      },
      contact: {
        title: "お問い合わせ",
        p1: (
          <>
            お問い合わせフォームは、氏名・メールアドレス・件名・メッセージを{" "}
            <LinkPreview href="https://formspree.io" className="link" compact>
              Formspree
            </LinkPreview>{" "}
            に送信します。Formspree
            は、私宛ての送信を受け付けるフォームサービスです。メールでご連絡いただく場合、Formspree
            は関与しません。いずれの場合も、送信された内容は、お問い合わせへの対応および必要に応じた連絡のためにのみ使用します。
          </>
        ),
        legal:
          "GDPR第6条1項(a) — 同意、必要に応じて第6条1項(b) — 事前契約措置。",
      },
      github: {
        title: "GitHub コンテンツ",
        p1: (
          <>
            一部のコンテンツは{" "}
            <LinkPreview href="https://github.com" className="link" compact>
              GitHub, Inc.
            </LinkPreview>
            （米国）から読み込まれます。「私について」ページとコマンドパレットに表示される私のポートレート、推薦の声の写真1枚（avatars.githubusercontent.com）、そしてフッターのラベルの裏にある最新コミットです。最新コミットは、ラベルにカーソルを合わせる、フォーカスする、または開いたときに
            api.github.com
            から取得されます。取得時にIPアドレスが送信されます。GitHub は EU–US
            Data Privacy Framework
            に参加しています。「私について」ページのアクティビティフィードと
            Changelog は本サイトのサーバーが GitHub
            から取得するため、これらのためにお使いのブラウザが GitHub
            に接続することはありません。
          </>
        ),
        legal: "GDPR第6条1項(f) — オープンソース活動の提示に関する正当な利益。",
      },
      requests: {
        title: "その他の第三者へのリクエスト",
        p1: "一部の機能は、他のサービスからコンテンツを読み込みます。各リクエストは、通常のウェブリクエストと同様に IPアドレスとブラウザ情報をサービスに届けるほか、以下に記載する内容を含みます。いずれのリクエストにも、本サイトに入力された内容は含まれません。",
        items: [
          {
            term: "github-contributions-api.jogruber.de",
            text: "「私について」ページのコントリビューションカレンダーは、ページを開いたときにこの独立したサービスから読み込まれます。リクエストには、私の GitHub アカウントと対象となる年が含まれます。",
          },
          {
            term: "unavatar.io",
            text: "「私について」ページの推薦の声の写真は、このアバターサービスを通じて読み込まれます。リクエストには、推薦者の LinkedIn ハンドルが含まれます。",
          },
          {
            term: "icons.duckduckgo.com",
            text: "プレビュー付きの外部リンクにカーソルを合わせるかフォーカスすると、リンク先サイトのアイコンが DuckDuckGo から読み込まれます。リクエストには、リンク先サイトのドメインが含まれます。",
          },
          {
            term: "image.thum.io",
            text: "プロジェクトの詳細ページでは、外部リンクにカーソルを合わせるかフォーカスすると、リンク先ページのスクリーンショットもこのサービスから読み込まれます。リクエストにはリンクの完全なアドレスが含まれ、リファラーなしで送信されます。",
          },
        ],
        legal:
          "GDPR第6条1項(f) — GitHub の活動、推薦の声、リンクプレビューの提示に関する正当な利益。",
      },
      storage: {
        title: "ブラウザストレージ",
        p1: "本サイトは、ブラウザのローカルストレージとセッションストレージにいくつかの項目を保存します。これらはお使いの端末に留まり、本サイトがサーバーに送信することはありません。ブラウザで本サイトのデータを消去すると削除されます。セッションの項目は、タブを閉じると消えます。",
        items: [
          {
            term: "vite-ui-theme, vite-ui-scheme",
            text: "使用中のテーマと、それがライトかダークか。",
          },
          {
            term: "background",
            text: "使用中の背景。以前のキー aurora-enabled は、一度読み込まれた後に削除されます。",
          },
          {
            term: "app-language",
            text: "選択した言語。",
          },
          {
            term: "sola-theme-callout-v1",
            text: "初回訪問時のテーマのヒントを閉じたこと。",
          },
          {
            term: "sola-seen-projects",
            text: "どのプロジェクトの詳細ページをいつ開いたか。詳細ページの下に表示する関連プロジェクトの並び順に使用します。",
          },
          {
            term: "sola-update-dismissed-version（セッション）",
            text: "サイトの新しいバージョンに関するお知らせを閉じたこと。",
          },
          {
            term: "sola-page-diff:…（セッション）",
            text: "フッターから表示されるコミットのキャッシュ。",
          },
          {
            term: "preload-reload-at（セッション）",
            text: "更新後にページが最後に自動で再読み込みされた時刻。",
          },
        ],
        legal:
          "GDPR第6条1項(f) — 設定や既に閲覧した内容を記憶しておくことに関する正当な利益。",
      },
      processors: {
        title: "委託処理者",
        p1: "Vercel および Vercel Analytics による処理は、GDPR第28条 / revFADP第9条に適合した契約に基づきます。Formspree は、私に代わってお問い合わせフォームの送信を処理します。",
      },
      rights: {
        title: "ユーザーの権利",
        p1: "アクセス権、訂正・削除、処理の制限、データポータビリティ、正当な利益に基づく処理への異議申立てなどが可能です。",
        p2: (
          <>
            権利行使は{" "}
            <a
              href="mailto:yanis.sebastian.zuercher@gmail.com"
              className="link"
            >
              yanis.sebastian.zuercher@gmail.com
            </a>{" "}
            へメールでご連絡ください。スイス: FDPIC、EU:
            所轄監督機関に苦情を申し立てることができます。
          </>
        ),
        items: [
          "アクセス権（GDPR第15条）",
          "訂正（第16条）",
          "削除（第17条）",
          "処理の制限（第18条）",
          "データポータビリティ（第20条）",
          "異議申立て（第21条）",
        ],
      },
      changes: {
        title: "変更",
        p1: (
          <>
            法令や機能変更に伴い改定される場合があります。最新版は{" "}
            <LinkPreview
              href="https://sola.ysz.life/privacy"
              className="link"
              compact
            >
              {"https://sola.ysz.life/privacy"}
            </LinkPreview>{" "}
            に掲載します。
          </>
        ),
      },
      impressum: {
        title: "インプリント",
        responsible: "本サイトの責任者:",
        name: "Yanis Sebastian Zürcher",
        location: "スイス・チューリッヒ",
        emailLabel: "メール:",
      },
      back: "戻る",
    },
    zh: {
      pageTitle: "隐私政策",
      legalLabel: "法律依据：",
      intro: {
        title: "简介",
        p1: (
          <>
            本个人网站（{" "}
            <LinkPreview href="https://sola.ysz.life" className="link" compact>
              {"https://sola.ysz.life"}
            </LinkPreview>{" "}
            ）用于展示我的项目与服务。遵循瑞士新版数据保护法（revFADP
            2023）与欧盟GDPR，说明处理哪些数据以及原因。
          </>
        ),
        controller: "数据控制者：",
        controllerVal: "Yanis Sebastian Zürcher（瑞士）",
        contact: "联系：",
        email: "yanis.sebastian.zuercher@gmail.com",
      },
      hosting: {
        title: "托管",
        p1: (
          <>
            网站托管于{" "}
            <LinkPreview href="https://vercel.com" className="link" compact>
              Vercel Inc.
            </LinkPreview>
            （美国）。为安全稳定提供网站，Vercel
            会在服务器日志中保存连接数据（如
            IP、浏览器类型、访问时间）。本站自己的服务器函数（GitHub
            动态、更新日志、版本检查和链接预览卡片）同样运行在 Vercel 上。
          </>
        ),
        legal: "GDPR 第6条1款(f)——基于运营与安全的合法利益。",
      },
      analytics: {
        title: "分析",
        p1: "使用 Vercel Analytics 收集访问统计。数据在存储前已匿名化；不设置 Cookie 或跨站标识符。",
        legal:
          "GDPR 第6条1款(f)——在不侵犯隐私的前提下进行性能分析与改进的合法利益。",
      },
      cookies: {
        title: "Cookie",
        p1: "本站不使用跟踪性 Cookie。平台仅在安全与交付所必需时使用必要性 Cookie。",
      },
      contact: {
        title: "联系我",
        p1: (
          <>
            联系表单会将你的姓名、邮箱地址、主题和消息发送至替我接收表单提交的表单服务{" "}
            <LinkPreview href="https://formspree.io" className="link" compact>
              Formspree
            </LinkPreview>
            。如果你改用电子邮件联系我，则不经过
            Formspree。无论哪种方式，你发送的内容都仅用于处理你的请求及后续沟通。
          </>
        ),
        legal:
          "GDPR 第6条1款(a)——同意；必要时，第6条1款(b)——应你请求的合同前措施。",
      },
      github: {
        title: "GitHub 内容",
        p1: (
          <>
            部分内容从{" "}
            <LinkPreview href="https://github.com" className="link" compact>
              GitHub, Inc.
            </LinkPreview>
            （美国）加载：“关于我”页面和命令面板中我的肖像照、一张推荐照片（avatars.githubusercontent.com），以及页脚标签背后的最新提交——当你将鼠标悬停在该标签上、聚焦或打开它时，会从
            api.github.com 请求。请求时会传输你的 IP。GitHub 参与 EU–US Data
            Privacy Framework。“关于我”页面上的动态和更新日志由本站服务器从
            GitHub 获取，因此你的浏览器不会为此访问 GitHub。
          </>
        ),
        legal: "GDPR 第6条1款(f)——展示开源活动的合法利益。",
      },
      requests: {
        title: "其他第三方请求",
        p1: "部分功能会从其他服务加载内容。与任何网络请求一样，每个请求都会把你的 IP 地址和浏览器信息发送给该服务，此外还包括下面列出的内容。这些请求都不包含你在本站输入的任何内容。",
        items: [
          {
            term: "github-contributions-api.jogruber.de",
            text: "“关于我”页面上的贡献日历会在页面打开时从这个独立服务加载。请求中包含我的 GitHub 账号及其涵盖的年份。",
          },
          {
            term: "unavatar.io",
            text: "“关于我”页面上的推荐照片通过这个头像服务加载。请求中包含推荐作者的 LinkedIn 用户名。",
          },
          {
            term: "icons.duckduckgo.com",
            text: "将鼠标悬停在带预览的外部链接上或聚焦该链接时，会从 DuckDuckGo 加载被链接网站的图标。请求中包含被链接网站的域名。",
          },
          {
            term: "image.thum.io",
            text: "在项目详情页中，将鼠标悬停在外部链接上或聚焦该链接时，还会从这个服务加载被链接页面的截图。请求中包含链接的完整地址，且发送时不带 referrer。",
          },
        ],
        legal: "GDPR 第6条1款(f)——展示 GitHub 动态、推荐和链接预览的合法利益。",
      },
      storage: {
        title: "浏览器存储",
        p1: "本站会在你浏览器的本地存储和会话存储中保存少量条目。它们只保存在你的设备上：本站不会将其发送到服务器，在浏览器中清除本站数据即可删除它们。会话条目会在关闭标签页时消失。",
        items: [
          {
            term: "vite-ui-theme, vite-ui-scheme",
            text: "当前使用的主题，以及它是浅色还是深色。",
          },
          {
            term: "background",
            text: "当前使用的背景。旧键名 aurora-enabled 会被读取一次后删除。",
          },
          {
            term: "app-language",
            text: "你选择的语言。",
          },
          {
            term: "sola-theme-callout-v1",
            text: "你已关闭首次访问时的主题提示。",
          },
          {
            term: "sola-seen-projects",
            text: "你打开过哪些项目详情页以及打开的时间，用于对详情页下方的相关项目排序。",
          },
          {
            term: "sola-update-dismissed-version（会话）",
            text: "你已关闭关于网站新版本的通知。",
          },
          {
            term: "sola-page-diff:…（会话）",
            text: "从页脚显示的提交的缓存副本。",
          },
          {
            term: "preload-reload-at（会话）",
            text: "页面最近一次在更新后自动重新加载的时间。",
          },
        ],
        legal: "GDPR 第6条1款(f)——记住你的设置以及你已看过的内容的合法利益。",
      },
      processors: {
        title: "受托处理方",
        p1: "Vercel 与 Vercel Analytics 的处理受符合 GDPR 第28条 / revFADP 第9条的处理协议约束。Formspree 代表我处理联系表单的提交。",
      },
      rights: {
        title: "你的权利",
        p1: "你可行使访问、更正、删除、限制处理、数据可携权，并可对基于合法利益的处理提出反对。",
        p2: (
          <>
            行使权利请发送邮件至{" "}
            <a
              href="mailto:yanis.sebastian.zuercher@gmail.com"
              className="link"
            >
              yanis.sebastian.zuercher@gmail.com
            </a>
            。瑞士：可联系FDPIC；欧盟：可向主管监管机构投诉。
          </>
        ),
        items: [
          "访问权（第15条）",
          "更正（第16条）",
          "删除（第17条）",
          "限制处理（第18条）",
          "数据可携权（第20条）",
          "反对（第21条）",
        ],
      },
      changes: {
        title: "变更",
        p1: (
          <>
            因法律或功能变动，本政策可能更新。最新版见{" "}
            <LinkPreview
              href="https://sola.ysz.life/privacy"
              className="link"
              compact
            >
              {"https://sola.ysz.life/privacy"}
            </LinkPreview>
            。
          </>
        ),
      },
      impressum: {
        title: "法律声明",
        responsible: "网站负责人：",
        name: "Yanis Sebastian Zürcher",
        location: "瑞士，苏黎世",
        emailLabel: "邮箱：",
      },
      back: "返回",
    },
    ko: {
      pageTitle: "개인정보 처리방침",
      legalLabel: "법적 근거: ",
      intro: {
        title: "소개",
        p1: (
          <>
            이 개인 포트폴리오 웹사이트({" "}
            <LinkPreview href="https://sola.ysz.life" className="link" compact>
              {"https://sola.ysz.life"}
            </LinkPreview>{" "}
            )는 제 프로젝트와 프리랜스 서비스를 소개합니다. 본 개인정보
            처리방침은 스위스 연방 데이터 보호법(revFADP 2023)과 EU 일반
            개인정보 보호법(GDPR)을 준수하며, 어떤 데이터가 어떤 이유로
            처리되는지 설명합니다.
          </>
        ),
        controller: "데이터 컨트롤러:",
        controllerVal: "Yanis Sebastian Zürcher, 스위스",
        contact: "연락처:",
        email: "yanis.sebastian.zuercher@gmail.com",
      },
      hosting: {
        title: "호스팅",
        p1: (
          <>
            본 사이트는{" "}
            <LinkPreview href="https://vercel.com" className="link" compact>
              Vercel Inc.
            </LinkPreview>
            (미국 캘리포니아주 Walnut, 340 S Lemon Ave #4133, CA 91789)에서
            호스팅됩니다. Vercel은 웹사이트를 안전하고 안정적으로 제공하기 위해
            서버 로그에 연결 데이터(예: IP 주소, 브라우저 유형, 접속 시각)를
            저장합니다. 사이트 자체의 서버 기능(GitHub 활동 피드, Changelog,
            버전 확인, 링크 미리보기 카드)도 Vercel에서 실행됩니다.
          </>
        ),
        legal: "GDPR 제6조 1항 (f) — 사이트 운영 및 보호에 대한 정당한 이익.",
      },
      analytics: {
        title: "분석",
        p1: "방문 통계는 Vercel Analytics로 수집합니다. 데이터는 저장 전에 익명화되며, 쿠키나 교차 사이트 식별자는 설정되지 않습니다.",
        legal:
          "GDPR 제6조 1항 (f) — 개인정보를 침해하지 않으면서 성능을 분석·개선하기 위한 정당한 이익.",
      },
      cookies: {
        title: "쿠키",
        p1: "본 사이트는 추적 쿠키를 설정하지 않습니다. 호스팅 플랫폼은 보안 및 전송에 꼭 필요한 경우에만 필수 쿠키를 사용할 수 있습니다.",
      },
      contact: {
        title: "문의",
        p1: (
          <>
            문의 양식은 귀하의 이름, 이메일 주소, 제목, 메시지를{" "}
            <LinkPreview href="https://formspree.io" className="link" compact>
              Formspree
            </LinkPreview>
            로 보냅니다. Formspree는 저를 대신해 제출 내용을 받는 양식
            서비스입니다. 이메일로 연락하시는 경우 Formspree는 관여하지
            않습니다. 어느 경우든 보내신 내용은 문의 처리 및 필요한 후속 대응을
            위해서만 사용됩니다.
          </>
        ),
        legal:
          "GDPR 제6조 1항 (a) — 동의, 그리고 해당하는 경우 제6조 1항 (b) — 귀하의 요청에 따른 계약 전 조치.",
      },
      github: {
        title: "GitHub 콘텐츠",
        p1: (
          <>
            일부 콘텐츠는{" "}
            <LinkPreview href="https://github.com" className="link" compact>
              GitHub, Inc.
            </LinkPreview>{" "}
            (미국)에서 불러옵니다. 소개 페이지와 명령 팔레트에 표시되는 제 사진,
            추천사 사진 한 장(avatars.githubusercontent.com), 그리고 푸터의 라벨
            뒤에 있는 최신 커밋입니다. 최신 커밋은 귀하가 라벨에 마우스를
            올리거나 포커스하거나 열 때 api.github.com에서 요청됩니다. 이러한
            리소스를 요청할 때 귀하의 IP 주소가 전송됩니다. GitHub은 EU–US Data
            Privacy Framework에 참여합니다. 소개 페이지의 활동 피드와
            Changelog는 이 사이트의 서버가 GitHub에서 가져오므로, 귀하의
            브라우저는 이를 위해 GitHub에 접속하지 않습니다.
          </>
        ),
        legal:
          "GDPR 제6조 1항 (f) — 오픈 소스 활동을 보여 주기 위한 정당한 이익.",
      },
      requests: {
        title: "기타 제3자 요청",
        p1: "일부 기능은 다른 서비스에서 콘텐츠를 불러옵니다. 각 요청은 여느 웹 요청과 마찬가지로 귀하의 IP 주소와 브라우저 정보를 서비스에 전달하며, 여기에 적힌 내용도 함께 전달합니다. 어떤 요청에도 귀하가 이 사이트에 입력한 내용은 포함되지 않습니다.",
        items: [
          {
            term: "github-contributions-api.jogruber.de",
            text: "소개 페이지의 기여 캘린더는 페이지가 열릴 때 이 독립 서비스에서 불러옵니다. 요청에는 제 GitHub 계정과 해당 연도가 포함됩니다.",
          },
          {
            term: "unavatar.io",
            text: "소개 페이지의 추천사 사진은 이 아바타 서비스를 통해 불러옵니다. 요청에는 추천사 작성자의 LinkedIn 핸들이 포함됩니다.",
          },
          {
            term: "icons.duckduckgo.com",
            text: "미리보기가 있는 외부 링크에 마우스를 올리거나 포커스하면 DuckDuckGo에서 링크된 사이트의 아이콘을 불러옵니다. 요청에는 링크된 사이트의 도메인이 포함됩니다.",
          },
          {
            term: "image.thum.io",
            text: "프로젝트 상세 페이지에서는 외부 링크에 마우스를 올리거나 포커스하면 이 서비스에서 링크된 페이지의 스크린샷도 불러옵니다. 요청에는 링크의 전체 주소가 포함되며, 리퍼러 없이 전송됩니다.",
          },
        ],
        legal:
          "GDPR 제6조 1항 (f) — GitHub 활동, 추천사, 링크 미리보기를 보여 주기 위한 정당한 이익.",
      },
      storage: {
        title: "브라우저 저장소",
        p1: "이 사이트는 귀하의 브라우저 로컬 저장소와 세션 저장소에 몇 가지 항목을 저장합니다. 이 항목은 귀하의 기기에만 남습니다. 사이트는 이를 서버로 보내지 않으며, 브라우저에서 사이트 데이터를 지우면 삭제됩니다. 세션 항목은 탭을 닫으면 사라집니다.",
        items: [
          {
            term: "vite-ui-theme, vite-ui-scheme",
            text: "사용 중인 테마와 그 테마가 라이트인지 다크인지.",
          },
          {
            term: "background",
            text: "사용 중인 배경. 이전 키인 aurora-enabled는 한 번 읽힌 뒤 삭제됩니다.",
          },
          {
            term: "app-language",
            text: "귀하가 선택한 언어.",
          },
          {
            term: "sola-theme-callout-v1",
            text: "첫 방문 시 테마 안내를 닫았다는 사실.",
          },
          {
            term: "sola-seen-projects",
            text: "어떤 프로젝트 상세 페이지를 언제 열었는지. 상세 페이지 아래에 표시되는 관련 프로젝트의 순서를 정하는 데 사용됩니다.",
          },
          {
            term: "sola-update-dismissed-version (세션)",
            text: "사이트의 새 버전 안내를 닫았다는 사실.",
          },
          {
            term: "sola-page-diff:… (세션)",
            text: "푸터에서 표시되는 커밋의 캐시된 사본.",
          },
          {
            term: "preload-reload-at (세션)",
            text: "업데이트 후 페이지가 마지막으로 스스로 새로고침된 시각.",
          },
        ],
        legal:
          "GDPR 제6조 1항 (f) — 귀하의 설정과 이미 본 내용을 기억하기 위한 정당한 이익.",
      },
      processors: {
        title: "처리자",
        p1: "Vercel 및 Vercel Analytics에 의한 처리는 GDPR 제28조 및 revFADP 제9조에 부합하는 데이터 처리 계약의 적용을 받습니다. Formspree는 저를 대신해 문의 양식 제출을 처리합니다.",
      },
      rights: {
        title: "귀하의 권리",
        p1: "귀하는 열람, 정정, 삭제, 처리 제한, 데이터 이동을 요청할 수 있으며, 정당한 이익에 기반한 처리에 이의를 제기할 수 있습니다.",
        p2: (
          <>
            권리를 행사하려면{" "}
            <a
              href="mailto:yanis.sebastian.zuercher@gmail.com"
              className="link"
            >
              yanis.sebastian.zuercher@gmail.com
            </a>
            으로 이메일을 보내 주세요. 스위스 거주자는 FDPIC에, EU 거주자는 관할
            감독 기관에 불만을 제기할 수 있습니다.
          </>
        ),
        items: [
          "데이터 열람 (GDPR 제15조)",
          "정정 (GDPR 제16조)",
          "삭제 (GDPR 제17조)",
          "처리 제한 (GDPR 제18조)",
          "데이터 이동권 (GDPR 제20조)",
          "정당한 이익에 대한 이의 (GDPR 제21조)",
        ],
      },
      changes: {
        title: "변경",
        p1: (
          <>
            법률 또는 기능 변경으로 본 방침이 달라질 수 있습니다. 최신 버전은{" "}
            <LinkPreview
              href="https://sola.ysz.life/privacy"
              className="link"
              compact
            >
              {"https://sola.ysz.life/privacy"}
            </LinkPreview>
            에서 확인할 수 있습니다.
          </>
        ),
      },
      impressum: {
        title: "법적 고지",
        responsible: "본 웹사이트 책임자:",
        name: "Yanis Sebastian Zürcher",
        location: "취리히, 스위스",
        emailLabel: "이메일:",
      },
      back: "뒤로",
    },
  } as const;

  const privacyLanguage = language;

  // last updated utilities
  const LAST_UPDATED_ISO = "2026-11-30"; // update when content meaningfully changes
  const updatedDate = new Date(LAST_UPDATED_ISO);
  const formattedUpdated = updatedDate.toLocaleDateString(
    INTL_LOCALE[language],
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    },
  );
  const updatedLabel = {
    en: "Updated",
    de: "Aktualisiert",
    es: "Actualizado",
    ja: "更新",
    ko: "업데이트",
    zh: "已更新",
  }[language];

  const h = () => {
    n(-1);
  };

  return (
    <>
      <meta name="description" content={t.seo.privacy.description} />

      <div className="max-w-4xl mx-auto">
        <Reveal className="mb-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink
                  render={
                    <Link to="/">
                      <span className="text-muted-foreground hover:text-primary transition-colors">
                        {t.common.home}
                      </span>
                    </Link>
                  }
                />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{t.footer.privacy}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Reveal>
      </div>

      <Reveal className="mb-16 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 tracking-tight text-wrap wrap-break-word">
          {L[privacyLanguage].pageTitle}
        </h1>
        <div className="mt-8 flex items-center justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-border bg-background px-2.5 py-1 text-2xs/[1rem] text-foreground/60">
            {updatedLabel}:{" "}
            <span className="font-medium text-foreground">
              {formattedUpdated}
            </span>
          </span>
        </div>
      </Reveal>

      <div className="max-w-4xl mx-auto">
        <div className="space-y-8">
          {/* Intro card */}
          <Reveal as="section" id="introduction">
            <Card className="gap-0 h-full px-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                {L[privacyLanguage].intro.title}
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-base">
                <p>{L[privacyLanguage].intro.p1}</p>
                <p>
                  <strong className="text-foreground">
                    {L[privacyLanguage].intro.controller}
                  </strong>{" "}
                  {L[privacyLanguage].intro.controllerVal}
                  <br />
                  <strong className="text-foreground">
                    {L[privacyLanguage].intro.contact}
                  </strong>{" "}
                  <a
                    href="mailto:yanis.sebastian.zuercher@gmail.com"
                    className="link"
                  >
                    {L[privacyLanguage].intro.email}
                  </a>
                </p>
              </div>
            </Card>
          </Reveal>

          {/* Two-column cards where space allows */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal as="section" id="hosting">
              <Card className="gap-0 h-full px-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  {L[privacyLanguage].hosting.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {L[privacyLanguage].hosting.p1}
                </p>
                <p className="text-muted-foreground leading-relaxed text-base mt-3">
                  <strong className="text-foreground">
                    {L[privacyLanguage].legalLabel}
                  </strong>
                  {L[privacyLanguage].hosting.legal}
                </p>
              </Card>
            </Reveal>

            <Reveal as="section" id="analytics">
              <Card className="gap-0 h-full px-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  {L[privacyLanguage].analytics.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {L[privacyLanguage].analytics.p1}
                </p>
                <p className="text-muted-foreground leading-relaxed text-base mt-3">
                  <strong className="text-foreground">
                    {L[privacyLanguage].legalLabel}
                  </strong>
                  {L[privacyLanguage].analytics.legal}
                </p>
              </Card>
            </Reveal>
          </div>

          <Reveal as="section" id="cookies">
            <Card className="gap-0 h-full px-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                {L[privacyLanguage].cookies.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base">
                {L[privacyLanguage].cookies.p1}
              </p>
            </Card>
          </Reveal>

          <Reveal as="section" id="contact">
            <Card className="gap-0 h-full px-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                {L[privacyLanguage].contact.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base">
                {L[privacyLanguage].contact.p1}
              </p>
              <p className="text-muted-foreground leading-relaxed text-base mt-3">
                <strong className="text-foreground">
                  {L[privacyLanguage].legalLabel}
                </strong>
                {L[privacyLanguage].contact.legal}
              </p>
            </Card>
          </Reveal>

          <Reveal as="section" id="github">
            <Card className="gap-0 h-full px-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                {L[privacyLanguage].github.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base">
                {L[privacyLanguage].github.p1}
              </p>
              <p className="text-muted-foreground leading-relaxed text-base mt-3">
                <strong className="text-foreground">
                  {L[privacyLanguage].legalLabel}
                </strong>
                {L[privacyLanguage].github.legal}
              </p>
            </Card>
          </Reveal>

          {[
            {
              id: "third-party-requests",
              section: L[privacyLanguage].requests,
            },
            { id: "browser-storage", section: L[privacyLanguage].storage },
          ].map(({ id, section }) => (
            <Reveal as="section" id={id} key={id}>
              <Card className="gap-0 h-full px-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  {section.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {section.p1}
                </p>
                <dl className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {section.items.map((item) => (
                    <div key={item.term}>
                      <dt className="font-mono text-foreground wrap-break-word">
                        {item.term}
                      </dt>
                      <dd className="mt-0.5 leading-relaxed">{item.text}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-muted-foreground leading-relaxed text-base mt-4">
                  <strong className="text-foreground">
                    {L[privacyLanguage].legalLabel}
                  </strong>
                  {section.legal}
                </p>
              </Card>
            </Reveal>
          ))}

          <Reveal as="section" id="processors">
            <Card className="gap-0 h-full px-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                {L[privacyLanguage].processors.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base">
                {L[privacyLanguage].processors.p1}
              </p>
            </Card>
          </Reveal>

          <Reveal as="section" id="rights">
            <Card className="gap-0 h-full px-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                {L[privacyLanguage].rights.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base">
                {L[privacyLanguage].rights.p1}
              </p>
              {"items" in L[privacyLanguage].rights &&
                Array.isArray(L[privacyLanguage].rights.items) && (
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                    {(L[privacyLanguage].rights.items as string[]).map(
                      (item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden
                            className="flex h-5 shrink-0 items-center"
                          >
                            <span className="size-1.5 rounded-full bg-primary/70" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ),
                    )}
                  </ul>
                )}
              <p className="text-muted-foreground leading-relaxed text-base mt-4">
                {L[privacyLanguage].rights.p2}
              </p>
            </Card>
          </Reveal>

          <Reveal as="section" id="changes">
            <Card className="gap-0 h-full px-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                {L[privacyLanguage].changes.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base">
                {L[privacyLanguage].changes.p1}
              </p>
            </Card>
          </Reveal>

          {/* the legal notice is its own part of the page: set apart by
              space, where it used to be a rule */}
          <Reveal as="section" id="impressum" className="pt-8">
            <Card className="gap-0 h-full px-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                {L[privacyLanguage].impressum.title}
              </h2>
              <div className="text-muted-foreground leading-relaxed space-y-2 text-base">
                <p>
                  <span className="font-semibold text-foreground">
                    {L[privacyLanguage].impressum.responsible}
                  </span>
                </p>
                <p>{L[privacyLanguage].impressum.name}</p>
                <p>{L[privacyLanguage].impressum.location}</p>
                <p>
                  <span className="font-semibold text-foreground">
                    {L[privacyLanguage].impressum.emailLabel}
                  </span>{" "}
                  <a
                    href="mailto:yanis.sebastian.zuercher@gmail.com"
                    className="link"
                  >
                    yanis.sebastian.zuercher@gmail.com
                  </a>
                </p>
              </div>
            </Card>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <IconButton
            icon={<ArrowLeftIcon className="size-4" />}
            variant="ghost"
            size="sm"
            iconPosition="left"
            onClick={h}
          >
            {L[privacyLanguage].back}
          </IconButton>
        </Reveal>
      </div>
    </>
  );
};

export default Privacy;
