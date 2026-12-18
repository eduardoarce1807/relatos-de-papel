// Generador de datos de prueba para "Relatos de Papel" (≈500 libros, usuarios y pedidos).
// Script generado con IA (ver bitácora de uso de IA). Uso: npm run generate:data
// Es determinista (semilla fija): siempre produce los mismos 500 libros.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] ?? "./src/data";
mkdirSync(out, { recursive: true });

// PRNG determinista (mulberry32) para que los datos sean siempre los mismos
let seed = 20261216;
const rand = () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const int = (min, max) => Math.floor(rand() * (max - min + 1)) + min;
const round2 = (n) => Math.round(n * 100) / 100;

const isbn13 = () => {
  const digits = [9, 7, 8, 8, 4];
  while (digits.length < 12) digits.push(int(0, 9));
  const sum = digits.reduce((acc, d, i) => acc + d * (i % 2 === 0 ? 1 : 3), 0);
  digits.push((10 - (sum % 10)) % 10);
  const s = digits.join("");
  return `${s.slice(0, 3)}-${s.slice(3, 5)}-${s.slice(5, 9)}-${s.slice(9, 12)}-${s.slice(12)}`;
};

const categories = {
  "Novela": {
    weight: 14, pages: [180, 520], price: [14, 24],
    titles: ["La casa de los {n}", "El último verano en {l}", "Cartas desde {l}", "La hija del {o}", "Lo que el {e} se llevó", "Las horas de {l}", "Un invierno en {l}", "El silencio de los {n}", "La memoria del {e}", "Todo lo que guardaba {p}", "Los días de {l}", "La mujer del {o}"],
    synopsis: [
      "Una saga familiar que atraviesa tres generaciones marcadas por un secreto que nadie se atreve a nombrar.",
      "Tras la muerte de su madre, {p} regresa al pueblo donde creció y descubre que su infancia no fue como la recordaba.",
      "Una historia íntima sobre la amistad, la pérdida y las segundas oportunidades, narrada con una prosa luminosa.",
      "Dos desconocidos coinciden cada mañana en el mismo tren y, sin saberlo, comparten mucho más que un trayecto.",
    ],
  },
  "Fantasía": {
    weight: 10, pages: [320, 780], price: [17, 29],
    titles: ["El trono de {m}", "La espada de {m}", "Crónicas de {m}", "El reino de las {n}", "La canción del {o}", "Los guardianes de {m}", "La corona de {e}", "El bosque de las {n}", "Hijos de {m}", "La última hechicera de {m}"],
    synopsis: [
      "En un reino dividido por una guerra milenaria, una joven aprendiz descubre que su magia puede salvar o destruir el mundo.",
      "Un mapa incompleto, una profecía olvidada y una compañía improbable de héroes que no quieren serlo.",
      "Cuando los dragones regresan a {m}, solo una vieja orden de guardianes recuerda cómo hablar con ellos.",
      "Una épica de traiciones palaciegas, pactos de sangre y criaturas que habitan entre la niebla.",
    ],
  },
  "Ciencia ficción": {
    weight: 9, pages: [260, 640], price: [16, 26],
    titles: ["Proyecto {m}", "Los colonos de {m}", "La señal de {m}", "Órbita {num}", "El año {num}", "Ecos de {m}", "La frontera de {e}", "Memorias de un androide", "Neón sobre {l}", "La última estación de {m}"],
    synopsis: [
      "La humanidad recibe un mensaje desde una estrella lejana y solo una lingüista es capaz de descifrarlo.",
      "En una ciudad gobernada por algoritmos, un inspector investiga el primer crimen cometido por una inteligencia artificial.",
      "Una nave generacional lleva tres siglos viajando; sus tripulantes ya no recuerdan hacia dónde.",
      "Un viaje en el tiempo sale mal y su protagonista debe evitar que su yo del pasado arruine el futuro.",
    ],
  },
  "Misterio y thriller": {
    weight: 12, pages: [240, 560], price: [15, 23],
    titles: ["El caso {a}", "Muerte en {l}", "La sombra del {o}", "Nadie vio a {p}", "La noche del {e}", "El crimen de la calle {l}", "Sospechosos de {l}", "La desaparición de {p}", "Huellas en la {n2}", "El testigo del {o}"],
    synopsis: [
      "Una inspectora a punto de jubilarse se enfrenta al caso que lleva veinte años intentando olvidar.",
      "Un cadáver aparece en la biblioteca de una mansión aislada por la nieve. Todos los invitados tienen un motivo.",
      "Un periodista recibe una carta anónima que reabre la investigación de un crimen que conmocionó a {l}.",
      "Thriller trepidante sobre una red de corrupción que llega hasta las más altas esferas del poder.",
    ],
  },
  "Romance": {
    weight: 8, pages: [220, 460], price: [12, 20],
    titles: ["Un café en {l}", "Te esperaré en {l}", "Cartas a {p}", "El verano que nos conocimos", "Amor bajo la {n2}", "Bésame en {l}", "La librería de los corazones", "Promesas de {e}", "Siempre fuiste tú", "Una boda en {l}"],
    synopsis: [
      "Ella hereda una pequeña librería; él quiere comprar el local. Ninguno de los dos esperaba enamorarse.",
      "Una historia de amor a distancia contada a través de las cartas que nunca llegaron a enviarse.",
      "Dos viejos amigos de la infancia se reencuentran en la boda de un tercero y todo vuelve a empezar.",
      "Una comedia romántica llena de malentendidos, segundas oportunidades y mucho humor.",
    ],
  },
  "Histórica": {
    weight: 8, pages: [340, 720], price: [18, 27],
    titles: ["El médico de {l}", "La catedral del {o}", "Los años de la {n2}", "El cartógrafo del rey", "La reina de {l}", "Sangre en {l}", "El último templario", "La tejedora de {l}", "Tierra de {e}", "El galeón de {l}"],
    synopsis: [
      "En el Toledo del siglo XII, un joven traductor se ve envuelto en una conspiración entre tres culturas.",
      "Una novela ambientada en la Sevilla del Siglo de Oro, cuando los galeones traían plata y secretos.",
      "La vida de una mujer que desafió las normas de su época para dedicarse a la medicina.",
      "Una reconstrucción minuciosa de una de las batallas más decisivas de la historia de Europa.",
    ],
  },
  "Infantil y juvenil": {
    weight: 9, pages: [48, 320], price: [8, 18],
    titles: ["{p} y el dragón de {l}", "La pandilla de {l}", "El secreto del {o}", "Mi abuela es una {n3}", "Aventuras en {m}", "El pequeño {o}", "La escuela de {n}", "Un gato llamado {p}", "Los exploradores de {l}", "El misterio del {e}"],
    synopsis: [
      "Una aventura divertida para lectores a partir de 8 años sobre la amistad y el valor de ser diferente.",
      "Cuatro amigos encuentran un mapa en el desván y deciden buscar el tesoro antes de que acabe el verano.",
      "Un libro ilustrado lleno de color que enseña a los más pequeños a gestionar sus emociones.",
      "Una novela juvenil sobre crecer, equivocarse y descubrir quién quieres ser.",
    ],
  },
  "Poesía": {
    weight: 4, pages: [64, 180], price: [10, 17],
    titles: ["Versos para {p}", "El rumor del {e}", "Poemas de {l}", "Cuaderno de {e}", "La luz que queda", "Antología del {o}", "Canciones de la {n2}", "Desde la orilla"],
    synopsis: [
      "Un poemario sobre la memoria, la ausencia y la belleza de lo cotidiano.",
      "Versos breves y luminosos escritos a lo largo de un año junto al mar.",
      "Una antología que reúne la obra completa de una de las voces más personales de la poesía actual.",
    ],
  },
  "Ensayo": {
    weight: 6, pages: [160, 420], price: [16, 25],
    titles: ["Breve historia del {e}", "Elogio de la {n2}", "El arte de {v}", "Por qué {v}", "La era de la {n2}", "Pensar el {e}", "Contra la prisa", "El poder de las palabras"],
    synopsis: [
      "Un ensayo accesible y provocador sobre cómo la tecnología está cambiando nuestra manera de pensar.",
      "Un recorrido por la historia de la lectura, desde las tablillas de arcilla hasta las pantallas.",
      "Reflexiones sobre el tiempo libre, el aburrimiento y la necesidad de detenerse en un mundo acelerado.",
    ],
  },
  "Biografía": {
    weight: 4, pages: [240, 560], price: [18, 28],
    titles: ["Vida de {p}", "{p}: una biografía", "Memorias de un {o}", "La mujer que {v2}", "Diarios de {l}", "El hombre que {v2}"],
    synopsis: [
      "La biografía definitiva de una figura clave del siglo XX, basada en cartas y documentos inéditos.",
      "Unas memorias sinceras y emocionantes sobre una vida dedicada a la ciencia.",
      "El retrato de una pionera que se adelantó a su tiempo y cambió las reglas del juego.",
    ],
  },
  "Autoayuda": {
    weight: 4, pages: [140, 320], price: [13, 21],
    titles: ["El arte de {v}", "Hábitos para {v}", "Menos es {e}", "Aprende a {v}", "La calma interior", "Tu mejor versión", "El método {a}"],
    synopsis: [
      "Una guía práctica para construir hábitos sostenibles y recuperar el control de tu tiempo.",
      "Herramientas sencillas para gestionar el estrés y vivir con más calma.",
      "Un libro para quienes quieren dejar de procrastinar y empezar por fin sus proyectos.",
    ],
  },
  "Tecnología": {
    weight: 5, pages: [220, 680], price: [24, 45],
    titles: ["JavaScript moderno", "Aprende React desde cero", "Microservicios con Spring", "Arquitectura limpia en la práctica", "Patrones de diseño explicados", "Java a fondo", "Docker y Kubernetes para desarrolladores", "Introducción a la inteligencia artificial", "Bases de datos sin misterios", "El programador pragmático en español", "Diseño de APIs REST", "Seguridad web para todos", "Git paso a paso", "CSS avanzado", "TypeScript práctico", "Algoritmos para entrevistas"],
    synopsis: [
      "Un manual práctico con ejemplos reales para dominar las herramientas que usan los equipos de desarrollo actuales.",
      "Desde los fundamentos hasta los patrones avanzados, con ejercicios al final de cada capítulo.",
      "Una guía pensada para desarrolladores que quieren dar el salto a arquitecturas modernas y escalables.",
    ],
    fixedTitles: true,
  },
  "Cómic y novela gráfica": {
    weight: 5, pages: [96, 280], price: [14, 30],
    titles: ["{p} contra el mundo", "Patrulla de {l}", "La ciudad de {m}", "Tinta y {n2}", "Héroes de {l}", "El viaje de {p}"],
    synopsis: [
      "Una novela gráfica deslumbrante sobre la adolescencia, con un dibujo que mezcla acuarela y tinta.",
      "Aventuras, humor y acción en un cómic para todos los públicos.",
      "Un relato autobiográfico en viñetas sobre la emigración y el sentido de pertenencia.",
    ],
  },
};

