import type { ArchetypeId, CategoryId } from "@/engine/types";
import type { ProfileWords, ToolWords } from "../en/app";

export const FR_CATEGORIES: Readonly<Record<CategoryId, string>> = {
  essentials: "Les essentiels",
  write: "Écrire et documents",
  organize: "Organiser ma vie",
  website: "Créer un site",
  research: "Rechercher",
  learn: "Apprendre",
  data: "Données et graphiques",
  create: "Créer",
  automate: "Automatiser",
  community: "Choix de la communauté",
};

const SYSTEM = "Mon système d'organisation (une petite application faite pour moi)";
export const FR_MISSIONS: readonly string[] = ["Mon premier PDF", SYSTEM, "Mon premier site web"];

/** Names of activities, not of people: they fit everyone. */
export const FR_PROFILES: Readonly<Record<ArchetypeId, ProfileWords>> = {
  writer: {
    name: "Écriture",
    tagline: "Tu transformes tes idées en documents, en posts et en histoires.",
    missions: [
      "Mon premier PDF : un beau document fait à partir de mes notes",
      "Un assistant d'écriture qui garde mon style et range mes brouillons",
      "Mon premier site pour montrer mes textes",
    ],
  },
  organizer: {
    name: "Organisation",
    tagline: "Tu veux reprendre la main sur tes e-mails, ton agenda et tes listes.",
    missions: ["Le plan de ma semaine, fait à partir de mes e-mails et de mon agenda", SYSTEM, "Mon premier PDF : un résumé clair de ma semaine"],
  },
  builder: {
    name: "Sites et applis",
    tagline: "Tu veux créer des sites et de petites applications.",
    missions: [
      "Mon premier site, en ligne avec un vrai lien",
      "Une petite application qui règle un de mes soucis du quotidien",
      "Mon premier PDF : mon projet présenté en une page",
    ],
  },
  analyst: {
    name: "Analyse",
    tagline: "Tu veux des réponses à partir de tes chiffres et de tes fichiers.",
    missions: [
      "Ma première page de graphiques, faite à partir d'un de mes tableaux",
      "Un tableau de bord qui se met à jour avec mes fichiers",
      "Mon premier rapport en PDF",
    ],
  },
  automator: {
    name: "Automatisation",
    tagline: "Tu veux qu'on fasse à ta place ce qui est ennuyeux et répétitif.",
    missions: [
      "Ma première automatisation : un résumé de mes e-mails, quand je le demande",
      "Une tâche que Claude fait dans mon navigateur, avec ma permission",
      SYSTEM,
    ],
  },
  marketer: {
    name: "Marketing",
    tagline: "Tu as quelque chose à faire connaître ou à vendre, et tu veux qu'on le remarque.",
    missions: [
      "Mon plan marketing en une page : à qui je parle, et ce que je leur dis",
      "Une page qui présente mon offre, avec des mots qui donnent envie d'agir",
      "Un mois de posts, écrits et prêts à publier",
    ],
  },
  creator: {
    name: "Création visuelle",
    tagline: "Tu veux des affiches, des visuels et des pages qui te ressemblent.",
    missions: ["Ma première affiche, dessinée à partir d'une phrase", "Un site d'une page qui me ressemble", "Une série de visuels assortis pour mes posts"],
  },
  student: {
    name: "Études",
    tagline: "Tu apprends quelque chose, et tu veux comprendre plus vite.",
    missions: [
      "Une fiche de révision faite à partir de mes cours",
      "Un quiz qui me teste sur un chapitre (une petite application faite pour moi)",
      "Mon premier PDF : un exposé propre, avec ses sources",
    ],
  },
  neo: {
    name: "Neo",
    tagline: "Tu veux comprendre la machine, pas seulement t'en servir. Jusqu'au fond du terrier.",
    missions: [
      "Comprendre 5 commandes du terminal, une par une, en les essayant",
      "Mon premier skill, fabriqué avec Claude (le jour où je connais le kung-fu)",
      "Voir ce que Claude a le droit de toucher sur mon ordinateur, et changer un réglage moi-même",
    ],
  },
};

