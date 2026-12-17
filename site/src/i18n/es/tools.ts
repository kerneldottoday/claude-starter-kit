import type { ArchetypeId, CategoryId } from "@/engine/types";
import type { ProfileWords, ToolWords } from "../en/app";

export const ES_CATEGORIES: Readonly<Record<CategoryId, string>> = {
  essentials: "Lo esencial",
  write: "Escribir y documentos",
  organize: "Organizar mi vida",
  website: "Crear un sitio web",
  research: "Investigar",
  learn: "Aprender",
  data: "Datos y gráficos",
  create: "Crear",
  automate: "Automatizar",
  community: "Selección de la comunidad",
};

const SYSTEM = "Mi sistema de organización (una pequeña aplicación hecha para mí)";
export const ES_MISSIONS: readonly string[] = ["Mi primer PDF", SYSTEM, "Mi primer sitio web"];

/** Names of activities, not of people: they fit everyone. */
export const ES_PROFILES: Readonly<Record<ArchetypeId, ProfileWords>> = {
  writer: {
    name: "Escritura",
    tagline: "Conviertes ideas en documentos, publicaciones e historias.",
    missions: [
      "Mi primer PDF: un documento bonito hecho con mis notas",
      "Un ayudante de escritura que respeta mi estilo y ordena mis borradores",
      "Mi primer sitio web para mostrar mis textos",
    ],
  },
  organizer: {
    name: "Organización",
    tagline: "Quieres tener bajo control tus correos, tu calendario y tus listas.",
    missions: ["El plan de mi semana, hecho con mis correos y mi calendario", SYSTEM, "Mi primer PDF: un resumen claro de mi semana"],
  },
  builder: {
    name: "Webs y apps",
    tagline: "Quieres crear sitios web y pequeñas aplicaciones.",
    missions: [
      "Mi primer sitio web, en línea con un enlace de verdad",
      "Una pequeña aplicación que resuelve uno de mis problemas diarios",
      "Mi primer PDF: mi proyecto presentado en una página",
    ],
  },
  analyst: {
    name: "Análisis",
    tagline: "Quieres respuestas a partir de tus números y tus archivos.",
    missions: [
      "Mi primera página de gráficos, hecha con una de mis hojas de cálculo",
      "Un panel que se actualiza con mis archivos",
      "Mi primer informe en PDF",
    ],
  },
  automator: {
    name: "Automatización",
    tagline: "Quieres que alguien haga por ti lo aburrido y repetitivo.",
    missions: [
      "Mi primera automatización: un resumen de mis correos, cuando lo pida",
      "Una tarea que Claude hace en mi navegador, con mi permiso",
      SYSTEM,
    ],
  },
  marketer: {
    name: "Marketing",
    tagline: "Tienes algo que promocionar o vender, y quieres que la gente lo vea.",
    missions: [
      "Mi plan de marketing en una página: a quién le hablo y qué le digo",
      "Una página que presenta mi oferta, con palabras que invitan a actuar",
      "Un mes de publicaciones, escritas y listas para salir",
    ],
  },
  creator: {
    name: "Creación visual",
    tagline: "Quieres carteles, imágenes y páginas que se parezcan a ti.",
    missions: ["Mi primer cartel, diseñado a partir de una frase", "Un sitio de una página que se parece a mí", "Una serie de imágenes a juego para mis publicaciones"],
  },
  student: {
    name: "Estudios",
    tagline: "Estás aprendiendo algo y quieres entenderlo más rápido.",
    missions: [
      "Una ficha de estudio hecha con mis apuntes",
      "Un test que me pregunta sobre un tema (una pequeña aplicación hecha para mí)",
      "Mi primer PDF: un trabajo bien presentado, con sus fuentes",
    ],
  },
  neo: {
    name: "Neo",
    tagline: "Quieres entender la máquina, no solo usarla. Hasta el fondo de la madriguera.",
    missions: [
      "Entender 5 comandos del terminal, uno a uno, probándolos",
      "Mi primer skill, hecho con Claude (el día que sé kung-fu)",
      "Ver qué puede tocar Claude en mi ordenador, y cambiar un ajuste por mi cuenta",
    ],
  },
};

