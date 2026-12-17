import type { ArchetypeId, CategoryId } from "@/engine/types";
import type { ProfileWords, ToolWords } from "../en/app";

export const DE_CATEGORIES: Readonly<Record<CategoryId, string>> = {
  essentials: "Das Wichtigste",
  write: "Schreiben und Dokumente",
  organize: "Mein Leben organisieren",
  website: "Eine Website bauen",
  research: "Recherche",
  learn: "Lernen",
  data: "Daten und Diagramme",
  create: "Gestalten",
  automate: "Automatisieren",
  community: "Aus der Community",
};

const SYSTEM = "Mein persönliches Ordnungssystem (eine kleine App nur für mich)";
export const DE_MISSIONS: readonly string[] = ["Mein erstes PDF", SYSTEM, "Meine erste Website"];

/** Names of activities, not of people: they fit everyone. */
export const DE_PROFILES: Readonly<Record<ArchetypeId, ProfileWords>> = {
  writer: {
    name: "Schreiben",
    tagline: "Du machst aus Ideen Dokumente, Beiträge und Geschichten.",
    missions: [
      "Mein erstes PDF: ein schön gestaltetes Dokument aus meinen Notizen",
      "Eine Schreibhilfe, die meinen Stil behält und meine Entwürfe ordnet",
      "Meine erste Website, um meine Texte zu zeigen",
    ],
  },
  organizer: {
    name: "Organisation",
    tagline: "Du willst E-Mails, Kalender und Listen im Griff haben.",
    missions: ["Mein Wochenplan, aus meinen E-Mails und meinem Kalender", SYSTEM, "Mein erstes PDF: eine klare Zusammenfassung meiner Woche"],
  },
  builder: {
    name: "Websites und Apps",
    tagline: "Du willst Websites und kleine Apps bauen.",
    missions: [
      "Meine erste Website, online mit einem echten Link",
      "Eine kleine App, die eines meiner Alltagsprobleme löst",
      "Mein erstes PDF: mein Projekt auf einer Seite",
    ],
  },
  analyst: {
    name: "Analyse",
    tagline: "Du willst Antworten aus deinen Zahlen und Dateien.",
    missions: [
      "Meine erste Seite mit Diagrammen, aus einer meiner Tabellen",
      "Ein Dashboard, das sich aus meinen Dateien aktualisiert",
      "Mein erster Bericht als PDF",
    ],
  },
  automator: {
    name: "Automatisierung",
    tagline: "Du willst das Langweilige, sich Wiederholende loswerden.",
    missions: [
      "Meine erste Automatisierung: eine Zusammenfassung meines Posteingangs, wann immer ich frage",
      "Eine Aufgabe, die Claude mit meiner Erlaubnis im Browser erledigt",
      SYSTEM,
    ],
  },
  marketer: {
    name: "Marketing",
    tagline: "Du willst etwas bekannt machen oder verkaufen und damit auffallen.",
    missions: [
      "Mein Marketingplan auf einer Seite: mit wem ich rede und was ich sage",
      "Eine Seite, die mein Angebot zeigt, mit Worten, die zum Handeln bewegen",
      "Ein Monat Beiträge, geschrieben und bereit zum Veröffentlichen",
    ],
  },
  creator: {
    name: "Gestaltung",
    tagline: "Du willst Plakate, Bilder und Seiten, die zu dir passen.",
    missions: ["Mein erstes Plakat, entworfen aus einem Satz", "Eine Website auf einer Seite, die zu mir passt", "Eine Reihe passender Bilder für meine Beiträge"],
  },
  student: {
    name: "Studium",
    tagline: "Du lernst gerade etwas und willst es schneller verstehen.",
    missions: [
      "Ein Lernblatt aus meinen Mitschriften",
      "Ein Quiz, das mich zu einem Kapitel abfragt (eine kleine App nur für mich)",
      "Mein erstes PDF: eine saubere Arbeit, mit Quellen",
    ],
  },
  neo: {
    name: "Neo",
    tagline: "Du willst die Maschine verstehen, nicht nur benutzen. Bis ganz unten im Kaninchenbau.",
    missions: [
      "5 Terminal-Befehle verstehen, einen nach dem anderen, durch Ausprobieren",
      "Mein erster eigener Skill, mit Claude gebaut (der Tag, an dem ich Kung-Fu kann)",
      "Sehen, was Claude auf meinem Computer anfassen darf, und selbst eine Einstellung ändern",
    ],
  },
};