const n = ["espejos", "sombras", "cuervos", "naranjos", "faros", "relojes", "secretos", "vientos", "olvidados", "almendros", "mapas", "lobos", "puentes", "susurros"];
const n2 = ["lluvia", "niebla", "luna", "arena", "memoria", "tormenta", "nieve", "ceniza", "brújula", "marea", "atención", "lentitud", "curiosidad"];
const n3 = ["bruja", "pirata", "astronauta", "inventora", "detective", "espía"];
const o = ["relojero", "farero", "jardinero", "cartógrafo", "librero", "alquimista", "capitán", "pintor", "violinista", "boticario", "invierno", "lobo"];
const e = ["tiempo", "mar", "olvido", "silencio", "viento", "destino", "fuego", "otoño", "deseo", "agua", "pasado", "norte"];
const l = ["Lisboa", "Sevilla", "Buenos Aires", "Valparaíso", "Cádiz", "Florencia", "Oaxaca", "Salamanca", "Cartagena", "Granada", "Praga", "Lima", "Cusco", "Montevideo", "Santiago", "Toledo", "Bilbao", "Arequipa", "Quito", "Brujas"];
const m = ["Aldoria", "Vhalor", "Kaeris", "Nimbria", "Eldrath", "Zafira", "Orión", "Tauris", "Calyx", "Morvane", "Ishtar", "Lumen", "Keplar", "Andrómeda"];
const a = ["Valdés", "Montero", "Halcón", "Ibarra", "Lazcano", "Sierra", "Nieto", "Orozco"];
const v = ["vivir despacio", "decir que no", "leer más", "escuchar", "empezar de nuevo", "concentrarse", "ordenar tu vida", "dormir bien"];
const v2 = ["contaba estrellas", "soñaba con volar", "desafió al mar", "escribía en secreto", "cambió la medicina", "dibujaba mapas"];
const firstNames = ["Lucía", "Mateo", "Valeria", "Hugo", "Martina", "Daniel", "Sofía", "Pablo", "Carmen", "Álvaro", "Julia", "Diego", "Elena", "Javier", "Irene", "Andrés", "Paula", "Sergio", "Clara", "Tomás", "Inés", "Gabriel", "Alba", "Rodrigo", "Ximena", "Emilio", "Renata", "Bruno", "Olivia", "Joaquín", "Amparo", "Nicolás", "Rocío", "Gonzalo", "Mariana", "Esteban"];
const lastNames = ["García", "Martín", "López", "Sánchez", "Romero", "Navarro", "Torres", "Domínguez", "Vargas", "Castillo", "Ortega", "Rubio", "Molina", "Delgado", "Herrera", "Medina", "Aguilar", "Paredes", "Quispe", "Salazar", "Fuentes", "Cordero", "Iglesias", "Benítez", "Campos", "Prieto", "Rivas", "Montes", "Ferrer", "Cabrera"];
const publishers = ["Ediciones Tinta Viva", "Editorial Faro", "Papel & Pluma", "Alba Ediciones", "Grupo Editorial Brújula", "Ediciones del Viento", "Libros del Norte", "Editorial Marea", "Hoja Seca", "Ediciones Candil"];
const formats = ["Tapa blanda", "Tapa blanda", "Tapa dura", "Bolsillo", "eBook"];
const languages = ["Español", "Español", "Español", "Español", "Inglés", "Catalán"];