export const FR_TOOLS: Readonly<Record<string, ToolWords>> = {
  "home-base": { name: "Base et save", blurb: "Tes dossiers, tes règles de la maison, et le système save / RESUME pour que Claude se souvienne de toi" },
  "memory-import": {
    name: "Reprendre ta mémoire ChatGPT",
    blurb: "Transfère ce que ChatGPT ou Gemini sait de toi, pour ne pas repartir de zéro",
    summary: "Demande ta mémoire ChatGPT (ou tu passes)",
  },
  "status-bar": {
    name: "Barre d'état",
    blurb: "Une ligne en bas qui montre la place et la réserve qu'il te reste",
    summary: "Installe ta barre d'état tout seul : tu dis juste oui quand une fenêtre le demande",
  },
  "done-sound": {
    name: "Un son quand Claude a fini",
    blurb: "Un son doux quand Claude a terminé, ou quand une question t'attend",
    summary: "Joue un petit son quand c'est fini ou quand il lui faut ton oui",
  },
  lvlup: {
    name: "Progresser (/lvlup)",
    blurb: "Pour plus tard : un petit bilan de ta façon d'utiliser Claude, et une chose à ajouter au maximum",
    summary: "Ajoute /lvlup pour plus tard : Claude regarde comment tu travailles et propose une chose à ajouter",
  },
  documents: { name: "PDF, Word, Excel et PowerPoint", blurb: "Les skills officiels d'Anthropic pour créer et modifier de vrais fichiers de bureau" },
  markitdown: {
    name: "Tout fichier en texte (MarkItDown)",
    blurb: "Transforme PDF, Word, Excel et PowerPoint en texte propre que Claude lit bien",
    summary: "Transforme tes PDF et fichiers de bureau en texte propre avant de les lire",
  },
  gmail: { blurb: "Lire, trier et préparer tes e-mails (Claude demande avant tout envoi)" },
  "google-calendar": { name: "Google Agenda", blurb: "Voir ta semaine, trouver du temps libre, planifier des événements" },
  "google-drive": { blurb: "Retrouver et lire tes documents et tes tableaux" },
  "microsoft-365": { name: "Outlook et OneDrive", blurb: "Lire tes e-mails et ton agenda Outlook, et retrouver tes fichiers OneDrive" },
  notion: { blurb: "Lire et mettre à jour tes pages et listes Notion, avec une aide toute prête : réunions, bilan de la semaine, plan du semestre" },
  github: { blurb: "Garder tes projets en sécurité en ligne et publier des sites", account: "GitHub (gratuit)" },
  vercel: { blurb: "Mettre ton site en ligne avec un vrai lien, gratuit pour un projet personnel", account: "Vercel (offre Hobby gratuite, usage personnel)" },
  "web-research": { name: "Recherche web", blurb: "Claude cherche sur le web et lit des pages pour toi, avec les liens" },
  "data-pages": { name: "Graphiques et tableaux de bord", blurb: "Transforme un tableau en graphiques à ouvrir dans ton navigateur, rien à installer" },
  canva: { blurb: "Créer et modifier des designs Canva depuis Claude" },
  zapier: {
    blurb: "Relier des milliers d'applications et laisser Claude lancer des automatisations simples",
    account: "Zapier (offre gratuite : chaque action prend 2 tâches du quota du mois)",
  },
  "claude-in-chrome": { name: "Claude dans Chrome", blurb: "Laisser Claude cliquer et remplir des formulaires dans ton navigateur, avec ta permission" },
  todoist: { blurb: "Ajouter, retrouver et cocher tes tâches, et organiser ta journée autour", account: "Todoist (offre gratuite Beginner)" },
  hubspot: { blurb: "Ton fichier clients : retrouver et mettre à jour contacts, ventes et campagnes", account: "HubSpot (CRM gratuit)" },
  wordpress: { blurb: "Créer et gérer un site WordPress.com en parlant à Claude, sites gratuits compris", account: "WordPress.com (site gratuit)" },
  "claude-academy": { blurb: "Les leçons gratuites d'Anthropic sur Claude, trouvées et lues dans ta conversation" },
  quizlet: { blurb: "Transforme tes notes en cartes mémoire et révise dans la conversation", account: "Quizlet (compte gratuit)" },
  wolfram: { blurb: "Maths exactes, conversions et chiffres du monde réel, calculés au lieu d'être devinés" },
  firecrawl: { blurb: "Chercher sur le web et lire une page en texte propre, gratuit dans une limite par jour, sans compte" },
  unsplash: { blurb: "Trouver des photos gratuites pour ton site, tes posts et tes présentations", account: "Unsplash (compte gratuit)" },
  "marketing-anthropic": {
    name: "Boîte à outils marketing",
    blurb: "8 skills d'Anthropic : plan de campagne, contenu, série d'e-mails, audit SEO, revue de marque",
  },
  node: { blurb: "Le moteur de la plupart des outils web : avec lui, Claude peut créer et lancer de vraies applications sur ton ordinateur" },
  playwright: { blurb: "Claude ouvre son propre navigateur pour tester tes pages : il clique, écrit et prend des captures" },
  "long-docs": {
    name: "Longs documents, pas à pas",
    blurb: "Claude t'accompagne sur un long document : le plan, chaque partie, puis un test avec un œil neuf",
  },
  "web-design": { name: "Des sites plus beaux", blurb: "Des pages avec de vrais choix de design (lettres, couleurs, mise en page), pas l'allure d'un modèle tout fait" },
  posters: { name: "Affiches et visuels", blurb: "Une affiche, une couverture ou un visuel à partir d'une phrase, en image ou en PDF" },
  "skill-maker": { name: "Créer tes propres skills", blurb: "Apprends une de tes tâches à Claude une seule fois, avec tes mots, et réutilise-la quand tu veux" },
  "grill-me": {
    name: "Les questions d'abord (grill-me)",
    blurb: "Avant de construire, Claude pose jusqu'à 10 questions courtes, chacune avec la réponse qu'il conseille",
    summary: "Ajoute /grill-me : Claude pose ses questions avant de construire",
  },
  "show-me": {
    name: "Montre-moi (schémas)",
    blurb: "Claude explique avec un petit schéma, ou une page simple dans ton navigateur, au lieu d'un long texte",
    summary: "Ajoute /show-me : un petit schéma au lieu d'un long texte",
  },
  teach: {
    name: "Tout apprendre (teach)",
    blurb: "Claude t'enseigne un sujet en leçons courtes, te fait pratiquer, et se souvient où vous en étiez",
    summary: "Ajoute /teach : un sujet en leçons courtes, une à la fois",
  },
  marketing: { name: "Skills marketing", blurb: "53 skills pour les pages de vente, les e-mails, le SEO, les prix et les lancements, écrits par un pro du marketing" },
  humanizer: { name: "Garder ta voix (Humanizer)", blurb: "Réécrit un texte qui sonne IA pour qu'il te ressemble, sans changer ce qu'il dit. Fait pour l'anglais" },
  scrapling: { name: "Collecte web (Scrapling)", blurb: "Relever la même information sur beaucoup de pages web, dans un seul tableau propre" },
  "react-grab": {
    name: "Montre du doigt (React Grab)",
    blurb: "Sur ton propre site, pointe n'importe quelle partie et colle-la à Claude pour la changer",
    summary: "Note React Grab pour ton premier site : tu montres ce qu'il faut changer",
  },
};