export const DE_TOOLS: Readonly<Record<string, ToolWords>> = {
  "home-base": { name: "Basis und save", blurb: "Deine Ordner, deine Hausregeln und das System save / RESUME, damit Claude sich an dich erinnert" },
  "memory-import": {
    name: "ChatGPT-Gedächtnis mitbringen",
    blurb: "Übernimm, was ChatGPT oder Gemini über dich weiß, damit du nicht bei null anfängst",
    summary: "Fragt nach deinem ChatGPT-Gedächtnis (oder du überspringst es)",
  },
  "status-bar": {
    name: "Statusleiste",
    blurb: "Eine Zeile ganz unten, die zeigt, wie viel Platz und Kontingent dir bleibt",
    summary: "Richtet deine Statusleiste selbst ein: Du sagst nur Ja, wenn ein Fenster fragt",
  },
  "done-sound": {
    name: "Ein Ton, wenn Claude fertig ist",
    blurb: "Ein sanfter Ton, wenn Claude fertig ist oder eine Frage auf dich wartet",
    summary: "Spielt einen leisen Ton, wenn es fertig ist oder dein Ja braucht",
  },
  lvlup: {
    name: "Aufsteigen (/lvlup)",
    blurb: "Für später: ein kurzer Blick darauf, wie du Claude nutzt, und höchstens ein Vorschlag",
    summary: "Fügt /lvlup für später hinzu: Claude schaut, wie du arbeitest, und schlägt eine Sache vor",
  },
  documents: { name: "PDF, Word, Excel und PowerPoint", blurb: "Offizielle Skills von Anthropic, um echte Office-Dateien zu erstellen und zu bearbeiten" },
  markitdown: {
    name: "Jede Datei als Text (MarkItDown)",
    blurb: "Macht aus PDF, Word, Excel und PowerPoint sauberen Text, den Claude gut liest",
    summary: "Wandelt deine PDFs und Office-Dateien vor dem Lesen in sauberen Text um",
  },
  gmail: { blurb: "E-Mails lesen, sortieren und entwerfen (Claude fragt, bevor etwas gesendet wird)" },
  "google-calendar": { name: "Google Kalender", blurb: "Deine Woche sehen, freie Zeit finden, Termine planen" },
  "google-drive": { blurb: "Deine Dokumente und Tabellen finden und lesen" },
  "microsoft-365": { name: "Outlook und OneDrive", blurb: "Deine Outlook-Mails und deinen Kalender lesen und deine OneDrive-Dateien finden" },
  notion: { blurb: "Deine Notion-Seiten und -Listen lesen und aktualisieren, mit fertigen Hilfen: Besprechungen, Wochenrückblick, Semesterplan" },
  github: { blurb: "Deine Projekte online sichern und Websites veröffentlichen", account: "GitHub (kostenlos)" },
  vercel: { blurb: "Deine Website mit einem echten Link online stellen, kostenlos für private Projekte", account: "Vercel (kostenloser Hobby-Tarif, private Nutzung)" },
  "web-research": { name: "Webrecherche", blurb: "Claude sucht im Web und liest Seiten für dich, mit Links" },
  "data-pages": { name: "Diagramme und Dashboards", blurb: "Mach aus einer Tabelle Diagramme, die du im Browser öffnest, ohne Installation" },
  canva: { blurb: "Canva-Designs aus Claude heraus erstellen und bearbeiten" },
  zapier: {
    blurb: "Tausende Apps verbinden und Claude einfache Automatisierungen starten lassen",
    account: "Zapier (kostenloser Tarif: Jede Aktion kostet 2 Aufgaben des Monatskontingents)",
  },
  "claude-in-chrome": { name: "Claude in Chrome", blurb: "Claude klickt und füllt Formulare in deinem Browser aus, mit deiner Erlaubnis" },
  todoist: { blurb: "Aufgaben hinzufügen, finden und abhaken und deinen Tag danach planen", account: "Todoist (kostenloser Beginner-Tarif)" },
  hubspot: { blurb: "Deine Kundenliste: Kontakte, Geschäfte und Kampagnen finden und aktualisieren", account: "HubSpot (kostenloses CRM)" },
  wordpress: { blurb: "Eine WordPress.com-Website im Gespräch mit Claude bauen und pflegen, auch kostenlose", account: "WordPress.com (kostenlose Website)" },
  "claude-academy": { blurb: "Anthropics kostenlose Lektionen über Claude, direkt in deiner Unterhaltung gefunden und gelesen" },
  quizlet: { blurb: "Mach aus deinen Notizen Lernkarten und lerne direkt in der Unterhaltung", account: "Quizlet (kostenloses Konto)" },
  wolfram: { blurb: "Exakte Mathematik, Umrechnungen und echte Zahlen, berechnet statt geraten" },
  firecrawl: { blurb: "Im Web suchen und jede Seite als sauberen Text lesen, kostenlos bis zu einem Tageslimit, ohne Konto" },
  unsplash: { blurb: "Kostenlose Fotos für deine Website, deine Beiträge und deine Folien finden", account: "Unsplash (kostenloses Konto)" },
  "marketing-anthropic": {
    name: "Marketing-Werkzeugkasten",
    blurb: "8 Skills von Anthropic: Kampagnenplan, Inhalte, E-Mail-Serie, SEO-Check, Markenprüfung",
  },
  node: { blurb: "Der Motor der meisten Web-Tools: Damit kann Claude echte Web-Apps auf deinem Computer bauen und starten" },
  playwright: { blurb: "Claude öffnet ein eigenes Browserfenster, um deine Seiten zu testen: klickt, tippt und macht Screenshots" },
  "long-docs": {
    name: "Lange Dokumente, Schritt für Schritt",
    blurb: "Claude begleitet dich durch ein langes Dokument: die Gliederung, jeder Teil, dann ein Test mit frischem Blick",
  },
  "web-design": { name: "Schönere Websites", blurb: "Seiten mit echten Designentscheidungen (Schrift, Farbe, Aufbau) statt der üblichen Vorlagenoptik" },
  posters: { name: "Plakate und Bilder", blurb: "Ein Plakat, ein Titelbild oder eine Grafik aus einem Satz, als Bild oder PDF" },
  "skill-maker": { name: "Eigene Skills bauen", blurb: "Bring Claude eine deiner Aufgaben einmal bei, in deinen Worten, und nutze sie, wann du willst" },
  "grill-me": {
    name: "Erst die Fragen (grill-me)",
    blurb: "Vor dem Bauen stellt Claude bis zu 10 kurze Fragen, jede mit der Antwort, die es empfiehlt",
    summary: "Fügt /grill-me hinzu: Claude fragt, bevor es baut",
  },
  "show-me": {
    name: "Zeig's mir (Schaubilder)",
    blurb: "Claude erklärt mit einem kleinen Schaubild oder einer einfachen Seite im Browser statt mit langem Text",
    summary: "Fügt /show-me hinzu: ein kleines Schaubild statt langem Text",
  },
  teach: {
    name: "Alles lernen (teach)",
    blurb: "Claude bringt dir ein Thema in kurzen Lektionen bei, lässt dich üben und merkt sich, wo ihr aufgehört habt",
    summary: "Fügt /teach hinzu: ein Thema in kurzen Lektionen, eine nach der anderen",
  },
  marketing: { name: "Marketing-Skills", blurb: "53 Skills für Verkaufsseiten, E-Mails, SEO, Preise und Produktstarts, von einem Marketingprofi geschrieben" },
  humanizer: { name: "Klingt nach dir (Humanizer)", blurb: "Schreibt einen Text, der nach KI klingt, so um, dass er nach dir klingt, ohne den Inhalt zu ändern. Für Englisch gemacht" },
  scrapling: { name: "Web-Sammler (Scrapling)", blurb: "Sammle dieselbe Information von vielen Webseiten in einer sauberen Tabelle" },
  "react-grab": {
    name: "Zeig drauf (React Grab)",
    blurb: "Zeig auf deiner eigenen Website auf eine beliebige Stelle und füge sie in Claude ein, um sie zu ändern",
    summary: "Merkt React Grab für deine erste Website vor: Du zeigst, was sich ändern soll",
  },
};
