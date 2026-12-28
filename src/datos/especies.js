/* Ficha de cada especie. dc: datos cortos; mas: curiosidades (la primera de la ficha es el dato que ya trae la lámina) */
export const FICHA = {
  oso: {
    dc: [
      ['Vive en', 'Los Andes, de Venezuela a Bolivia'],
      ['Tamaño', '1,5 a 2 m'],
      ['Estado', 'Vulnerable'],
    ],
    mas: [
      'Arma plataformas de ramas en lo alto de los árboles para comer y descansar.',
      'Casi toda su comida es vegetal: bromelias, frutos y palmas. De paso riega semillas y ayuda a renovar el bosque.',
      'Sale en la moneda de 50 pesos y es el oso que inspiró a Paddington.',
    ],
  },
  anturios: {
    dc: [
      ['Nativo de', 'Colombia y Ecuador'],
      ['Hoja roja', '8 a 15 cm'],
      ['Ojo', 'Es tóxico, no se come'],
    ],
    mas: [
      'Su nombre viene del griego y quiere decir «flor con cola», por la espiga que le sale del centro.',
      'El francés Édouard André lo recogió en los Andes en 1876. Al año siguiente ya había florecido en Europa.',
      'En la selva crece trepado en otros árboles. No les quita alimento, solo se apoya en ellos.',
    ],
  },
  orquidea: {
    dc: [
      ['Vive en', 'Los bosques andinos'],
      ['Solo crece en', 'Colombia'],
      ['También se llama', 'Flor de mayo'],
    ],
    mas: [
      'En su pétalo central, el labelo, mucha gente ve el amarillo, el azul y el rojo de la bandera. Fue una de las razones para proponerla como flor nacional en 1936.',
      'Se llama trianae por José Jerónimo Triana, un botánico bogotano del siglo XIX.',
      'En otros países le dicen orquídea de Navidad.',
    ],
  },
  colibri: {
    dc: [
      ['Vive en', 'Los Andes y sus páramos'],
      ['Tamaño', '13 a 14 cm'],
      ['Peso', '6 a 8 gramos'],
    ],
    mas: [
      'Cuando defiende su territorio abre unas plumas violetas a los lados de la cara, como si fueran orejas.',
      'No vive solo de néctar: también atrapa insectos en pleno vuelo.',
      'Se adapta a los jardines y parques de ciudades grandes, y canta sin parar para marcar su lugar.',
    ],
  },
  titi: {
    dc: [
      ['Solo vive en', 'El noroccidente de Colombia'],
      ['Peso', 'Menos de 500 gramos'],
      ['Estado', 'En peligro crítico'],
    ],
    mas: [
      'Es muy conversador: se le han contado más de 38 sonidos distintos.',
      'Lo más común es que nazcan gemelos.',
      'Es jardinero del bosque seco: riega semillas por donde pasa. En Colombia queda cerca del 8 % de ese bosque.',
    ],
  },
  frailejon: {
    dc: [
      ['Vive en', 'Los páramos'],
      ['Crece', '1 a 2,5 cm al año'],
      ['Puede vivir', 'Décadas, hasta un siglo'],
    ],
    mas: [
      'No bota las hojas muertas: las deja pegadas al tallo como un abrigo contra el frío.',
      'En Colombia hay cerca de cien especies de frailejón y más de la mitad está amenazada.',
      'Su nombre científico, Espeletia, viene del virrey José Manuel de Ezpeleta.',
    ],
  },
  chiguiro: {
    dc: [
      ['Vive en', 'Sabanas y orillas de ríos'],
      ['Largo', '1 a 1,3 m'],
      ['Peso', '35 a 66 kg'],
    ],
    mas: [
      'Tiene membranas entre los dedos y puede quedarse bajo el agua hasta cinco minutos.',
      'Los dientes le crecen toda la vida. Los va gastando de tanto masticar pasto.',
      'Cambia de nombre en cada país: chigüire en Venezuela, ronsoco en Perú y carpincho en Argentina.',
    ],
  },
  victoria: {
    dc: [
      ['Vive en', 'Remansos del Amazonas'],
      ['Hojas', 'Hasta 2,5 m de ancho'],
      ['Cada flor dura', 'Dos noches'],
    ],
    mas: [
      'La primera noche la flor huele a piña y se calienta sola, hasta 11 grados más que el aire, para atraer escarabajos.',
      'Luego se cierra y los deja adentro. Los suelta a la noche siguiente, cubiertos de polen.',
      'Por debajo la hoja tiene espinas y una red de nervios que atrapa aire. Por eso flota.',
    ],
  },
  iguana: {
    dc: [
      ['Vive en', 'Árboles cerca del agua'],
      ['Come', 'Hojas, flores y frutos'],
      ['Pone', 'Docenas de huevos'],
    ],
    mas: [
      'Tiene una especie de tercer ojo encima de la cabeza. No ve formas, pero siente la luz y las sombras de las aves que la acechan.',
      'Si la agarran de la cola puede soltarla y escapar. Después le vuelve a crecer.',
      'Las hembras cavan túneles para poner los huevos y, cuando faltan sitios, los comparten.',
    ],
  },
  cafe: {
    dc: [
      ['Viene de', 'Los bosques de Etiopía'],
      ['Se demora', 'Unos 9 meses en madurar'],
      ['Silvestre', 'Está en peligro'],
    ],
    mas: [
      'Sus flores blancas huelen parecido al jazmín y duran apenas unos días.',
      'No nació en Colombia: todavía crece silvestre en los bosques de montaña de Etiopía.',
      'Es hijo de un cruce natural entre otras dos especies de café.',
    ],
  },
  condor: {
    dc: [
      ['Vive en', 'Toda la cordillera de los Andes'],
      ['Peso', 'Hasta 15 kg'],
      ['Estado', 'Vulnerable'],
    ],
    mas: [
      'Un grupo de científicos siguió a uno que voló más de cinco horas y 172 kilómetros sin aletear ni una vez.',
      'Pone un solo huevo, más o menos cada dos años. Por eso le cuesta tanto recuperarse.',
      'Es carroñero: limpia la montaña y puede comer hasta 4 kilos en un día.',
    ],
  },
  mariposas: {
    dc: [
      ['Vive en', 'América tropical'],
      ['Alas abiertas', '7 a 10 cm'],
      ['Come', 'Néctar'],
    ],
    mas: [
      'La hembra es más grande que el macho y puede ser amarilla o casi blanca.',
      'Sus orugas comen hojas de casia, un pariente del fríjol con flores amarillas.',
      'Se junta con otras especies de mariposas en grupos grandes y apretados.',
    ],
  },
};

