/* ============================================================
   CONFIGURACIÓN DE LA TIENDA — editá acá precios, formatos y pago
   ============================================================ */
const SHOP = {
  currency: 'ARS',
  locale: 'es-AR',
  contactEmail: 'acilbuper@gmail.com',
  // Dirección pública del sitio: se usa para armar los enlaces de "Compartir".
  siteUrl: 'https://anitnegra.netlify.app',

  // ⚠ PRECIOS PROVISORIOS: reemplazalos por los reales.
  // Se pueden pisar por obra con  prices:{ebook:4900}  en js/books.js
  formats: {
    ebook:      { label: 'Ebook',            short: 'Ebook',    price: 6500,  detail: 'EPUB + PDF para cualquier lector o dispositivo.' },
    navegable:  { label: 'Libro navegable',  short: 'Navegable',price: 0, free: true, detail: 'Edición web con índice interactivo, para leer gratis en cualquier pantalla.' },
    audiolibro: { label: 'Audiolibro',       short: 'Audio',    price: 6500,  detail: 'Narración completa en capítulos, lista para escuchar.' },
    fisico:     { label: 'Edición impresa',  short: 'Impreso',  price: 24000, detail: 'Libro en papel, con envío.' }
  },

  // Estado por defecto de cada formato: 'available' | 'soon' | 'none'
  // (el navegable sólo se ofrece si la obra tiene lectura digital)
  defaultStatus: { ebook: 'available', navegable: 'available', audiolibro: 'available', fisico: 'soon' },

  // Medios de pago que se le ofrecen al comprador al cerrar el pedido
  paymentMethods: ['Mercado Pago', 'Transferencia bancaria', 'PayPal (exterior)'],

  /* COBRO CON MERCADO PAGO — un Link de pago por producto.
     Creá el link en Mercado Pago (Cobrar > Link de pago) con el MISMO nombre y el MISMO precio que figura en la tienda,
     copiá la URL (https://mpago.la/...) y pegala entre las comillas de la obra. Las obras que queden con '' siguen
     funcionando como hasta ahora: el cliente recibe un correo tuyo con los datos de pago.
     ⚠ Si cambiás el precio de un formato, recreá el link con el precio nuevo. */
  /* LINK GENÉRICO POR FORMATO (más simple): un solo link para todos los libros de un mismo formato, por ejemplo
     "Compra Ebook EPUB + PDF" a $ 6.500. Se usa sólo si el precio del libro en la tienda coincide con 'price';
     si no coincide (por ejemplo una obra con precio propio), no se muestra el botón, para no cobrar de más ni de menos.
     Un link específico de una obra (más abajo) tiene prioridad sobre el genérico. */
  paymentLinksByFormat: {
    ebook: { url: 'https://mpago.la/2z7E98Q', price: 6500 },
    audiolibro: { url: 'https://mpago.la/2z7E98Q', price: 6500 }  // mismo link por ahora
  },

  /* LINKS POR OBRA (opcional): clave "idObra:formato". */
  paymentLinks: {
    'promesa:ebook': '',  // La Promesa de la Sociología
    'banalizacion:ebook': '',  // La Banalización de lo Sagrado
    'lo-que-no-va:ebook': '',  // Lo que no va a ninguna parte
    'cerro:ebook': '',  // El Cerro y las Dos Serpientes
    'esteco:ebook': '',  // Esteco
    'alimentacion:ebook': '',  // La Evolución de la Alimentación Humana
    'hernando:ebook': '',  // Hernando
    'tierra-promision:ebook': '',  // Tierra de Promisión
    'color-cosas:ebook': '',  // El color de las cosas que duran
    'meson:ebook': '',  // El Mesón de Fierro
    'hechiceras:ebook': '',  // Las Hechiceras de Tuama
    'caballero:ebook': '',  // El Caballero de la Orden de Santiago
    'runauturunco:ebook': '',  // Runauturunco
    'escritorio:ebook': '',  // El Escritorio de Piedra
    'abisinia:ebook': '',  // El Libro que guardó Abisinia
    'golem:ebook': '',  // El Gólem de Silicio
    'arena:ebook': '',  // La Arena que Recuerda
    'gnosis-meqabyan:ebook': '',  // La Gnosis de los Meqabyan
    'traicion-sagrada:ebook': '',  // La Traición Sagrada
    'evangelio-tomas:ebook': '',  // El Evangelio de Tomás
    'los-que-vigilaban:ebook': '',  // Los que Vigilaban
    'testamento:ebook': '',  // TESTAMENTO
    'jubileos:ebook': '',  // El Libro de los Jubileos
    'ciudad-perdio-cielo:ebook': '',  // La Ciudad que Perdió su Cielo
    'funcionario:ebook': '',  // El Funcionario
    'infernales:ebook': '',  // Las Infernales
    'ciudad-cesares:ebook': '',  // La Ciudad de los Césares
    'luz-caida:ebook': '',  // La Luz Caída
    'milton:ebook': '',  // Milton, el poeta de la caída
    'agua-sin-nombre:ebook': '',  // El Agua y lo que no tiene Nombre
    'padron-mathala:ebook': '',  // El Padrón de Mathala
    'mama-antula:ebook': '',  // Mama Antula
    'fiesta-sumamao:ebook': '',  // La Fiesta
    'produccion-intelectual:ebook': '',  // La producción intelectual de Santiago del Estero
    'obrajes:ebook': '',  // Los obrajes del Chaco santiagueño
    'poder-lengua:ebook': '',  // La lengua del poder, el poder de la lengua
    'almas-monte:ebook': '',  // Las almas del monte
    'revoca:ebook': '',  // La Revoca
    'liga-carpinteros:ebook': '',  // La liga de carpinteros
    'diario-henis:ebook': '',  // El diario de Henis
    'historia-codicia:ebook': '',  // Historia universal de la codicia
    'arquitecto-vacio:ebook': '',  // El arquitecto del vacío
    'sangre-encomienda:ebook': '',  // Sangre y encomienda
    'ceniza-carnaval:ebook': '',  // Ceniza de carnaval
    'tractatus:ebook': '',  // Tractatus de Anima
    'todo-a-su-alma:ebook': ''  // Todo a su alma
  }
};

