import { BEFORE } from "@/engine/content";
import { translateCards } from "../build";
import type { AppText } from "../en/app";
import { DE_CATEGORIES, DE_MISSIONS, DE_PROFILES, DE_TOOLS } from "./tools";

const CURSOR = "Ein Fenster mit blinkendem Cursor: Hier fügst du die Befehle ein.";

export const DE_APP: AppText = {
  lang: "de",
  dates: {
    months: ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sept.", "Okt.", "Nov.", "Dez."],
    day: "{d}. {m}",
    dayYear: "{d}. {m} {y}",
  },
  start: "Meinen Prompt erstellen",
  motion: { play: "Animationen abspielen", pause: "Animationen anhalten" },
  copy: {
    copy: "Kopieren",
    copied: "Kopiert ✓",
    group: "{label}: Text zum Kopieren",
    done: "In die Zwischenablage kopiert",
    selected: "Text markiert, drücke Strg+C oder Cmd+C",
  },
  send: {
    subject: "Meine Startite-Einrichtung",
    body: "Öffne das auf deinem Computer:",
    link: "Link zu dieser Einrichtung",
    copy: "Link kopieren",
    mail: "Mir per E-Mail schicken",
    copied: "Link kopiert.",
    blocked: "Dein Browser hat das Kopieren blockiert. Der Link ist markiert: Drücke Strg+C (Cmd+C auf dem Mac).",
  },
  before: {
    title: "Bevor du anfängst",
    list: translateCards(
      BEFORE,
      {
        computer: [
          "Ein Computer mit Mac, Windows oder Linux",
          "Kein Handy oder Tablet. Du bist gerade an einem? Triff deine Auswahl hier und schick dir dann den Link.",
        ],
        plan: ["Ein bezahltes Claude-Abo", "Ab Pro: Der kostenlose Tarif enthält Claude Code nicht.", "Preise ansehen"],
        time: [
          "Eine ruhige halbe Stunde",
          "Die Installation dauert ein paar Minuten. Dann stellt Claude dir ein paar Fragen und richtet alles ein, während du zusiehst.",
        ],
      },
      "de",
    ),
    phone: "Du bist an einem Handy oder Tablet.",
    phoneLead: "Triff unten deine Auswahl, schick diesen Link an deinen Computer und mach dort weiter. Er behält deine Auswahl.",
  },
  steps: {
    one: ["Schritt 1", "Erzähl uns von dir."],
    two: ["Schritt 2", "Wähle, was Claude tun soll."],
    three: ["Schritt 3", "Hol dir dein Startite."],
    fromLink: "**Diese Auswahl kommt aus einem Link.** Prüfe sie, bevor du weitermachst: deinen Computer, dann die Kästchen in Schritt 2.",
    quizAsk: "Du weißt nicht, was du brauchst?",
    quizLink: "Beantworte 2 Fragen",
    quizAfter: "und wir haken die Kästchen für dich an.",
    show: "Meinen Prompt zeigen",
    recap: "{n} Tools · {os} · funktioniert mit Claude Pro, Max und Ultra",
    noscript:
      "Diese Seite baut deinen Prompt in deinem Browser und braucht dafür JavaScript. Schalte JavaScript ein und lade die Seite neu, oder folge den [Schritten von Hand auf GitHub (auf Englisch)](hand).",
  },
  about: {
    computer: "Dein Computer",
    computerPhone: "Dein Computer (nicht dieses Gerät)",
    situation: "Claude Code auf diesem Computer",
    fresh: "Noch nicht installiert",
    installed: "Schon installiert",
    update: "Schon mit Startite eingerichtet",
    language: "Claude spricht mit dir",
    caution: "Wie vorsichtig soll Claude sein?",
    careful: "Vor jeder Aktion fragen",
    relaxed: "Auto, mit Sicherheitskontrolle",
    name: "Wie soll Claude dich nennen?",
    nameNote: "(freiwillig, bleibt hier)",
    more: "Mehr Optionen: dein Claude-Abo, deine Erfahrung",
    plan: "Dein Claude-Abo",
    level: "Schon mal ein Terminal benutzt?",
    levelNew: "Nie",
    levelSome: "Ein paar Mal",
  },
  picker: {
    profiles: "Starte mit einem oder mehreren Profilen",
    upTo: "Wähle bis zu {n}: Ihre Tools kommen zusammen. Klicke noch einmal, um eines auszuschalten.",
    full: "Das sind {n} Profile, mehr geht nicht. Schalte eines aus, um ein anderes zu wählen.",
    weight: "Deine Einrichtung fügt jeder Sitzung etwa {tokens} Tokens hinzu.",
    weightAsk: "Was heißt das?",
    suggest: "Passt gut zu deiner Auswahl: {name}, ein Community-Tool von {by}. Du entscheidest.",
    suggestMaker: "Passt gut zu deiner Auswahl: {name}, von {by}. Du entscheidest.",
    add: "{name} hinzufügen",
    whyFew: {
      title: "Warum klein anfangen?",
      body: "Am ersten Tag kannst du nicht wissen, was du brauchst. Deshalb schlagen wir dir ein paar geprüfte Tools vor, und du lernst, gut damit umzugehen. Nach ein paar Projekten zeigt deine eigene Arbeit, was fehlt: Tippe /lvlup, und Claude schlägt eine Ergänzung vor, oder keine.",
    },
    community: "Von unabhängigen Leuten gemacht, nicht von Anthropic. Wir lesen jedes und notieren das Prüfdatum. Nie für dich angehakt.",
    always: "immer dabei",
    by: "Von {maker}",
    byCommunity: "Community · {maker}",
    onGithub: "{maker} auf GitHub",
    skill: "Skill",
    verified: "geprüft am {date}",
    notVerified: "noch nicht geprüft",
    otherTitle: "Du suchst eine andere App?",
    other: "[Claudes eigenes Verzeichnis](directory) listet über tausend Konnektoren. Bevor du einen hinzufügst, prüfe drei Dinge auf seiner Seite:",
    checks: [
      "Wer ihn macht: Die Seite sollte die Firma hinter der App nennen, eine, die du schon kennst.",
      "Was er verlangt: die Anmeldung bei einem Konto, das du schon hast, mit einem kostenlosen Tarif, der reicht.",
      "Was er kann: Lies die Liste seiner Werkzeuge und lass ihn weg, wenn er mehr kann, als du brauchst.",
    ],
    otherEnd:
      "Anthropic listet sie, sagt aber, dass es nicht für jeden prüfen kann, ob er wie gedacht funktioniert: Füge nur Konnektoren von Herstellern hinzu, denen du vertraust.",
    missing:
      "Noch nicht für {os}: {list}. Dort brauchen sie ein Administratorpasswort oder ein Tool, das eines verlangt, und das kann Claude nicht für dich eintippen.",
  },
  quiz: {
    count: "Frage {n} von {total}",
    cancel: "Abbrechen",
    back: "Zurück",
    done: "Meine Einrichtung zeigen",
    next: "Weiter",
    goals: {
      title: "Was soll Claude für dich tun? (wähle alles, was passt)",
      options: {
        write: "Dokumente, Beiträge und PDFs schreiben",
        organize: "Meine E-Mails, meinen Kalender und meine Listen ordnen",
        website: "Eine Website oder kleine App bauen",
        data: "Meine Zahlen und Tabellen verstehen",
        automate: "Langweilige, wiederkehrende Aufgaben automatisieren",
        create: "Bilder und Social-Media-Beiträge gestalten",
        market: "Etwas bewerben oder verkaufen",
        learn: "Etwas Neues lernen oder studieren",
      },
    },
    tools: {
      title: "Wo liegen deine E-Mails, dein Kalender und deine Notizen? (wähle, was du nutzt, oder nichts)",
      options: {
        gmail: "Gmail",
        "google-calendar": "Google Kalender",
        "google-drive": "Google Drive",
        "microsoft-365": "Outlook oder OneDrive (Microsoft)",
        notion: "Notion",
      },
    },
  },
  result: {
    sendTitle: "Schick das zuerst an deinen Computer",
    sendLead: "Die Schritte unten machst du an deinem Computer. Dieser Link öffnet die Seite dort wieder, mit deiner Auswahl.",
    installTitle: {
      fresh: "Claude Code installieren",
      installed: "Claude Code aktualisieren, dann deinen Claude-Ordner anlegen",
      update: "Claude Code aktualisieren, dann deinen Claude-Ordner öffnen",
    },
    optional: "freiwillig",
    expect: "Das solltest du sehen",
    different:
      "Sieht etwas anders aus? Lies Anthropics [Terminal-Anleitung für den Einstieg](terminal) und die [Hilfe zur Installation](troubleshoot), oder schreib an [{mail}](mail).",
    pasteTitle: "Füge das in Claude ein",
    paste:
      "Claude ist in deinem Claude-Ordner geöffnet (Schritt A): Oben zeigt Claude einen Ordner, der auf Claude endet. Füge das hier als Erstes ein, vor allem anderen, drücke Enter und folge den Hinweisen.",
    promptNote: "Dieser Text ist auf Englisch, das ist normal: Er richtet sich an Claude. Mit dir spricht Claude in der Sprache, die du in Schritt 1 gewählt hast.",
    bookTitle: "Während Claude arbeitet: dein Buch",
    book:
      "The Startite Handbook beginnt, wo diese Seite aufhört: was Claude gerade gebaut hat, wie du um etwas bittest, deine erste Woche Tag für Tag und was du tust, wenn etwas nicht klappt. Es ist kostenlos und vorerst auf Englisch.",
    bookOpen: "Handbuch öffnen (PDF, auf Englisch)",
    memoryTitle: "Freiwillig: wenn Claude nach deinem Profil fragt",
    memory:
      "Während Claude deinen Ordner anlegt, füge das in ChatGPT (oder Gemini) ein. Lies die Antwort, lösche alles Private und behalte sie in einer Notiz. Füge sie noch nicht in Claude ein: Nach ein paar Minuten fragt Claude nach deinem Profil. Dann fügst du sie ein.",
    memoryLabel: "ChatGPT oder Gemini",
    doTitle: "Was Claude tun wird",
    explains: "Claude erklärt jeden Schritt vorher in einer Zeile.",
    keeps: "Nichts in deinem Ordner wird ohne dein Ja ersetzt.",
    halfHour: "Plane etwa eine halbe Stunde ein, Fragen inklusive.",
    backTitle: "An einem anderen Tag weitermachen",
    back: "Öffne {shell}, füge diese Zeile ein und drücke Enter. Tippe dann RESUME HOME-BASE. Das steht auch in START-HERE.txt in deinem Claude-Ordner.",
  },
  stuck: {
    link: "Kommst du nicht weiter? Frag Claude",
    hint: "(öffnet claude.ai mit deiner fertigen Frage, kostenloses Konto)",
    opened: "In einem neuen Tab geöffnet, die Frage ist auch kopiert: Ist das Feld leer, füge sie ein ({keys}) und ergänze, was dein Bildschirm zeigt.",
  },
  buddy: {
    label: "Was deine Einrichtung wiegt",
    setup: "Deine Einrichtung",
    itself: "Claude Code allein",
    long: "Eine lange Unterhaltung, nie geleert",
    compareNote: "Claude liest bei jeder Nachricht die ganze Unterhaltung neu. Tippe save, dann /clear, und du bist wieder bei den ersten beiden Zeilen.",
    about: "etwa {tokens} Tokens",
    adds: "Deine Einrichtung fügt etwa {tokens} Tokens hinzu.",
    small: "Verkleinern",
    details: "Details zeigen",
    close: "Schließen",
    back: "Zurück zu meinen Tools",
    compare: "Mit einer langen Unterhaltung vergleichen",
    note: "In Tokens, den kleinen Wortstücken, die Claude liest. Gemessen am {date}, zu Beginn einer Sitzung; ein geöffnetes Tool kommt dazu.",
  },
  tips: {
    give: "Gib mir einen Tipp",
    another: "Noch ein Tipp",
    list: [
      "Ein Tool liegt brach? Tippe /mcp und schalte es aus. Es bleibt installiert.",
      "Neues Thema? Tippe save, dann /clear. Frische Unterhaltung, leichte Unterhaltung.",
      "Lange Unterhaltungen kosten mehr: Claude liest jedes Mal alles neu.",
      "Tippe /context und sieh, was Claudes Kopf füllt.",
      "Tippe /usage und sieh, was dein Abo auffrisst.",
      "Längere Pause? Save, dann /clear. Alte Unterhaltungen zu wecken kostet mehr.",
      "Sei genau. „Mach den Titel blau“ schlägt „verbessere meine Seite“.",
      "Großes Projekt? Drücke Umschalt+Tab, bis plan mode erscheint. Claude plant zuerst.",
      "Falsche Richtung? Drücke Esc. Warte nicht auf das Ende.",
      "Einfache Aufgabe? Tippe /model und wähle Sonnet. Kostet weniger als Opus.",
      "Leichte Frage? Senke den Aufwand mit /effort.",
      "Halte CLAUDE.md unter 200 Zeilen. Claude lädt sie in jeder Sitzung.",
      "Skills schlafen. Nur ihr Name und ihre Beschreibung werden geladen.",
      "Zu viele Skills? Tippe /skills und schalte einige aus.",
      "/compact liest die ganze Unterhaltung noch einmal. /clear kostet nichts.",
    ],
  },
  crystal: {
    label: "Der Startite-Kristall, aus Textzeichen gezeichnet. Er dreht sich, und sein Gesicht folgt dem Zeiger.",
    hello: "Wann immer du willst.",
    dizzy: "Hui. Zu schnell.",
    late: "Es ist spät. Tippe save und geh schlafen.",
    asleep: "zzz…",
    awake: "Ich habe nicht geschlafen!",
  },
  /** Said in the corner of the page: see components/Eggs.tsx. */
  eggs: {
    save: "Notiert. Na ja, in Claude dann wirklich.",
    resume: "Genau hier waren wir. In Claude merke ich mir auch den Rest.",
    cleared: "Alles leer. Deine Auswahl ist sicher. Tippe RESUME, um die Seite zurückzuholen.",
    bringBack: "Zurückholen",
    resumed: "Da sind wir wieder. Genau das macht RESUME.",
    switched: "Hallo! Derselbe Kristall, andere Worte.",
    heavy: "Und ich soll das alles tragen?",
    realWorld: "Willkommen in der wirklichen Welt.",
    console: "Du hast die Konsole geöffnet? Dann macht dir das Terminal keine Angst.",
  },
  secret: {
    label: "Geheimes Spiel",
    title: "Du hast das Geheimnis gefunden.",
    text: "Du kennst deine Klassiker. Fängst du ein paar Blütenblätter?",
    close: "Zurück zur Seite",
  },
  demo: {
    label: "Beispiel: Claude richtet sich selbst ein",
    hello: "Hallo Claude. Das habe ich mit Startite vorbereitet…",
    settingUp: "Einrichtung",
    status: "Status",
    ok: "OK",
    busy: "Läuft",
    wait: "Wartet",
    caption: "Beispiel: das Profil {name}, von Claude eingerichtet",
  },
  game: {
    label: "Seite nicht gefunden",
    title: "Diese Seite ist nicht hier.",
    text: "Der Wind hat sie mitgenommen. Fängst du so lange ein paar Blütenblätter?",
    play: "Blütenblätter fangen",
    again: "Noch einmal",
    home: "Zurück zur Einrichtung",
    hint: "Maus, Finger oder Pfeiltasten. Eine Seite ist fünf Blütenblätter wert.",
    started: "Das Spiel läuft. Drücke Escape zum Beenden.",
    verdict: {
      none: "Der Wind war schneller. Noch ein Versuch?",
      one: "1 Punkt. Nicht schlecht für eine verlorene Seite.",
      few: "{n} Punkte. Nicht schlecht für eine verlorene Seite.",
      some: "{n} Punkte. Der Zweig ist beeindruckt.",
      many: "{n} Punkte. Deine Einrichtung wird dir jetzt leicht vorkommen.",
      answer: "42 Punkte. Die Antwort auf alles, Blütenblätter inklusive.",
    },
  },
  install: {
    open: {
      mac: { title: "Öffne das Terminal", note: "Drücke Cmd + Leertaste, tippe Terminal, drücke Enter.", expect: CURSOR },
      windows: {
        title: "Öffne PowerShell",
        note: "Drücke die Windows-Taste, tippe PowerShell, drücke Enter.",
        expect: "Ein Fenster, dessen Zeile mit PS C:\\Users\\ und deinem Namen beginnt.",
      },
      linux: { title: "Öffne ein Terminal", note: "Drücke Strg + Alt + T. Öffnet sich nichts, such in deinen Apps nach Terminal.", expect: CURSOR },
    },
    paste: {
      mac: "Füge sie mit Cmd + V ein und drücke Enter.",
      windows: "Füge sie mit Strg + V (oder Rechtsklick) ein und drücke Enter.",
      linux: "Füge sie mit Strg + Umschalt + V ein und drücke Enter.",
    },
    installTitle: "Installiere Claude Code",
    installed: "Die Worte „Claude Code successfully installed!“",
    wait: "Beim Herunterladen bewegt sich nichts: Lass das Fenster offen und warte.",
    whereTitle: {
      mac: "Sag deinem Terminal, wo Claude wohnt",
      windows: "Sag Windows, wo Claude wohnt",
      linux: "Sag deinem Terminal, wo Claude wohnt",
    },
    pathNote:
      "Das Installationsprogramm macht das nicht für dich, und ohne diese Zeile kann der nächste Schritt melden, dass claude nicht gefunden wurde. Zweimal einfügen schadet nicht.",
    silent: "Keine Meldung: Das ist normal.",
    startTitle: "Starte Claude in seinem eigenen Ordner",
    reopen: "Schließe PowerShell vorher und öffne es wieder.",
    exactLine: "Füge genau diese Zeile ein, nicht nur claude: Sie legt deinen Claude-Ordner an und öffnet Claude darin.",
    login:
      "Ein Browserfenster öffnet sich: Melde dich mit deinem Claude-Konto an (Pro, Max oder Ultra: Der kostenlose Tarif enthält Claude Code nicht). Wirst du gefragt, wie du dich anmelden willst, wähle das Claude-Abo, nicht die Console. Komm zurück und sag Ja, wenn gefragt wird, ob du diesem Ordner vertraust.",
    loginAgain: "Wirst du gebeten, dich anzumelden oder diesem Ordner zu vertrauen, sag Ja.",
    welcome:
      "Den Startbildschirm von Claude Code: oben die Version, dann deinen Ordner, der auf Claude enden muss (~/Claude), und eine Zeile zum Schreiben. Es kann auch ein Hinweis auf MCP-Server oder ein neues Modell erscheinen: Ignoriere ihn vorerst.",
    gitRequired: "Installiere Git (deine Tools brauchen es)",
    gitRecommended: "Empfohlen: Installiere Git",
    gitWithout: "Claude läuft auch ohne, aber besser damit.",
    gitNote:
      "Fragt Windows, ob Änderungen erlaubt sind, klicke auf Ja. Bei einer Ja-Nein-Frage tippe den Buchstaben, der für Ja angeboten wird (J oder Y), und drücke Enter.",
    gitExpect: "Die Zeile, die mit PS beginnt, kommt zurück, wenn es fertig ist.",
    updateTitle: "Aktualisiere Claude Code",
    updateNote: "Claude Code aktualisiert sich selbst, aber nach einer langen Pause holt diese Zeile die neue Version sofort.",
    updateExpect: "Eine englische Zeile, die sagt, dass Claude Code aktuell ist (up to date) oder aktualisiert wurde (updated).",
    backTitle: "Öffne deinen Claude-Ordner",
    backNote: "Sie öffnet Claude in dem Ordner, den Startite für dich angelegt hat, mit deinen Notizen.",
  },
  help: {
    intro: "Ich fange gerade erst an und installiere Claude Code auf {os}, in {shell}, mit der Anleitung von Startite.",
    stuck: "Bei diesem Schritt komme ich nicht weiter: „{title}“.",
    pasted: "Diesen Befehl habe ich eingefügt:",
    expected: "Das sollte ich sehen: {expect}",
    instead: "Stattdessen zeigt mein Bildschirm:",
    here: "[füge hier ein, was dein Bildschirm zeigt]",
    ask: "Erkläre mir in einfachen Worten, was schiefgelaufen ist, und gib mir dann die genaue Zeile, die ich in {shell} einfügen soll. Bitte einen Schritt nach dem anderen.",
  },
  speech: {
    start: "Deine Einrichtung fügt etwa {tokens} Tokens hinzu, bevor du ein Wort sagst.",
    light: "Das ist leicht.",
    fair: "Noch in Ordnung, aber es summiert sich.",
    heavy: "Das ist viel, um es jeden Tag zu tragen.",
    chats: "Lange Unterhaltungen kosten viel mehr als Tools.",
    heaviest: "Am schwersten: {name}. Behalte es nur, wenn du es diese Woche nutzt.",
    decimal: ",",
  },
  memoryPrompt: `Ich wechsle zu einem neuen KI-Assistenten und möchte meinen Kontext mitnehmen.

Schreibe ein Profil von mir, aus allem, woran du dich über mich erinnerst, und allem, was du aus unseren bisherigen Unterhaltungen schließen kannst. Sei konkret und sachlich. Markiere alles, was du nur vermutest, mit (?).

Verwende genau diese Überschriften, in Markdown:

## Über mich
(der Name, den ich benutze, wo ich ungefähr wohne, meine Sprachen, mein Beruf oder Studium)

## Arbeit
(Stelle, Bereich, Fähigkeiten, Werkzeuge, aktuelle Schwierigkeiten)

## Projekte
(laufende Projekte, Ideen, die ich erwähnt habe, Dinge, die ich bauen oder lernen wollte)

## Interessen und Geschmack
(Hobbys, Musik, Reisen, Stil, was ich liebe)

## Wie ich Antworten mag
(Ton, Länge, Format, Sprache, was mich nervt)

## Werkzeuge, die ich nutze
(Apps, Websites, Geräte)

## Was zu vermeiden ist
(Themen, Stile oder Fehler, die mir nicht gefallen haben)

Nimm keine Passwörter, Bankdaten oder Gesundheitsangaben auf.
Schließe mit einer kurzen Liste von 5 Dingen, die ein neuer Assistent zuerst wissen sollte.`,
  genericMissions: DE_MISSIONS,
  summary: {
    and: "und",
    needs: " (nötig: {list})",
    connects: "Verbindet {list} in einem Gang über deinen Browser",
    installs: "Installiert {pack}: {list}",
    setsUp: "Richtet {name} ein",
    manual: "Prüft mit dir, ob der manuelle Modus an ist (Umschalt+Tab): Claude fragt vor jeder Aktion",
    auto: "Erklärt den Auto-Modus in zwei Sätzen: Eine Sicherheitskontrolle prüft die Aktionen",
    update: [
      "Liest zuerst deinen Ordner und deine Notizen: behält alles und fragt, bevor eine Datei geändert wird",
      "Prüft deine Version von Claude Code und welche Tools noch antworten, und hilft dir, die anderen neu zu verbinden",
      "Sucht nach neuen Versionen deiner Startite-Skills und fragt, bevor einer aktualisiert wird",
      "Vergleicht deine Hausregeln mit der heutigen Version und fragt, welche neuen Zeilen dazukommen sollen",
      "Hält fest, wo du stehst, bevor ein Tool drankommt",
    ],
    ifMissing: "Falls du es noch nicht hast: {line}",
    updateEnd: "Gibt dir die Zeile zum Wiederkommen und das Wort CHECKUP fürs nächste Mal",
    folder: "Legt deinen Claude-Ordner, deine Hausregeln (CLAUDE.md) und eine START-HERE-Notiz an",
    questions: "Stellt dir {n} kurze Fragen, um dich kennenzulernen",
    roadmap: "Schreibt deinen Fahrplan. Mission 1: {mission}",
    firstSave: "Macht mit dir den ersten save: Ab hier geht nichts verloren",
    end: "Gibt dir die eine Zeile, die du an einem anderen Tag zum Weitermachen einfügst",
    missions: DE_MISSIONS,
    packs: { "anthropic-skills": "Anthropics kreative Skills" },
  },
  categories: DE_CATEGORIES,
  profiles: DE_PROFILES,
  tools: DE_TOOLS,
};
