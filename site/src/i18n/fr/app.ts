import { BEFORE } from "@/engine/content";
import { translateCards } from "../build";
import type { AppText } from "../en/app";
import { FR_CATEGORIES, FR_MISSIONS, FR_PROFILES, FR_TOOLS } from "./tools";

const CURSOR = "Une fenêtre avec un curseur qui clignote : c'est là que tu colles les commandes.";

export const FR_APP: AppText = {
  lang: "fr",
  dates: {
    months: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
    day: "{d} {m}",
    dayYear: "{d} {m} {y}",
  },
  start: "Créer mon prompt",
  motion: { play: "Lancer les animations", pause: "Arrêter les animations" },
  copy: {
    copy: "Copier",
    copied: "Copié ✓",
    group: "{label} : texte à copier",
    done: "Copié dans le presse-papiers",
    selected: "Texte sélectionné, appuie sur Ctrl+C ou Cmd+C",
  },
  send: {
    subject: "Ma configuration Startite",
    body: "Ouvre ceci sur ton ordinateur :",
    link: "Lien vers cette configuration",
    copy: "Copier le lien",
    mail: "Me l'envoyer par e-mail",
    copied: "Lien copié.",
    blocked: "Ton navigateur a bloqué la copie. Le lien est sélectionné : appuie sur Ctrl+C (Cmd+C sur Mac).",
  },
  before: {
    title: "Avant de commencer",
    list: translateCards(
      BEFORE,
      {
        computer: [
          "Un ordinateur Mac, Windows ou Linux",
          "Pas un téléphone ni une tablette. Tu es sur l'un des deux ? Fais tes choix ici, puis envoie-toi le lien.",
        ],
        plan: ["Un abonnement Claude payant", "Pro ou supérieur : l'offre gratuite ne comprend pas Claude Code.", "Voir les prix"],
        time: [
          "Une demi-heure au calme",
          "L'installation prend quelques minutes. Ensuite, Claude te pose quelques questions et met tout en place sous tes yeux.",
        ],
      },
      "fr",
    ),
    phone: "Tu es sur un téléphone ou une tablette.",
    phoneLead: "Fais tes choix ci-dessous, puis envoie ce lien à ton ordinateur et termine là-bas. Il garde tes choix.",
  },
  steps: {
    one: ["Étape 1", "Parle-nous de toi."],
    two: ["Étape 2", "Choisis ce que Claude doit faire."],
    three: ["Étape 3", "Récupère ton Startite."],
    fromLink: "**Ces choix viennent d'un lien.** Vérifie-les avant de continuer : ton ordinateur, puis les cases de l'étape 2.",
    quizAsk: "Tu ne sais pas ce qu'il te faut ?",
    quizLink: "Réponds à 2 questions",
    quizAfter: "et on coche les cases pour toi.",
    show: "Afficher mon prompt",
    recap: "{n} outils · {os} · marche avec Claude Pro, Max et Ultra",
    noscript:
      "Cette page construit ton prompt dans ton navigateur, elle a donc besoin de JavaScript. Active JavaScript et recharge la page, ou suis les [étapes à la main sur GitHub (en anglais)](hand).",
  },
  about: {
    computer: "Ton ordinateur",
    computerPhone: "Ton ordinateur (pas cet appareil)",
    situation: "Claude Code sur cet ordinateur",
    fresh: "Pas encore installé",
    installed: "Déjà installé",
    update: "Déjà configuré avec Startite",
    language: "Claude te parle en",
    caution: "Quel niveau de prudence pour Claude ?",
    careful: "Demander avant chaque action",
    relaxed: "Auto, avec un contrôleur de sécurité",
    name: "Comment Claude doit-il t'appeler ?",
    nameNote: "(facultatif, reste ici)",
    more: "Plus d'options : ton abonnement Claude, ton expérience",
    plan: "Ton abonnement Claude",
    level: "Tu as déjà utilisé un terminal ?",
    levelNew: "Jamais",
    levelSome: "Quelques fois",
  },
  picker: {
    profiles: "Pars d'un ou plusieurs profils",
    upTo: "Choisis-en jusqu'à {n} : leurs outils s'additionnent. Clique à nouveau pour en éteindre un.",
    full: "Voilà {n} profils, le maximum. Éteins-en un pour en choisir un autre.",
    weight: "Ta configuration ajoute environ {tokens} tokens à chaque session.",
    weightAsk: "Qu'est-ce que ça veut dire ?",
    suggest: "Va bien avec ton choix : {name}, un outil de la communauté par {by}. C'est toi qui choisis.",
    suggestMaker: "Va bien avec ton choix : {name}, par {by}. C'est toi qui choisis.",
    add: "Ajouter {name}",
    whyFew: {
      title: "Pourquoi commencer petit ?",
      body: "Le premier jour, tu ne peux pas savoir ce qu'il te faudra. On te propose donc quelques outils vérifiés, et tu apprends à bien t'en servir. Après quelques projets, ton propre travail montre ce qui manque : tape /lvlup, et Claude propose une chose à ajouter, ou rien.",
    },
    community: "Faits par des auteurs indépendants, pas par Anthropic. On lit chacun d'eux et on date le contrôle. Jamais cochés à ta place.",
    always: "toujours inclus",
    by: "Par {maker}",
    byCommunity: "Communauté · {maker}",
    onGithub: "{maker} sur GitHub",
    skill: "Skill",
    verified: "vérifié le {date}",
    notVerified: "pas encore vérifié",
    otherTitle: "Tu cherches une autre application ?",
    other: "[L'annuaire de Claude](directory) liste plus de mille connecteurs. Avant d'en ajouter un, vérifie trois choses sur sa page :",
    checks: [
      "Qui le fait : la page doit nommer l'entreprise de l'application, une que tu connais déjà.",
      "Ce qu'il demande : une connexion à un compte que tu as déjà, avec une offre gratuite qui suffit.",
      "Ce qu'il peut faire : lis sa liste d'outils, et laisse tomber s'il peut faire plus que ton besoin.",
    ],
    otherEnd:
      "Anthropic les liste mais dit ne pas pouvoir vérifier que chacun marche comme prévu : n'ajoute que des connecteurs d'éditeurs en qui tu as confiance.",
    missing:
      "Pas encore sur {os} : {list}. Là, il leur faut un mot de passe administrateur, ou un outil qui en demande un, et Claude ne peut pas le taper à ta place.",
  },
  quiz: {
    count: "Question {n} sur {total}",
    cancel: "Annuler",
    back: "Retour",
    done: "Voir ma configuration",
    next: "Suivant",
    goals: {
      title: "Que veux-tu que Claude fasse pour toi ? (plusieurs choix possibles)",
      options: {
        write: "Écrire des documents, des posts, des PDF",
        organize: "Organiser mes e-mails, mon agenda et mes listes",
        website: "Faire un site ou une petite application",
        data: "Comprendre mes chiffres et mes tableaux",
        automate: "Automatiser les tâches ennuyeuses et répétitives",
        create: "Créer des visuels et des posts",
        market: "Promouvoir ou vendre quelque chose",
        learn: "Étudier ou apprendre quelque chose",
      },
    },
    tools: {
      title: "Où sont tes e-mails, ton agenda et tes notes ? (choisis ce que tu utilises, ou rien)",
      options: {
        gmail: "Gmail",
        "google-calendar": "Google Agenda",
        "google-drive": "Google Drive",
        "microsoft-365": "Outlook ou OneDrive (Microsoft)",
        notion: "Notion",
      },
    },
  },
  result: {
    sendTitle: "D'abord, envoie ceci à ton ordinateur",
    sendLead: "Les étapes ci-dessous se font sur ton ordinateur. Ce lien y rouvre la page, avec tes choix.",
    installTitle: {
      fresh: "Installe Claude Code",
      installed: "Mets à jour Claude Code, puis crée ton dossier Claude",
      update: "Mets à jour Claude Code, puis ouvre ton dossier Claude",
    },
    optional: "facultatif",
    expect: "Tu dois voir",
    different:
      "Tu vois autre chose ? Lis le [guide du terminal pour débuter](terminal) d'Anthropic et son [aide à l'installation](troubleshoot), ou écris à [{mail}](mail).",
    pasteTitle: "Colle ceci dans Claude",
    paste:
      "Claude est ouvert dans ton dossier Claude (étape A) : en haut de Claude, tu vois un dossier qui finit par Claude. Colle ceci en premier, avant tout le reste, appuie sur Entrée, et laisse-toi guider.",
    promptNote: "Ce texte est en anglais, c'est normal : il s'adresse à Claude. Lui te parlera dans la langue choisie à l'étape 1.",
    bookTitle: "Pendant que Claude travaille, ouvre ton livre",
    book:
      "The Startite Handbook commence là où cette page s'arrête : ce que Claude vient de construire, comment demander ce que tu veux, ta première semaine jour par jour, et quoi faire quand ça coince. Il est gratuit, et en anglais pour l'instant.",
    bookOpen: "Ouvrir le guide (PDF, en anglais)",
    memoryTitle: "Facultatif : quand Claude demande ton profil",
    memory:
      "Pendant que Claude crée ton dossier, colle ceci dans ChatGPT (ou Gemini). Lis la réponse, supprime ce qui est privé, et garde-la dans une note. Ne la colle pas encore dans Claude : au bout de quelques minutes, Claude demande ton profil. C'est là que tu la colles.",
    memoryLabel: "ChatGPT ou Gemini",
    doTitle: "Ce que Claude va faire",
    explains: "Il explique chaque étape en une ligne avant de la faire.",
    keeps: "Rien n'est remplacé dans ton dossier sans ton oui.",
    halfHour: "Compte environ une demi-heure, questions comprises.",
    backTitle: "Revenir un autre jour",
    back: "Ouvre {shell}, colle cette ligne et appuie sur Entrée. Puis tape RESUME HOME-BASE. C'est aussi écrit dans START-HERE.txt, dans ton dossier Claude.",
  },
  stuck: {
    link: "Ça bloque ? Demande à Claude",
    hint: "(ouvre claude.ai avec ta question déjà écrite, compte gratuit)",
    opened: "Ouvert dans un nouvel onglet, question copiée aussi : si la zone est vide, colle-la ({keys}), puis ajoute ce que ton écran affiche.",
  },
  buddy: {
    label: "Ce que pèse ta configuration",
    setup: "Ta configuration",
    itself: "Claude Code seul",
    long: "Une longue conversation, jamais vidée",
    compareNote: "Claude relit toute la conversation à chaque message. Tape save, puis /clear, et tu reviens aux deux premières lignes.",
    about: "environ {tokens} tokens",
    adds: "Ta configuration ajoute environ {tokens} tokens.",
    small: "Réduire",
    details: "Afficher le détail",
    close: "Fermer",
    back: "Retour à mes outils",
    compare: "Comparer à une longue conversation",
    note: "En tokens, les petits bouts de mots que lit Claude. Mesuré le {date}, au début d'une session ; ouvrir un outil en ajoute.",
  },
  tips: {
    give: "Donne-moi une astuce",
    another: "Une autre astuce",
    list: [
      "Un outil ne sert pas ? Tape /mcp et éteins-le. Il reste installé.",
      "Nouveau sujet ? Tape save, puis /clear. Conversation neuve, conversation légère.",
      "Les longues conversations coûtent plus : Claude relit tout à chaque fois.",
      "Tape /context pour voir ce qui remplit la tête de Claude.",
      "Tape /usage pour voir ce qui mange ton abonnement.",
      "Longue pause ? Save, puis /clear. Réveiller une vieille conversation coûte plus.",
      "Vise précis. « Mets le titre en bleu » marche mieux que « améliore mon site ».",
      "Gros projet ? Appuie sur Maj+Tab jusqu'à voir plan mode. Claude planifie d'abord.",
      "Mauvaise direction ? Appuie sur Échap. N'attends pas la fin.",
      "Tâche simple ? Tape /model et choisis Sonnet. Il coûte moins qu'Opus.",
      "Question facile ? Baisse l'effort avec /effort.",
      "Garde CLAUDE.md sous 200 lignes. Claude le charge à chaque session.",
      "Les skills dorment. Seuls leur nom et leur description sont chargés.",
      "Trop de skills ? Tape /skills et éteins-en quelques-uns.",
      "/compact relit toute la conversation une fois de plus. /clear ne coûte rien.",
    ],
  },
  crystal: {
    label: "Le cristal de Startite, dessiné en caractères. Il tourne, et son visage suit le pointeur.",
    hello: "Quand tu veux.",
    dizzy: "Ouh là. Trop vite.",
    late: "Il est tard. Tape save, et va dormir.",
    asleep: "zzz…",
    awake: "Je ne dormais pas !",
  },
  /** Said in the corner of the page: see components/Eggs.tsx. */
  eggs: {
    save: "C'est noté. Enfin, dans Claude, ça le sera pour de vrai.",
    resume: "On en était là. Dans Claude, je me souviendrai aussi du reste.",
    cleared: "Table rase. Tes choix sont à l'abri. Tape RESUME pour ramener la page.",
    bringBack: "Tout remettre",
    resumed: "Et nous revoilà. C'est exactement ce que fait RESUME.",
    switched: "Bonjour ! Même cristal, autres mots.",
    heavy: "Et c'est moi qui porte tout ça ?",
    realWorld: "Bienvenue dans le monde réel.",
    console: "Tu as ouvert la console ? Alors le terminal ne te fera pas peur.",
  },
  secret: {
    label: "Jeu secret",
    title: "Tu as trouvé le secret.",
    text: "Tu connais tes classiques. Tu attrapes quelques pétales ?",
    close: "Retour à la page",
  },
  demo: {
    label: "Exemple : Claude se configure tout seul",
    hello: "Salut Claude. J'ai préparé ça avec Startite…",
    settingUp: "Installation",
    status: "État",
    ok: "OK",
    busy: "En cours",
    wait: "En attente",
    caption: "Exemple : le profil {name}, installé par Claude",
  },
  game: {
    label: "Page introuvable",
    title: "Cette page n'est pas ici.",
    text: "Le vent l'a emportée. Tu attrapes quelques pétales en attendant ?",
    play: "Attraper des pétales",
    again: "Rejouer",
    home: "Retour à la configuration",
    hint: "Souris, doigt ou flèches du clavier. Une page vaut cinq pétales.",
    started: "La partie commence. Appuie sur Échap pour arrêter.",
    verdict: {
      none: "Le vent a été plus rapide. On réessaie ?",
      one: "1 point. Pas mal pour une page perdue.",
      few: "{n} points. Pas mal pour une page perdue.",
      some: "{n} points. La branche est impressionnée.",
      many: "{n} points. Ta configuration va te sembler facile.",
      answer: "42 points. La réponse à tout, pétales compris.",
    },
  },
  install: {
    open: {
      mac: { title: "Ouvre le Terminal", note: "Appuie sur Cmd + Espace, tape Terminal, appuie sur Entrée.", expect: CURSOR },
      windows: {
        title: "Ouvre PowerShell",
        note: "Appuie sur la touche Windows, tape PowerShell, appuie sur Entrée.",
        expect: "Une fenêtre dont la ligne commence par PS C:\\Users\\ et ton nom.",
      },
      linux: { title: "Ouvre un terminal", note: "Appuie sur Ctrl + Alt + T. Si rien ne s'ouvre, cherche Terminal dans tes applications.", expect: CURSOR },
    },
    paste: {
      mac: "Colle-la avec Cmd + V et appuie sur Entrée.",
      windows: "Colle-la avec Ctrl + V (ou un clic droit) et appuie sur Entrée.",
      linux: "Colle-la avec Ctrl + Maj + V et appuie sur Entrée.",
    },
    installTitle: "Installe Claude Code",
    installed: "Les mots « Claude Code successfully installed! »",
    wait: "Rien ne bouge pendant le téléchargement : laisse la fenêtre ouverte et attends.",
    whereTitle: {
      mac: "Dis à ton Terminal où se trouve Claude",
      windows: "Dis à Windows où se trouve Claude",
      linux: "Dis à ton terminal où se trouve Claude",
    },
    pathNote:
      "L'installateur ne le fait pas pour toi, et sans cette ligne l'étape suivante peut répondre que claude est introuvable. La coller deux fois ne fait aucun mal.",
    silent: "Aucun message : c'est normal.",
    startTitle: "Lance Claude dans son propre dossier",
    reopen: "Ferme d'abord PowerShell, puis ouvre-le à nouveau.",
    exactLine: "Colle cette ligne exacte, pas seulement claude : elle crée ton dossier Claude et ouvre Claude dedans.",
    login:
      "Une fenêtre de navigateur s'ouvre : connecte-toi avec ton compte Claude (Pro, Max ou Ultra : l'offre gratuite ne comprend pas Claude Code). Si on te demande comment te connecter, choisis l'abonnement Claude, pas la Console. Reviens, et dis oui quand on te demande si tu fais confiance à ce dossier.",
    loginAgain: "Si on te demande de te connecter ou de faire confiance à ce dossier, dis oui.",
    welcome:
      "L'écran d'accueil de Claude Code : sa version en haut, puis ton dossier, qui doit finir par Claude (~/Claude), et une ligne où écrire. Un message sur les serveurs MCP ou un nouveau modèle peut aussi apparaître : ignore-le pour l'instant.",
    gitRequired: "Installe Git (tes outils en ont besoin)",
    gitRecommended: "Conseillé : installe Git",
    gitWithout: "Claude marche sans, mais mieux avec.",
    gitNote:
      "Si Windows demande d'autoriser des modifications, clique sur Oui. Si une question attend oui ou non, tape la lettre proposée pour oui (O ou Y) et appuie sur Entrée.",
    gitExpect: "La ligne qui commence par PS revient quand c'est fini.",
    updateTitle: "Mets à jour Claude Code",
    updateNote: "Claude Code se met à jour tout seul, mais après une longue pause cette ligne prend la nouvelle version tout de suite.",
    updateExpect: "Une ligne en anglais qui dit que Claude Code est à jour (up to date), ou qu'il vient d'être mis à jour (updated).",
    backTitle: "Ouvre ton dossier Claude",
    backNote: "Elle ouvre Claude dans le dossier que Startite a créé pour toi, avec tes notes.",
  },
  help: {
    intro: "Je débute et j'installe Claude Code sur {os}, dans {shell}, avec le guide Startite.",
    stuck: "Je bloque à cette étape : « {title} ».",
    pasted: "J'ai collé cette commande :",
    expected: "Ce que je devais voir : {expect}",
    instead: "À la place, mon écran affiche :",
    here: "[colle ici ce que montre ton écran]",
    ask: "Explique avec des mots simples ce qui n'a pas marché, puis donne-moi la ligne exacte à coller dans {shell}. Une étape à la fois, s'il te plaît.",
  },
  speech: {
    start: "Ta configuration ajoute environ {tokens} tokens avant ton premier mot.",
    light: "C'est léger.",
    fair: "Ça va encore, mais ça s'additionne.",
    heavy: "C'est beaucoup à porter chaque jour.",
    chats: "Les longues conversations coûtent bien plus que les outils.",
    heaviest: "Le plus lourd : {name}. Garde-le seulement s'il te sert cette semaine.",
    decimal: ",",
  },
  memoryPrompt: `Je passe à un nouvel assistant IA et je veux emporter mon contexte avec moi.

Écris mon profil à partir de tout ce dont tu te souviens sur moi et de tout ce que tu peux déduire de nos conversations passées. Donne des faits précis. Marque avec (?) tout ce que tu supposes.

Utilise exactement ces titres, en Markdown :

## À propos de moi
(le nom que j'utilise, où je vis à peu près, mes langues, mon métier ou mes études)

## Travail
(poste, domaine, compétences, outils, difficultés du moment)

## Projets
(projets en cours, idées dont j'ai parlé, choses que je voulais créer ou apprendre)

## Centres d'intérêt et goûts
(loisirs, musique, voyages, style, ce que j'aime)

## Comment j'aime les réponses
(ton, longueur, format, langue, ce qui m'agace)

## Outils que j'utilise
(applications, sites, appareils)

## À éviter
(sujets, styles ou erreurs qui ne m'ont pas plu)

N'inclus ni mots de passe, ni données bancaires, ni informations de santé.
Termine par une courte liste de 5 choses qu'un nouvel assistant devrait savoir en premier.`,
  genericMissions: FR_MISSIONS,
  summary: {
    and: "et",
    needs: " (il faut : {list})",
    connects: "Connecte {list} en un seul passage dans ton navigateur",
    installs: "Installe {pack} : {list}",
    setsUp: "Installe {name}",
    manual: "Vérifie avec toi que le mode manuel est actif (Maj+Tab) : Claude demande avant chaque action",
    auto: "Explique le mode auto en deux phrases : un contrôleur de sécurité vérifie ses actions",
    update: [
      "Lit d'abord ton dossier et tes notes : il garde tout, et demande avant de changer un fichier",
      "Vérifie ta version de Claude Code et quels outils répondent encore, et t'aide à reconnecter les autres",
      "Cherche de nouvelles versions de tes skills Startite, et demande avant d'en mettre un à jour",
      "Compare tes règles de la maison avec la version du jour et demande quelles lignes ajouter",
      "Note où tu en es avant de toucher à un outil",
    ],
    ifMissing: "Si tu ne l'as pas encore : {line}",
    updateEnd: "Te donne la ligne pour revenir, et le mot CHECKUP pour la prochaine fois",
    folder: "Crée ton dossier Claude, tes règles de la maison (CLAUDE.md) et une note START-HERE",
    questions: "Te pose {n} questions courtes pour faire connaissance",
    roadmap: "Écrit ta feuille de route. Mission 1 : {mission}",
    firstSave: "Fait ton premier save avec toi : à partir de là, rien ne se perd",
    end: "Te donne la ligne à coller quand tu reviens un autre jour",
    missions: FR_MISSIONS,
    packs: { "anthropic-skills": "les skills créatifs d'Anthropic" },
  },
  categories: FR_CATEGORIES,
  profiles: FR_PROFILES,
  tools: FR_TOOLS,
};