const fill = (tpl) =>
  tpl.replace(/\{(\w+)\}/g, (_, k) => {
    switch (k) {
      case "n": return pick(n);
      case "n2": return pick(n2);
      case "n3": return pick(n3);
      case "o": return pick(o);
      case "e": return pick(e);
      case "l": return pick(l);
      case "m": return pick(m);
      case "a": return pick(a);
      case "v": return pick(v);
      case "v2": return pick(v2);
      case "p": return pick(firstNames);
      case "num": return String(int(2087, 3140));
      default: return k;
    }
  });

const reviewUsers = ["lectora_voraz", "pablo.lee", "marta_entre_libros", "elbuhonocturno", "ana.paginas", "diego_reads", "carmen.tinta", "lucas_bookworm", "sofi.marcapaginas", "javi_novelas", "irene.lee.mucho", "tomas_y_sus_libros"];
const reviewTexts = {
  5: ["Imprescindible. No pude dejarlo hasta terminarlo.", "De lo mejor que he leído este año.", "Una joya. Ya se lo he regalado a medio mundo.", "Personajes inolvidables y un final perfecto."],
  4: ["Muy recomendable, aunque el ritmo decae un poco a mitad.", "Me ha gustado mucho, sobre todo la ambientación.", "Bien escrito y entretenido. Repetiría con el autor.", "Una lectura muy disfrutable para el fin de semana."],
  3: ["Correcto, sin más. Esperaba algo más del final.", "Tiene buenas ideas, pero se hace largo.", "Entretenido, aunque algo previsible."],
  2: ["No ha conectado conmigo, me costó terminarlo.", "La premisa prometía mucho más."],
};
const dateBetween = (y1, y2) => {
  const y = int(y1, y2), mo = int(1, 12), d = int(1, 28);
  return `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
};
const makeReviews = (rating) => {
  const count = int(1, 3);
  return Array.from({ length: count }, (_, i) => {
    let r = Math.max(2, Math.min(5, Math.round(rating + (rand() - 0.5) * 2)));
    return { id: i + 1, user: pick(reviewUsers), rating: r, comment: pick(reviewTexts[r]), date: dateBetween(2023, 2026) };
  });
};

// Clásicos de dominio público (títulos y autores reales, sinopsis propias)
const classics = [
  ["Don Quijote de la Mancha", "Miguel de Cervantes", 1605, 1376, "Un hidalgo manchego enloquece leyendo libros de caballerías y sale a recorrer los caminos acompañado de su fiel escudero Sancho Panza."],
  ["La Celestina", "Fernando de Rojas", 1499, 352, "La tragicomedia de Calisto y Melibea, cuyo amor desencadena una cadena de ambiciones y desgracias guiada por una astuta alcahueta."],
  ["Lazarillo de Tormes", "Anónimo", 1554, 128, "Las andanzas de un muchacho que sobrevive sirviendo a diversos amos en la España del siglo XVI, origen de la novela picaresca."],
  ["Rimas y leyendas", "Gustavo Adolfo Bécquer", 1871, 288, "La obra que inauguró la poesía moderna en español, junto a relatos legendarios llenos de misterio y romanticismo."],
  ["La Regenta", "Leopoldo Alas «Clarín»", 1885, 896, "En la provinciana Vetusta, Ana Ozores se debate entre el deseo, la religión y las apariencias de una sociedad asfixiante."],
  ["Fortunata y Jacinta", "Benito Pérez Galdós", 1887, 1120, "Dos mujeres de clases sociales opuestas unidas por el mismo hombre, en un retrato monumental del Madrid del siglo XIX."],
  ["Marianela", "Benito Pérez Galdós", 1878, 224, "Una joven humilde sirve de lazarillo a un muchacho ciego que la ama sin haberla visto nunca."],
  ["Niebla", "Miguel de Unamuno", 1914, 272, "Augusto Pérez descubre que es un personaje de ficción y decide enfrentarse a su propio autor."],
  ["Platero y yo", "Juan Ramón Jiménez", 1914, 192, "La tierna relación entre un poeta y su burrito, en una elegía en prosa sobre Moguer y la infancia."],
  ["Orgullo y prejuicio", "Jane Austen", 1813, 432, "Elizabeth Bennet y el señor Darcy se enfrentan a sus propios prejuicios en la Inglaterra rural de la Regencia."],
  ["Jane Eyre", "Charlotte Brontë", 1847, 560, "Una institutriz huérfana se abre paso con dignidad e independencia hasta descubrir el oscuro secreto de Thornfield Hall."],
  ["Cumbres borrascosas", "Emily Brontë", 1847, 448, "La pasión destructiva entre Heathcliff y Catherine en los páramos salvajes de Yorkshire."],
  ["Frankenstein", "Mary Shelley", 1818, 304, "Un joven científico da vida a un ser creado a partir de restos humanos y debe afrontar las consecuencias de su ambición."],
  ["Drácula", "Bram Stoker", 1897, 512, "A través de diarios y cartas, un grupo de personas se enfrenta a un antiguo conde de Transilvania."],
  ["Moby Dick", "Herman Melville", 1851, 720, "El capitán Ahab persigue obsesivamente a la ballena blanca que le arrebató una pierna."],
  ["Crimen y castigo", "Fiódor Dostoyevski", 1866, 688, "Raskólnikov comete un asesinato convencido de estar por encima de la moral, y su conciencia empieza a devorarlo."],
  ["Ana Karenina", "León Tolstói", 1877, 960, "Una aristócrata rusa desafía las convenciones de su época al enamorarse del conde Vronski."],
  ["Madame Bovary", "Gustave Flaubert", 1857, 464, "Emma Bovary, atrapada en un matrimonio gris, busca en las novelas románticas y en sus amantes la vida que sueña."],
  ["Los miserables", "Victor Hugo", 1862, 1488, "Jean Valjean, un expresidiario perseguido por el inspector Javert, intenta redimirse en la Francia del siglo XIX."],
  ["El conde de Montecristo", "Alejandro Dumas", 1844, 1264, "Encarcelado injustamente, Edmundo Dantès escapa y regresa convertido en un misterioso conde dispuesto a vengarse."],
  ["Los tres mosqueteros", "Alejandro Dumas", 1844, 784, "El joven D'Artagnan llega a París y se une a Athos, Porthos y Aramis en defensa de la reina."],
  ["Grandes esperanzas", "Charles Dickens", 1861, 592, "Pip, un huérfano humilde, recibe una fortuna de un benefactor anónimo que cambiará su destino."],
  ["La isla del tesoro", "Robert Louis Stevenson", 1883, 288, "El joven Jim Hawkins se embarca en busca del tesoro del capitán Flint junto al inolvidable John Silver el Largo."],
  ["El extraño caso del Dr. Jekyll y Mr. Hyde", "Robert Louis Stevenson", 1886, 128, "Un respetable médico londinense experimenta con una pócima que libera su lado más oscuro."],
  ["Viaje al centro de la Tierra", "Julio Verne", 1864, 320, "Un profesor, su sobrino y un guía islandés descienden por un volcán hacia las profundidades del planeta."],
  ["Veinte mil leguas de viaje submarino", "Julio Verne", 1870, 512, "A bordo del Nautilus, el enigmático capitán Nemo muestra a sus prisioneros las maravillas del fondo marino."],
  ["La vuelta al mundo en 80 días", "Julio Verne", 1872, 288, "Phileas Fogg apuesta su fortuna a que puede dar la vuelta al mundo en solo ochenta días."],
  ["El retrato de Dorian Gray", "Oscar Wilde", 1890, 320, "Un joven bellísimo conserva su juventud mientras su retrato envejece y refleja cada uno de sus pecados."],
  ["Alicia en el país de las maravillas", "Lewis Carroll", 1865, 176, "Alicia sigue a un conejo blanco por una madriguera y cae en un mundo absurdo y fascinante."],
  ["La metamorfosis", "Franz Kafka", 1915, 112, "Gregor Samsa despierta una mañana convertido en un enorme insecto, y su familia ya nunca lo mirará igual."],
];

const books = [];
const usedTitles = new Set();
let id = 1;

const push = (b) => { books.push({ id: id, code: `RP-${String(id).padStart(5, "0")}`, ...b }); id++; };

for (const [title, author, year, pages, synopsis] of classics) {
  usedTitles.add(title);
  const rating = round2(3.9 + rand() * 1.1 > 5 ? 5 : 3.9 + rand() * 1.1);
  push({
    title, author, category: "Clásicos", isbn: isbn13(), publisher: pick(publishers), year, pages,
    language: "Español", format: pick(["Tapa dura", "Tapa blanda", "Bolsillo"]),
    price: round2(int(9, 22) + pick([0.95, 0.5, 0.9, 0])), stock: int(0, 40),
    rating: Math.min(5, Math.round(rating * 10) / 10), reviewsCount: int(40, 2400), synopsis,
    reviews: makeReviews(rating), featured: rand() < 0.25,
  });
}

const catEntries = Object.entries(categories);
const totalWeight = catEntries.reduce((s, [, c]) => s + c.weight, 0);
const pickCategory = () => {
  let r = rand() * totalWeight;
  for (const [name, c] of catEntries) { if ((r -= c.weight) < 0) return [name, c]; }
  return catEntries[0];
};

let guard = 0;
while (books.length < 500 && guard++ < 50000) {
  const [category, c] = pickCategory();
  let title = fill(pick(c.titles));
  if (usedTitles.has(title)) {
    if (c.fixedTitles) continue;
    // Variante con subtítulo para evitar repetidos
    title = `${title}: ${pick(["libro I", "libro II", "una novela", "edición ilustrada", "segunda parte"])}`;
    if (usedTitles.has(title)) continue;
  }
  usedTitles.add(title);
  const rating = Math.round((2.8 + rand() * 2.2) * 10) / 10;
  const firstName = pick(firstNames);
  const author = `${firstName} ${pick(lastNames)}${rand() < 0.3 ? " " + pick(lastNames) : ""}`;
  const [pmin, pmax] = c.price;
  push({
    title, author, category, isbn: isbn13(), publisher: pick(publishers), year: int(1995, 2026),
    pages: int(c.pages[0], c.pages[1]), language: pick(languages), format: pick(formats),
    price: round2(int(pmin, pmax) + pick([0.95, 0.9, 0.5, 0.99])), stock: rand() < 0.07 ? 0 : int(1, 60),
    rating: Math.min(5, rating), reviewsCount: int(0, 1800), synopsis: fill(pick(c.synopsis)),
    reviews: makeReviews(rating), featured: rand() < 0.04,
  });
}

const header = `// ⚠️ Archivo generado con IA (datos de prueba simulados) para "Relatos de Papel".\n// Simula la respuesta de un futuro microservicio de catálogo (GET /api/books).\n// Total de libros: ${books.length}\n\n`;
writeFileSync(join(out, "books.js"), header + "export const books = " + JSON.stringify(books, null, 2) + ";\n\nexport const categories = " + JSON.stringify(["Clásicos", ...Object.keys(categories)], null, 2) + ";\n");

// ---------- Usuarios y pedidos ----------
const users = [
  { id: 1, username: "eduardo", email: "eduardo.arce@relatosdepapel.com", password: "relatos123", firstName: "Eduardo", lastName: "Arce Saavedra", phone: "+51 987 654 321", address: "Av. José Larco 1232, Miraflores, Lima", memberSince: "2023-04-12", favoriteGenres: ["Ciencia ficción", "Misterio y thriller", "Tecnología"], plan: "Lector Premium" },
  { id: 2, username: "lucia", email: "lucia.martin@relatosdepapel.com", password: "lucia123", firstName: "Lucía", lastName: "Martín López", phone: "+34 612 345 678", address: "Calle Mayor 15, 3º B, Logroño, La Rioja", memberSince: "2024-09-03", favoriteGenres: ["Novela", "Histórica", "Poesía"], plan: "Lector" },
  { id: 3, username: "demo", email: "demo@relatosdepapel.com", password: "demo", firstName: "Usuario", lastName: "Demo", phone: "+34 600 000 000", address: "Gran Vía 28, Madrid", memberSince: "2025-01-20", favoriteGenres: ["Fantasía", "Infantil y juvenil"], plan: "Lector" },
];

const statuses = ["Entregado", "Entregado", "Entregado", "Enviado", "En preparación", "Cancelado"];
const orders = [];
let orderSeq = 1040;
for (const u of users) {
  const count = u.id === 3 ? 2 : int(6, 9);
  for (let i = 0; i < count; i++) {
    const nItems = int(1, 4);
    const items = [];
    const usedIds = new Set();
    while (items.length < nItems) {
      const b = pick(books);
      if (usedIds.has(b.id)) continue;
      usedIds.add(b.id);
      items.push({ bookId: b.id, title: b.title, author: b.author, price: b.price, quantity: rand() < 0.15 ? 2 : 1 });
    }
    const subtotal = round2(items.reduce((s, it) => s + it.price * it.quantity, 0));
    const shipping = subtotal >= 30 ? 0 : 2.99;
    const date = `${dateBetween(2025, 2026)}T${String(int(8, 22)).padStart(2, "0")}:${String(int(0, 59)).padStart(2, "0")}:00`;
    orders.push({ id: `RP-${orderSeq++}`, userId: u.id, date, status: pick(statuses), items, subtotal, shipping, total: round2(subtotal + shipping) });
  }
}
// Evitar fechas futuras respecto al día de generación
for (const ord of orders) if (ord.date > "2026-12-15") ord.date = ord.date.replace(/^2026-12/, "2026-11");

writeFileSync(join(out, "users.js"), `// ⚠️ Datos de prueba simulados (generados con IA). Contraseñas en claro SOLO porque es un mock sin back-end.\nexport const users = ${JSON.stringify(users, null, 2)};\n`);
writeFileSync(join(out, "orders.js"), `// ⚠️ Historial de pedidos simulado (generado con IA). Simula GET /api/users/{id}/orders.\nexport const orders = ${JSON.stringify(orders, null, 2)};\n`);
console.log("books:", books.length, "orders:", orders.length, "categorias:", Object.keys(categories).length + 1);