/* Biografías (bio = resumen de la tarjeta, full = biografía completa). Los autores que no figuren acá se muestran
   con una ficha generada a partir de sus obras del catálogo. */
const AUTHOR_BIOS = {
  "Manuel Enrique Landsman": {"role":"Licenciado en Sociología · escritor · ensayista","bio":"Licenciado en Sociología por la Universidad Nacional de Santiago del Estero, investigador, escritor y ensayista. Dirige Anitnegra Acilbuper Editores.","full":"Manuel Enrique Landsman es Licenciado en Sociología por la Universidad Nacional de Santiago del Estero e investigador del CICyT–UNSE. Escritor y ensayista, dirige Anitnegra Acilbuper Editores. Su obra se mueve entre la sociología, la filosofía, la historia y la narrativa: del ensayo sobre la imaginación sociológica, la banalización de lo sagrado o la evolución de la alimentación humana, a la novela histórica sobre las fundaciones, los despojos y las fronteras del territorio de Santiago Profundo, y la Trilogía Mineral. Trabaja además en producción documental sobre la historia y la sociología de la América colonial. La ficción aparece para él como una forma de indagación y el ensayo como una herramienta para interrogar el presente. Su foco recurrente es Santiago del Estero."},
  "Marta Esther Loto": {"role":"Antropóloga · novela histórica","bio":"Nacida en 1958 en Tilcara, Jujuy. Antropóloga, durante veinte años catalogó fondos coloniales en un archivo de la Quebrada. Vive entre Humahuaca y Santiago del Estero.","full":"Nació en 1958 en Tilcara, Jujuy, hija de un arriero y una maestra rural. Estudió Antropología en Tucumán y pasó veinte años catalogando fondos coloniales en un archivo de la Quebrada, hasta que dejó el oficio para escribir lo que los legajos callan. Su prosa es lenta, de frases cortas, sin glosario: prefiere que el lector entienda por contexto antes que por nota. El Cerro y las Dos Serpientes es su obra en el catálogo: la Puna entre 1474 y 1662, narrada desde un mundo con lógica propia y no desde quienes llegaron a nombrarlo. Vive entre Humahuaca y Santiago del Estero. Dice que no inventa nada, que solo ordena lo que la altura no dejó borrar."},
  "Nahuel Bayano": {"role":"Escribano · novela histórica","bio":"Nacido en 1971 en San Telmo, Buenos Aires. Escribano, leyó durante once años protocolos notariales del Buenos Aires colonial: cartas de libertad, ventas, testamentos.","full":"Nació en 1971 en San Telmo, Buenos Aires. Se recibió de escribano y durante once años leyó protocolos notariales del Buenos Aires colonial: cartas de libertad, ventas, testamentos. De ahí salió La Revoca, sobre la libertad prometida y quitada a quienes eran esclavizados en la ciudad. Su estilo es el del documento que empieza a doler: fórmulas notariales que se quiebran, cifras que de pronto tienen nombre. El apellido lo heredó de un bisabuelo del que nadie escribió nada, y dice que toda su obra es una forma de completar ese legajo. No da entrevistas; prefiere que hable la letra del escribano."},
  "Jorge Gómez Lescano": {"role":"Narrativa · novela histórica","bio":"Nacido en 1944 en Quimilí, hijo de un hachero de obraje. Carpintero desde los quince años y delegado gremial, aprendió a leer en serio en una biblioteca popular.","full":"Nació en 1944 en Quimilí, hijo de un hachero de obraje. Trabajó como carpintero desde los quince años, fue delegado gremial y aprendió a leer en serio en una biblioteca popular, a la noche, después del taller. Esa doble escuela —el banco y el libro— atraviesa sus obras: La liga de carpinteros cuenta la organización obrera desde la lectura compartida, y El Funcionario y La Ciudad de los Césares miran el poder desde quienes lo sirven o lo sueñan. Escribe con oficio de carpintero: ensambla escenas sin clavos a la vista. Tiene en el catálogo también Sangre y encomienda. Sigue viviendo cerca del monte, en la casa que construyó con sus manos."},
  "Romina Melisa Wagner": {"role":"Letras · novela histórica","bio":"Nacida en 1986 en Silípica. Estudió Letras en la UNSE y dio clases de Lengua mientras leía expedientes judiciales coloniales. Su interés: las voces de mujeres que solo existen en actas.","full":"Nació en 1986 en Silípica, el pueblo desde donde, según la tradición, partió Mama Antula. Estudió Letras en la Universidad Nacional de Santiago del Estero y dio clases de Lengua en escuelas de la periferia mientras leía expedientes judiciales coloniales los fines de semana. Su interés es la voz de las mujeres que solo existen en actas: acusadas, testigas, rezadoras. Las Hechiceras de Tuama parte del proceso de 1761; Mama Antula sigue el camino a pie hasta Buenos Aires. Escribe en presente, con diálogos secos, y evita el juicio moral del narrador: deja que el lector decida a quién le cree."},
  "Martina Juanatey": {"role":"Traductora e intérprete · novela histórica","bio":"Nacida en 1979 en San Ignacio, Misiones, entre el castellano y el guaraní. Mira el orden colonial desde la frontera del Río de la Plata. Vive en Posadas.","full":"Nació en 1979 en San Ignacio, Misiones, y creció entre el castellano de su padre y el guaraní de su abuela. Trabajó como traductora e intérprete y, durante años, anotó en cuadernos las frases que no pasaban de una lengua a la otra. De esa grieta salió El diario de Henis, ambientada en las misiones guaraníes y escrita como diario fragmentario: entradas breves, silencios entre fechas, una voz que a veces cambia de idioma sin avisar. Es la autora del catálogo que mira el orden colonial desde afuera de Santiago, en la frontera del Río de la Plata. Vive en Posadas y escribe de noche, con la ventana abierta."},
  "Netnevsky Pons": {"role":"Quiosquero y librero · novela histórica","bio":"Conocido como el Nene Pons, santiagueño. Vendedor de diarios, revistas y libros desde mediados de los años setenta, con un quiosco en 9 de Julio y 25 de Mayo.","full":"Conocido como el Nene Pons, nació en Santiago del Estero a mediados de los años cincuenta, sobrino de doña Justina, de la familia Caro. Es vendedor de diarios, revistas y libros desde mediados de los setenta, cuando empezó a venderlos a escondidas en los colectivos, frente a la terminal: bajaba a La Banda a buscar el atado de periódicos al llegar el tren y volvía a la Capital con la bolsa de arpillera al hombro. Fueron años duros: la policía le secuestraba la mercadería y alguna vez terminó preso. Tozudo, a fines de esa década armó un quiosco cerca del centro, en 9 de Julio y 25 de Mayo, y casi cincuenta años después sigue en el mismo lugar. Lector antes que escritor, empujaba a sus primos a leer lo que vendía. Ceniza de carnaval conserva esa calle: la fiesta y la sombra de la rebelión de Chayanta de 1781, contadas con ritmo de copla y cortes de cámara. Es breve, musical y desconfía de las explicaciones."},
  "Celestina Paz": {"role":"Narrativa · ficción","bio":"Nacida en 1968 en Quimilí. Fue trabajadora social veinte años en parajes del monte santiagueño. Firma con seudónimo desde el principio.","full":"Nació en 1968 en Quimilí, en pleno monte santiagueño. Fue trabajadora social veinte años en parajes donde el Estado llegaba una vez por mes, y de ese oficio le quedó una forma de mirar: ver lo que una comunidad sabe de sí misma y no dice. El color de las cosas que duran retrata un pueblo que se vigila a sí mismo; Las Infernales vuelve al tiempo de las guerras de la Independencia desde protagonistas que la épica dejó afuera. Su escritura es económica, de moral ambigua, y no concede consuelo. Firma con seudónimo desde el principio y asegura que Celestina Paz es la que se atreve a escribir lo que la trabajadora social tenía que callar."},
  "María Ernestina Lazarte": {"role":"Narrativa · novela histórica","bio":"Nacida en 1952 en Villa Atamisqui. Genealogista y archivista de oficio, trabaja el reverso administrativo de la historia.","full":"Nació en 1952 en Villa Atamisqui. Es genealogista y archivista de oficio: pasó décadas entre libros parroquiales, padrones y registros civiles, buscando apellidos que el tiempo había partido en dos. Su obra trabaja el reverso administrativo de la historia: El Padrón de Mathala mira los cuerpos que el registro no logra contener; Las almas del monte sigue a quienes quisieron desenterrar el pasado del Chaco; El Agua y lo que no tiene Nombre lleva la pregunta al presente. Escribe con precisión de escribana y paciencia de rastreadora, y sostiene que cada nombre mal anotado es una novela que alguien dejó sin escribir."},
  "Omar Ruiz Capayán": {"role":"Contador público · novela histórica","bio":"Nacido en 1947 en un paraje de Copo, hijo y nieto de hacheros. Trabajó años en la proveeduría de un obraje. Los obrajes del Chaco santiagueño es su único libro.","full":"Nació en 1947 en un paraje de Copo, hijo y nieto de hacheros. Se hizo contador público estudiando de noche y trabajó años en la proveeduría de un obraje, donde aprendió cómo una deuda se hereda como un apellido. Los obrajes del Chaco santiagueño es su único libro y se lee casi como un libro de cuentas: columnas, saldos, vales, nombres que aparecen y desaparecen del debe. La explotación no se declama; se suma. Dice que la contabilidad es la forma más honesta de la crueldad, porque no necesita adjetivos."},
  "Santos Presto": {"role":"Narrador oral · novela","bio":"Nacido en 1963 en Sumamao. Fue durante años mayordomo de la fiesta de San Esteban. Aprendió a narrar escuchando a los viejos en la víspera.","full":"Nació en 1963 en Sumamao y fue durante años mayordomo de la fiesta de San Esteban, cada diciembre. Nunca estudió Letras: aprendió a narrar escuchando a los viejos en la víspera, cuando las historias se cuentan para que el santo no se enoje. La Fiesta es su libro, y respeta esa lógica: no avanza en línea recta sino por rondas, con voces que entran y salen del patio. Su prosa es oral, repetitiva a propósito, con fe y con duda a la vez. Vive en el pueblo, trabaja en un corralón de materiales y guarda los cuadernos en una caja de zapatos."},
  "Luis Omar Figueroa": {"role":"Escritor y cronista","bio":"Luis Omar Figueroa es un observador de las contradicciones humanas y de los mecanismos que atraviesan la vida social.","full":"Luis Omar Figueroa es un observador de las contradicciones humanas y de los mecanismos que atraviesan la vida social. Su mirada se detiene en los comportamientos, las ambiciones, las relaciones de poder y las pequeñas historias que, con el paso del tiempo, terminan revelando grandes verdades. Interesado en la historia y en sus zonas menos visibles, concibe la escritura como una forma de indagación sobre la condición humana. Su universo narrativo combina reflexión, memoria y observación crítica."},
  "Manuel Amenhotep": {"role":"Biblioteca Gnóstica · pensamiento espiritual","bio":"Bibliotecario de formación y autodidacta en lenguas semíticas. Dedicó décadas a las tradiciones etíopes y dirige la Biblioteca Gnóstica de la editorial.","full":"Se firma así desde los años noventa; su nombre de pila de entonces, dice, ya no le pertenece. Bibliotecario de formación y autodidacta en lenguas semíticas, dedicó décadas a las tradiciones etíopes y a los textos que las iglesias apartaron. Dirige la Biblioteca Gnóstica de la editorial, con ocho títulos, entre ellos La Gnosis de los Meqabyan, La Traición Sagrada, El Libro de los Jubileos y Los que Vigilaban. Su método es la narración poética fiel: no comenta el texto antiguo, lo vuelve a decir. Vive retirado, fuera del mapa de Santiago Profundo, aunque comparte con el resto del catálogo la misma pregunta sobre qué merece permanecer."}
};

const COLLECTIONS = [
  { name: 'Narrativa histórica',     blurb: 'Fundaciones, despojos y fronteras del Tucumán colonial y la Independencia.' },
  { name: 'Narrativa contemporánea', blurb: 'El monte, el agua y los pueblos de hoy.' },
  { name: 'Biblioteca Gnóstica',     blurb: 'Tradiciones etíopes, apócrifos y literatura sacra.' },
  { name: 'Trilogía Mineral',        blurb: 'Materia, tiempo y memoria en tres movimientos.' },
  { name: 'Ensayo y pensamiento',    blurb: 'Sociología, filosofía y cultura para pensar el presente.' }
];

/* Obras con página propia (/obra/<id>/). Lo escribe generar_obras.py: no editar a mano. */
const OBRAS_CON_PAGINA = ["lo-que-no-va"];
