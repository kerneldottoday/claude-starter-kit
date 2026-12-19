import { BEFORE } from "@/engine/content";
import { translateCards } from "../build";
import type { AppText } from "../en/app";
import { ES_CATEGORIES, ES_MISSIONS, ES_PROFILES, ES_TOOLS } from "./tools";

const CURSOR = "Una ventana con un cursor que parpadea: ahí es donde pegas los comandos.";

export const ES_APP: AppText = {
  lang: "es",
  dates: {
    months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sept", "oct", "nov", "dic"],
    day: "{d} {m}",
    dayYear: "{d} {m} {y}",
  },
  start: "Crear mi prompt",
  motion: { play: "Activar las animaciones", pause: "Pausar las animaciones" },
  copy: {
    copy: "Copiar",
    copied: "Copiado ✓",
    group: "{label}: texto para copiar",
    done: "Copiado al portapapeles",
    selected: "Texto seleccionado, pulsa Ctrl+C o Cmd+C",
  },
  send: {
    subject: "Mi configuración de Startite",
    body: "Abre esto en tu ordenador:",
    link: "Enlace a esta configuración",
    copy: "Copiar el enlace",
    mail: "Enviármelo por correo",
    copied: "Enlace copiado.",
    blocked: "Tu navegador ha bloqueado la copia. El enlace está seleccionado: pulsa Ctrl+C (Cmd+C en Mac).",
  },
  before: {
    title: "Antes de empezar",
    list: translateCards(
      BEFORE,
      {
        computer: [
          "Un ordenador Mac, Windows o Linux",
          "No un teléfono ni una tableta. ¿Estás en uno de ellos? Elige tus opciones aquí y luego envíate el enlace.",
        ],
        plan: ["Un plan de pago de Claude", "Pro o superior: el plan gratuito no incluye Claude Code.", "Ver los precios"],
        time: [
          "Media hora de tranquilidad",
          "La instalación lleva unos minutos. Después, Claude te hace algunas preguntas y lo prepara todo mientras miras.",
        ],
      },
      "es",
    ),
    phone: "Estás en un teléfono o una tableta.",
    phoneLead: "Elige tus opciones aquí abajo, envía este enlace a tu ordenador y termina allí. Conserva lo que has elegido.",
  },
  steps: {
    one: ["Paso 1", "Háblanos de ti."],
    two: ["Paso 2", "Elige lo que quieres que haga Claude."],
    three: ["Paso 3", "Llévate tu Startite."],
    fromLink: "**Estas opciones vienen de un enlace.** Revísalas antes de seguir: tu ordenador y luego las casillas del paso 2.",
    quizAsk: "¿No sabes qué necesitas?",
    quizLink: "Responde a 2 preguntas",
    quizAfter: "y marcamos las casillas por ti.",
    show: "Mostrar mi prompt",
    recap: "{n} herramientas · {os} · funciona con Claude Pro, Max y Ultra",
    noscript:
      "Esta página construye tu prompt dentro de tu navegador, así que necesita JavaScript. Actívalo y recarga la página, o sigue los [pasos a mano en GitHub (en inglés)](hand).",
  },
  about: {
    computer: "Tu ordenador",
    computerPhone: "Tu ordenador (no este dispositivo)",
    situation: "Claude Code en ese ordenador",
    fresh: "Aún no instalado",
    installed: "Ya instalado",
    update: "Ya configurado con Startite",
    language: "Claude te habla en",
    caution: "¿Cuánta prudencia debe tener Claude?",
    careful: "Preguntar antes de cada acción",
    relaxed: "Auto, con un control de seguridad",
    name: "¿Cómo debe llamarte Claude?",
    nameNote: "(opcional, se queda aquí)",
    more: "Más opciones: tu plan de Claude, tu experiencia",
    plan: "Tu plan de Claude",
    level: "¿Has usado alguna vez un terminal?",
    levelNew: "Nunca",
    levelSome: "Algunas veces",
  },
  picker: {
    profiles: "Parte de uno o varios perfiles",
    upTo: "Elige hasta {n}: sus herramientas se suman. Haz clic otra vez para apagar uno.",
    full: "Ya son {n} perfiles, el máximo. Apaga uno para elegir otro.",
    weight: "Tu configuración añade unos {tokens} tokens a cada sesión.",
    weightAsk: "¿Qué significa eso?",
    suggest: "Va bien con lo que has elegido: {name}, una herramienta de la comunidad de {by}. Tú decides.",
    suggestMaker: "Va bien con lo que has elegido: {name}, de {by}. Tú decides.",
    add: "Añadir {name}",
    whyFew: {
      title: "¿Por qué empezar con poco?",
      body: "El primer día no puedes saber qué vas a necesitar. Por eso te proponemos unas pocas herramientas comprobadas, y aprendes a usarlas bien. Después de algunos proyectos, tu propio trabajo muestra lo que falta: teclea /lvlup, y Claude propone una cosa que añadir, o ninguna.",
    },
    community: "Hechas por autores independientes, no por Anthropic. Leemos cada una y ponemos fecha a la revisión. Nunca se marcan por ti.",
    always: "siempre incluido",
    by: "De {maker}",
    byCommunity: "Comunidad · {maker}",
    onGithub: "{maker} en GitHub",
    skill: "Skill",
    verified: "comprobado el {date}",
    notVerified: "aún sin comprobar",
    otherTitle: "¿Buscas otra aplicación?",
    other: "[El directorio de Claude](directory) reúne más de mil conectores. Antes de añadir uno, comprueba tres cosas en su página:",
    checks: [
      "Quién lo hace: la página debe nombrar a la empresa de la aplicación, una que ya conozcas.",
      "Qué pide: iniciar sesión en una cuenta que ya tienes, con un plan gratuito que baste.",
      "Qué puede hacer: lee su lista de herramientas, y déjalo si puede hacer más de lo que necesitas.",
    ],
    otherEnd:
      "Anthropic los incluye, pero dice que no puede comprobar que cada uno funcione como debe: añade solo conectores de creadores en los que confíes.",
    missing:
      "Aún no en {os}: {list}. Ahí necesitan una contraseña de administrador, o una herramienta que la pide, y Claude no puede escribirla por ti.",
  },
  quiz: {
    count: "Pregunta {n} de {total}",
    cancel: "Cancelar",
    back: "Atrás",
    done: "Ver mi configuración",
    next: "Siguiente",
    goals: {
      title: "¿Qué quieres que Claude haga por ti? (elige todo lo que te sirva)",
      options: {
        write: "Escribir documentos, publicaciones, PDF",
        organize: "Organizar mis correos, mi calendario y mis listas",
        website: "Hacer un sitio web o una pequeña aplicación",
        data: "Entender mis números y mis hojas de cálculo",
        automate: "Automatizar tareas aburridas y repetitivas",
        create: "Crear imágenes y publicaciones para redes",
        market: "Promocionar o vender algo",
        learn: "Estudiar o aprender algo nuevo",
      },
    },
    tools: {
      title: "¿Dónde están tus correos, tu calendario y tus notas? (elige lo que usas, o nada)",
      options: {
        gmail: "Gmail",
        "google-calendar": "Google Calendar",
        "google-drive": "Google Drive",
        "microsoft-365": "Outlook u OneDrive (Microsoft)",
        notion: "Notion",
      },
    },
  },
  result: {
    sendTitle: "Primero, envía esto a tu ordenador",
    sendLead: "Los pasos de abajo se hacen en tu ordenador. Este enlace vuelve a abrir la página allí, con lo que has elegido.",
    installTitle: {
      fresh: "Instala Claude Code",
      installed: "Actualiza Claude Code y crea tu carpeta Claude",
      update: "Actualiza Claude Code y abre tu carpeta Claude",
    },
    optional: "opcional",
    expect: "Debes ver",
    different:
      "¿Ves algo distinto? Lee la [guía del terminal para principiantes](terminal) de Anthropic y su [ayuda de instalación](troubleshoot), o escribe a [{mail}](mail).",
    pasteTitle: "Pega esto en Claude",
    paste:
      "Claude está abierto en tu carpeta Claude (paso A): arriba, Claude muestra una carpeta que termina en Claude. Pega esto lo primero, antes que nada, pulsa Intro y sigue las indicaciones.",
    promptNote: "Este texto está en inglés, es normal: va dirigido a Claude. Él te hablará en el idioma que elegiste en el paso 1.",
    bookTitle: "Mientras Claude trabaja, abre tu libro",
    book:
      "The Startite Handbook empieza donde termina esta página: lo que Claude acaba de construir, cómo pedir lo que quieres, tu primera semana día a día y qué hacer cuando algo falla. Es gratis y, por ahora, está en inglés.",
    bookOpen: "Abrir la guía (PDF, en inglés)",
    memoryTitle: "Opcional: cuando Claude pida tu perfil",
    memory:
      "Mientras Claude crea tu carpeta, pega esto en ChatGPT (o Gemini). Lee la respuesta, borra lo que sea privado y guárdala en una nota. No la pegues todavía en Claude: al cabo de unos minutos, Claude te pide tu perfil. Pégala entonces.",
    memoryLabel: "ChatGPT o Gemini",
    doTitle: "Lo que hará Claude",
    explains: "Explica cada paso en una línea antes de hacerlo.",
    keeps: "Nada de tu carpeta se reemplaza sin tu sí.",
    halfHour: "Calcula una media hora, preguntas incluidas.",
    backTitle: "Volver otro día",
    back: "Abre {shell}, pega esta línea y pulsa Intro. Luego teclea RESUME HOME-BASE. También está escrito en START-HERE.txt, en tu carpeta Claude.",
  },
  stuck: {
    link: "¿No avanzas? Pregunta a Claude",
    hint: "(abre claude.ai con tu pregunta ya escrita, cuenta gratuita)",
    opened: "Abierto en una pestaña nueva, con la pregunta también copiada: si el cuadro está vacío, pégala ({keys}) y añade lo que muestra tu pantalla.",
  },
  buddy: {
    label: "Lo que pesa tu configuración",
    setup: "Tu configuración",
    itself: "Claude Code solo",
    long: "Una conversación larga, nunca vaciada",
    compareNote: "Claude vuelve a leer toda la conversación en cada mensaje. Teclea save, luego /clear, y vuelves a las dos primeras líneas.",
    about: "unos {tokens} tokens",
    adds: "Tu configuración añade unos {tokens} tokens.",
    small: "Hacerlo pequeño",
    details: "Mostrar los detalles",
    close: "Cerrar",
    back: "Volver a mis herramientas",
    compare: "Comparar con una conversación larga",
    note: "En tokens, los trocitos de palabras que lee Claude. Medido el {date}, al empezar una sesión; abrir una herramienta añade más.",
  },
  tips: {
    give: "Dame un consejo",
    another: "Otro consejo",
    list: [
      "¿No usas una herramienta? Teclea /mcp y apágala. Sigue instalada.",
      "¿Tema nuevo? Teclea save y luego /clear. Conversación nueva, conversación ligera.",
      "Las conversaciones largas cuestan más: Claude lo relee todo cada vez.",
      "Teclea /context para ver qué llena la cabeza de Claude.",
      "Teclea /usage para ver qué se come tu plan.",
      "¿Una pausa larga? Save y luego /clear. Despertar una conversación vieja cuesta más.",
      "Ve a lo concreto. «Pon el título en azul» gana a «mejora mi sitio».",
      "¿Proyecto grande? Pulsa Mayús+Tab hasta ver plan mode. Claude planifica primero.",
      "¿Va por mal camino? Pulsa Esc. No esperes al final.",
      "¿Tarea sencilla? Teclea /model y elige Sonnet. Cuesta menos que Opus.",
      "¿Pregunta fácil? Baja el esfuerzo con /effort.",
      "Deja CLAUDE.md por debajo de 200 líneas. Claude lo carga en cada sesión.",
      "Los skills duermen. Solo se cargan su nombre y su descripción.",
      "¿Demasiados skills? Teclea /skills y apaga algunos.",
      "/compact relee toda la conversación una vez más. /clear no cuesta nada.",
    ],
  },
  crystal: {
    label: "El cristal de Startite, dibujado con caracteres. Gira, y su cara sigue el puntero.",
    hello: "Cuando quieras.",
    dizzy: "Uy. Demasiado rápido.",
    late: "Es tarde. Teclea save y vete a dormir.",
    asleep: "zzz…",
    awake: "¡No estaba durmiendo!",
  },
  /** Said in the corner of the page: see components/Eggs.tsx. */
  eggs: {
    save: "Anotado. Bueno, en Claude lo estará de verdad.",
    resume: "Estábamos justo aquí. En Claude, también me acordaré del resto.",
    cleared: "Mesa limpia. Tus opciones están a salvo. Teclea RESUME para recuperar la página.",
    bringBack: "Traerla de vuelta",
    resumed: "Y aquí estamos otra vez. Eso es justo lo que hace RESUME.",
    switched: "¡Hola! El mismo cristal, otras palabras.",
    heavy: "¿Y todo esto lo cargo yo?",
    realWorld: "Bienvenido al mundo real.",
    console: "¿Has abierto la consola? Entonces el terminal no te dará miedo.",
  },
  secret: {
    label: "Juego secreto",
    title: "Has encontrado el secreto.",
    text: "Conoces tus clásicos. ¿Atrapas unos pétalos?",
    close: "Volver a la página",
  },
  demo: {
    label: "Ejemplo: Claude configurándose solo",
    hello: "Hola, Claude. He preparado esto con Startite…",
    settingUp: "Configuración",
    status: "Estado",
    ok: "OK",
    busy: "En curso",
    wait: "En espera",
    caption: "Ejemplo: el perfil {name}, configurado por Claude",
  },
  game: {
    label: "Página no encontrada",
    title: "Esta página no está aquí.",
    text: "Se la llevó el viento. ¿Atrapas unos pétalos mientras tanto?",
    play: "Atrapar pétalos",
    again: "Jugar otra vez",
    home: "Volver a la configuración",
    hint: "Ratón, dedo o flechas del teclado. Una página vale cinco pétalos.",
    started: "Empieza la partida. Pulsa Escape para parar.",
    verdict: {
      none: "El viento fue más rápido. ¿Otra vez?",
      one: "1 punto. No está mal para una página perdida.",
      few: "{n} puntos. No está mal para una página perdida.",
      some: "{n} puntos. La rama está impresionada.",
      many: "{n} puntos. Tu configuración te parecerá fácil.",
      answer: "42 puntos. La respuesta a todo, pétalos incluidos.",
    },
  },
  install: {
    open: {
      mac: { title: "Abre el Terminal", note: "Pulsa Cmd + Espacio, escribe Terminal, pulsa Intro.", expect: CURSOR },
      windows: {
        title: "Abre PowerShell",
        note: "Pulsa la tecla Windows, escribe PowerShell, pulsa Intro.",
        expect: "Una ventana cuya línea empieza por PS C:\\Users\\ y tu nombre.",
      },
      linux: { title: "Abre un terminal", note: "Pulsa Ctrl + Alt + T. Si no se abre nada, busca Terminal entre tus aplicaciones.", expect: CURSOR },
    },
    paste: {
      mac: "Pégala con Cmd + V y pulsa Intro.",
      windows: "Pégala con Ctrl + V (o clic derecho) y pulsa Intro.",
      linux: "Pégala con Ctrl + Mayús + V y pulsa Intro.",
    },
    installTitle: "Instala Claude Code",
    installed: "Las palabras «Claude Code successfully installed!»",
    wait: "No se mueve nada mientras descarga: deja la ventana abierta y espera.",
    whereTitle: {
      mac: "Dile a tu Terminal dónde vive Claude",
      windows: "Dile a Windows dónde vive Claude",
      linux: "Dile a tu terminal dónde vive Claude",
    },
    pathNote:
      "El instalador no lo hace por ti, y sin esta línea el paso siguiente puede responder que no encuentra claude. Pegarla dos veces no hace ningún daño.",
    silent: "Ningún mensaje: es normal.",
    startTitle: "Arranca Claude en su propia carpeta",
    reopen: "Antes, cierra PowerShell y vuelve a abrirlo.",
    exactLine: "Pega esta línea exacta, no solo claude: crea tu carpeta Claude y abre Claude dentro.",
    login:
      "Se abre una ventana del navegador: inicia sesión con tu cuenta de Claude (Pro, Max o Ultra: el plan gratuito no incluye Claude Code). Si pregunta cómo quieres iniciar sesión, elige la suscripción de Claude, no la Console. Vuelve y di que sí cuando pregunte si confías en esta carpeta.",
    loginAgain: "Si te pide iniciar sesión o confiar en esta carpeta, di que sí.",
    welcome:
      "La pantalla de bienvenida de Claude Code: su versión arriba, luego tu carpeta, que debe terminar en Claude (~/Claude), y una línea donde escribir. También puede salir un aviso sobre servidores MCP o un modelo nuevo: ignóralo por ahora.",
    gitRequired: "Instala Git (tus herramientas lo necesitan)",
    gitRecommended: "Recomendado: instala Git",
    gitWithout: "Claude funciona sin él, pero mejor con él.",
    gitNote:
      "Si Windows pide permiso para hacer cambios, haz clic en Sí. Si hace una pregunta de sí o no, teclea la letra que propone para sí (S o Y) y pulsa Intro.",
    gitExpect: "La línea que empieza por PS vuelve cuando ha terminado.",
    updateTitle: "Actualiza Claude Code",
    updateNote: "Claude Code se actualiza solo, pero después de una pausa larga esta línea trae la versión nueva enseguida.",
    updateExpect: "Una línea en inglés que dice que Claude Code está al día (up to date) o que se ha actualizado (updated).",
    backTitle: "Abre tu carpeta Claude",
    backNote: "Abre Claude en la carpeta que Startite creó para ti, con tus notas.",
  },
  help: {
    intro: "Estoy empezando e instalo Claude Code en {os}, en {shell}, con la guía de Startite.",
    stuck: "No consigo pasar de este paso: «{title}».",
    pasted: "He pegado este comando:",
    expected: "Lo que debía ver: {expect}",
    instead: "En su lugar, mi pantalla muestra:",
    here: "[pega aquí lo que muestra tu pantalla]",
    ask: "Explica con palabras sencillas qué ha fallado y dame la línea exacta que debo pegar en {shell}. Un paso cada vez, por favor.",
  },
  speech: {
    start: "Tu configuración añade unos {tokens} tokens antes de tu primera palabra.",
    light: "Es ligera.",
    fair: "Todavía va bien, pero se va sumando.",
    heavy: "Es mucho que cargar cada día.",
    chats: "Las conversaciones largas cuestan mucho más que las herramientas.",
    heaviest: "Lo que más pesa: {name}. Consérvalo solo si lo vas a usar esta semana.",
    decimal: ",",
  },
  memoryPrompt: `Me paso a un nuevo asistente de IA y quiero llevarme mi contexto.

Escribe mi perfil a partir de todo lo que recuerdas de mí y de todo lo que puedas deducir de nuestras conversaciones anteriores. Da datos concretos. Marca con (?) todo lo que supongas.

Usa exactamente estos títulos, en Markdown:

## Sobre mí
(el nombre que uso, dónde vivo más o menos, mis idiomas, a qué me dedico o qué estudio)

## Trabajo
(puesto, sector, habilidades, herramientas, dificultades actuales)

## Proyectos
(proyectos en marcha, ideas que he mencionado, cosas que quería crear o aprender)

## Intereses y gustos
(aficiones, música, viajes, estilo, lo que me encanta)

## Cómo me gustan las respuestas
(tono, longitud, formato, idioma, lo que me molesta)

## Herramientas que uso
(aplicaciones, sitios web, dispositivos)

## Qué evitar
(temas, estilos o errores que no me gustaron)

No incluyas contraseñas, datos bancarios ni información de salud.
Termina con una lista corta de 5 cosas que un nuevo asistente debería saber primero.`,
  genericMissions: ES_MISSIONS,
  summary: {
    and: "y",
    needs: " (hace falta: {list})",
    connects: "Conecta {list} en un solo paso por tu navegador",
    installs: "Instala {pack}: {list}",
    setsUp: "Configura {name}",
    manual: "Comprueba contigo que el modo manual está activo (Mayús+Tab): Claude pregunta antes de cada acción",
    auto: "Explica el modo auto en dos frases: un control de seguridad revisa sus acciones",
    update: [
      "Lee primero tu carpeta y tus notas: lo conserva todo, y pregunta antes de cambiar un archivo",
      "Comprueba tu versión de Claude Code y qué herramientas siguen respondiendo, y te ayuda a reconectar las demás",
      "Busca versiones nuevas de tus skills de Startite, y pregunta antes de actualizar uno",
      "Compara las reglas de la casa con la versión de hoy y pregunta qué líneas nuevas añadir",
      "Guarda en qué punto estás antes de tocar ninguna herramienta",
    ],
    ifMissing: "Si aún no lo tienes: {line}",
    updateEnd: "Te da la línea para volver, y la palabra CHECKUP para la próxima vez",
    folder: "Crea tu carpeta Claude, las reglas de la casa (CLAUDE.md) y una nota START-HERE",
    questions: "Te hace {n} preguntas cortas para conocerte",
    roadmap: "Escribe tu hoja de ruta. Misión 1: {mission}",
    firstSave: "Hace contigo tu primer save: a partir de aquí, no se pierde nada",
    end: "Te da la línea que pegar cuando vuelvas otro día",
    missions: ES_MISSIONS,
    packs: { "anthropic-skills": "los skills creativos de Anthropic" },
  },
  categories: ES_CATEGORIES,
  profiles: ES_PROFILES,
  tools: ES_TOOLS,
};