export const ES_TOOLS: Readonly<Record<string, ToolWords>> = {
  "home-base": { name: "Base y save", blurb: "Tus carpetas, las reglas de la casa y el sistema save / RESUME para que Claude se acuerde de ti" },
  "memory-import": {
    name: "Traer tu memoria de ChatGPT",
    blurb: "Pasa lo que ChatGPT o Gemini sabe de ti, para no empezar de cero",
    summary: "Pide tu memoria de ChatGPT (o te la saltas)",
  },
  "status-bar": {
    name: "Barra de estado",
    blurb: "Una línea abajo que muestra cuánto espacio y cuánta reserva te quedan",
    summary: "Configura tu barra de estado por su cuenta: tú solo dices que sí cuando aparece un aviso",
  },
  "done-sound": {
    name: "Un sonido cuando Claude termina",
    blurb: "Un sonido suave cuando Claude ha terminado, o cuando un aviso te espera",
    summary: "Hace sonar un pequeño aviso cuando termina o necesita tu sí",
  },
  lvlup: {
    name: "Subir de nivel (/lvlup)",
    blurb: "Para más adelante: un breve repaso de cómo usas Claude, y como mucho una cosa que añadir",
    summary: "Añade /lvlup para más adelante: Claude mira cómo trabajas y propone una cosa que añadir",
  },
  documents: { name: "PDF, Word, Excel y PowerPoint", blurb: "Los skills oficiales de Anthropic para crear y editar archivos de oficina de verdad" },
  markitdown: {
    name: "Cualquier archivo a texto (MarkItDown)",
    blurb: "Convierte PDF, Word, Excel y PowerPoint en texto limpio que Claude lee bien",
    summary: "Convierte tus PDF y archivos de oficina en texto limpio antes de leerlos",
  },
  gmail: { blurb: "Leer, ordenar y redactar correos (Claude pregunta antes de enviar nada)" },
  "google-calendar": { blurb: "Ver tu semana, encontrar huecos libres y planear eventos" },
  "google-drive": { blurb: "Encontrar y leer tus documentos y hojas de cálculo" },
  "microsoft-365": { name: "Outlook y OneDrive", blurb: "Leer tu correo y tu calendario de Outlook, y encontrar tus archivos de OneDrive" },
  notion: { blurb: "Leer y actualizar tus páginas y listas de Notion, con ayuda ya preparada: reuniones, resumen semanal, plan del semestre" },
  github: { blurb: "Guardar tus proyectos a salvo en línea y publicar sitios web", account: "GitHub (gratis)" },
  vercel: { blurb: "Poner tu sitio en línea con un enlace de verdad, gratis para proyectos personales", account: "Vercel (plan Hobby gratuito, uso personal)" },
  "web-research": { name: "Búsqueda en la web", blurb: "Claude busca en la web y lee páginas por ti, con los enlaces" },
  "data-pages": { name: "Gráficos y paneles", blurb: "Convierte una hoja de cálculo en gráficos que abres en tu navegador, sin instalar nada" },
  canva: { blurb: "Crear y editar diseños de Canva desde Claude" },
  zapier: {
    blurb: "Conectar miles de aplicaciones y dejar que Claude lance automatizaciones sencillas",
    account: "Zapier (plan gratuito: cada acción gasta 2 tareas del cupo mensual)",
  },
  "claude-in-chrome": { name: "Claude en Chrome", blurb: "Dejar que Claude haga clic y rellene formularios en tu navegador, con tu permiso" },
  todoist: { blurb: "Añadir, encontrar y completar tus tareas, y planear el día en torno a ellas", account: "Todoist (plan gratuito Beginner)" },
  hubspot: { blurb: "Tu lista de clientes: encontrar y actualizar contactos, ventas y campañas", account: "HubSpot (CRM gratuito)" },
  wordpress: { blurb: "Crear y llevar un sitio de WordPress.com hablando con Claude, también los gratuitos", account: "WordPress.com (sitio gratuito)" },
  "claude-academy": { blurb: "Las lecciones gratuitas de Anthropic sobre Claude, para encontrarlas y leerlas en tu conversación" },
  quizlet: { blurb: "Convierte tus apuntes en tarjetas y estúdialas en la misma conversación", account: "Quizlet (cuenta gratuita)" },
  wolfram: { blurb: "Matemáticas exactas, conversiones y cifras del mundo real, calculadas en vez de adivinadas" },
  firecrawl: { blurb: "Buscar en la web y leer cualquier página como texto limpio, gratis hasta un límite diario y sin cuenta" },
  unsplash: { blurb: "Encontrar fotos gratuitas para tu sitio, tus publicaciones y tus presentaciones", account: "Unsplash (cuenta gratuita)" },
  "marketing-anthropic": {
    name: "Kit de marketing",
    blurb: "8 skills de Anthropic: plan de campaña, contenido, serie de correos, auditoría SEO, revisión de marca",
  },
  node: { blurb: "El motor de la mayoría de las herramientas web: con él, Claude puede crear y arrancar aplicaciones de verdad en tu ordenador" },
  playwright: { blurb: "Claude abre su propio navegador para probar tus páginas: hace clic, escribe y toma capturas" },
  "long-docs": {
    name: "Documentos largos, paso a paso",
    blurb: "Claude te acompaña en un documento largo: el plan, cada parte y una prueba con ojos nuevos",
  },
  "web-design": { name: "Sitios más bonitos", blurb: "Páginas con decisiones de diseño reales (letra, color, composición) en lugar del aspecto de plantilla" },
  posters: { name: "Carteles e imágenes", blurb: "Un cartel, una portada o una imagen a partir de una frase, en imagen o en PDF" },
  "skill-maker": { name: "Crea tus propios skills", blurb: "Enséñale a Claude una de tus tareas una sola vez, con tus palabras, y reutilízala cuando quieras" },
  "grill-me": {
    name: "Primero las preguntas (grill-me)",
    blurb: "Antes de construir, Claude hace hasta 10 preguntas cortas, cada una con la respuesta que aconseja",
    summary: "Añade /grill-me: Claude hace sus preguntas antes de construir",
  },
  "show-me": {
    name: "Enséñamelo (esquemas)",
    blurb: "Claude explica con un pequeño esquema, o una página sencilla en tu navegador, en vez de un texto largo",
    summary: "Añade /show-me: un pequeño esquema en vez de un texto largo",
  },
  teach: {
    name: "Aprende lo que sea (teach)",
    blurb: "Claude te enseña un tema en lecciones cortas, te hace practicar y recuerda dónde lo dejasteis",
    summary: "Añade /teach: un tema en lecciones cortas, una cada vez",
  },
  marketing: { name: "Skills de marketing", blurb: "53 skills para páginas de venta, correos, SEO, precios y lanzamientos, escritos por un profesional del marketing" },
  humanizer: { name: "Que suene a ti (Humanizer)", blurb: "Reescribe un texto que suena a IA para que suene a ti, sin cambiar lo que dice. Pensado para el inglés" },
  scrapling: { name: "Recolector web (Scrapling)", blurb: "Recoger la misma información de muchas páginas web, en una sola tabla limpia" },
  "react-grab": {
    name: "Señálalo (React Grab)",
    blurb: "En tu propio sitio, señala cualquier parte y pégasela a Claude para cambiarla",
    summary: "Apunta React Grab para tu primer sitio: señalas lo que hay que cambiar",
  },
};