export const curiosidades = (L) => [L.fact, ...FICHA[L.key].mas];

/* de dónde es cada sello: segunda línea y explicación */
export const LUGAR = {
  oso: [
    'PARQUE NATURAL',
    'Chingaza es un parque natural de páramo, al oriente de Bogotá, donde vive el oso de anteojos.',
  ],
  anturios: ['DEPARTAMENTO', 'Nariño queda en el suroccidente, donde este anturio crece silvestre.'],
  orquidea: ['DEPARTAMENTO', 'El Huila es una de las tierras donde esta orquídea crece silvestre.'],
  colibri: ['QUINDÍO', 'Salento es un pueblo del Quindío, a la entrada del valle de Cocora.'],
  titi: [
    'BOLÍVAR Y SUCRE',
    'Los Montes de María quedan entre Bolívar y Sucre, y guardan bosque seco donde vive el tití.',
  ],
  frailejon: ['PÁRAMO', 'El Sumapaz, al sur de Bogotá, es un páramo inmenso lleno de frailejones.'],
  chiguiro: ['DEPARTAMENTO', 'Casanare queda en los Llanos Orientales, tierra de chigüiros.'],
  victoria: ['AMAZONAS', 'Leticia es la capital del Amazonas, a orillas del gran río.'],
  iguana: ['BOLÍVAR', 'Mompox es un pueblo de Bolívar, a orillas del Magdalena.'],
  cafe: ['DEPARTAMENTO', 'El Quindío es parte del Eje Cafetero.'],
  condor: ['PARQUE NATURAL', 'Puracé es un parque natural entre Cauca y Huila, con volcanes y cóndores.'],
  mariposas: ['MAGDALENA', 'Aracataca es el pueblo del Magdalena donde nació Gabriel García Márquez.'],
};
