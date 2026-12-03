/* =====================================================================
   datos.js — TODO el contenido del museo.
   Si quieres cambiar un texto, una pregunta o una respuesta, hazlo aquí.
   No necesitas tocar app.js.

   Cómo se escriben las preguntas:
     { id: 'clave-unica', texto: 'Pregunta', opciones: ['A','B','C'],
       correcta: 1,            // posición de la respuesta correcta (empieza en 0)
                               // o una lista [1,2] si hay varias válidas
       bien: 'Explicación cuando acierta',
       mal:  'Pista cuando se equivoca' }
   ===================================================================== */
window.MUSEO = {

  /* ---------- SALA 1: Bienvenida ---------- */
  bienvenida: '¡Bienvenidos al Museo Histórico Interactivo! Hoy dejarás de ser un simple visitante para convertirte en un detective de la historia. Tendrás que recorrer diferentes salas, descubrir personajes, investigar documentos y resolver desafíos para conocer uno de los acontecimientos más importantes de México: la Revolución Mexicana. ¿Estás listo para comenzar esta aventura?',

  intro: [
    'La Revolución Mexicana fue un movimiento armado y social que inició el 20 de noviembre de 1910. Surgió debido al descontento de diferentes sectores de la población ante la desigualdad social, la falta de democracia, las injusticias laborales y la concentración de tierras durante el gobierno de Porfirio Díaz.',
    'En este movimiento participaron campesinos, obreros, políticos, militares y diferentes grupos sociales que buscaban transformar las condiciones del país. Aunque no todos tenían los mismos objetivos, sus acciones provocaron importantes cambios políticos y sociales en México.'
  ],

  instrucciones: [
    'Recorre las 7 salas en orden. Usa el botón «Siguiente sala» o el menú 🗺️ Salas.',
    'En cada sala lee la información, escucha a los guías con el botón 🔊 Escuchar y resuelve la actividad.',
    'Si te equivocas, lee la pista y vuelve a intentarlo. Los puntos se ganan solo en el primer intento.',
    'En la Sala 3 ganarás pistas que se guardan en tu 📓 Libreta. ¡Te servirán en las misiones!',
    'La Sala 7 tiene 5 misiones. Cada misión completada da 20 puntos adicionales.',
    'Al final abre 🏅 Resultados para ver tu puntuación y tu reconocimiento.',
    'Puedes usar el museo solo, en pareja o en equipo: platiquen sus respuestas antes de elegir.'
  ],

  tablaPuntos: [
    ['Identificar correctamente un personaje', '10 puntos'],
    ['Relacionar un personaje con su aportación', '10 puntos'],
    ['Clasificar correctamente una causa', '10 puntos'],
    ['Ordenar un acontecimiento', '15 puntos'],
    ['Identificar un documento histórico', '10 puntos'],
    ['Completar una misión', '20 puntos adicionales']
  ],

  evaluacionInicial: [
    { id: 'i1', texto: '¿Has escuchado hablar de la Revolución Mexicana?', opciones: ['Sí', 'Un poco', 'No'] },
    { id: 'i2', texto: '¿Conoces a alguno de sus personajes?', opciones: ['Sí, a varios', 'A uno o dos', 'No'] },
    { id: 'i3', texto: '¿Sabes por qué comenzó?', opciones: ['Sí', 'Más o menos', 'No'] },
    { id: 'i4', texto: '¿Recuerdas en qué año inició?', opciones: ['1810', '1910', '1917', 'No lo recuerdo'] }
  ],

  salas: [
    { n: 1, icono: '🏛️', corto: 'Bienvenida', titulo: 'Bienvenidos al Museo de la Revolución Mexicana' },
    { n: 2, icono: '🔍', corto: 'Las causas', titulo: 'Las causas de la Revolución Mexicana' },
    { n: 3, icono: '🎖️', corto: 'Los personajes', titulo: 'Los personajes de la Revolución Mexicana' },
    { n: 4, icono: '📜', corto: 'Los documentos', titulo: 'Los documentos que hicieron historia' },
    { n: 5, icono: '🚂', corto: 'La línea del tiempo', titulo: 'La línea del tiempo: Un viaje por la Revolución' },
    { n: 6, icono: '⚖️', corto: 'Las consecuencias', titulo: 'Las consecuencias de la Revolución Mexicana' },
    { n: 7, icono: '🕵️', corto: 'Detectives', titulo: 'Detectives de la Revolución Mexicana' }
  ],

  /* ---------- Personajes (fichas y diálogos de los guías) ---------- */
  personajes: {
    diaz: {
      nombre: 'Porfirio Díaz', anios: '1830 – 1915', origen: 'Oaxaca',
      ficha: 'Fue presidente de México durante gran parte del Porfiriato. Su gobierno se caracterizó por el crecimiento económico y la modernización de algunas regiones, pero también por la desigualdad social, la concentración del poder y la falta de democracia. Su permanencia en el gobierno contribuyó al descontento que originó la Revolución Mexicana.',
      ideales: 'Buscaba «orden y progreso»: paz en el país, ferrocarriles, fábricas e inversión de otros países.',
      hechos: ['1876: llega a la presidencia.', '1910: se reelige una vez más.', '1911: renuncia y se va a vivir a Francia.'],
      dialogo: 'Gobierné México durante más de 30 años. En ese tiempo se construyeron miles de kilómetros de vías de ferrocarril y crecieron fábricas y ciudades. Yo pensaba que el país necesitaba orden para progresar. Pero, detective, observa con cuidado: ¿todas las personas recibieron los beneficios de ese progreso? ¿Podían elegir libremente a sus gobernantes?'
    },
    madero: {
      nombre: 'Francisco I. Madero', anios: '1873 – 1913', origen: 'Parras, Coahuila',
      ficha: 'Fue un político que se opuso a la reelección de Porfirio Díaz. Defendió el principio de sufragio efectivo y no reelección. En 1910 publicó el Plan de San Luis, mediante el cual convocó al pueblo mexicano a levantarse en armas el 20 de noviembre de ese año. Posteriormente llegó a la presidencia de México.',
      ideales: '«Sufragio efectivo, no reelección»: que se respete el voto y que nadie se quede siempre en el poder.',
      hechos: ['1910: es encarcelado durante las elecciones y después publica el Plan de San Luis.', '1911: llega a la presidencia.', '1913: es derrocado y asesinado durante un golpe de Estado.'],
      dialogo: 'Yo quería que las personas pudieran votar y que su voto se respetara. En 1910 me presenté como candidato, pero fui encarcelado durante las elecciones. Por eso escribí el Plan de San Luis y llamé al pueblo a levantarse el 20 de noviembre. Ahora te toca investigar: ¿qué problemas había en México que hicieron que tanta gente respondiera a ese llamado?'
    },
    zapata: {
      nombre: 'Emiliano Zapata', anios: '1879 – 1919', origen: 'Anenecuilco, Morelos',
      ficha: 'Fue uno de los principales líderes revolucionarios del sur de México. Defendió los derechos de los campesinos y exigió la devolución de las tierras que habían sido arrebatadas a diferentes comunidades. Su movimiento se identificó con el lema de Tierra y Libertad y con el Plan de Ayala.',
      ideales: '«Tierra y Libertad»: devolver la tierra a los pueblos y comunidades campesinas.',
      hechos: ['1910–1911: se une al movimiento en Morelos.', '1911: proclama el Plan de Ayala.', '1919: es asesinado en una emboscada en Chinameca, Morelos.'],
      dialogo: 'En mi pueblo, Anenecuilco, las familias campesinas perdieron sus tierras porque las haciendas se quedaron con ellas. Sin tierra, una familia del campo no tiene cómo vivir. Por eso pedimos «Tierra y Libertad» y escribimos el Plan de Ayala: queríamos que las tierras regresaran a los pueblos.'
    },
    villa: {
      nombre: 'Francisco Villa', anios: '1878 – 1923', origen: 'Durango (actuó sobre todo en Chihuahua)',
      ficha: 'Conocido como Pancho Villa, fue uno de los principales líderes revolucionarios del norte del país. Dirigió la División del Norte y participó en importantes enfrentamientos durante la Revolución Mexicana.',
      ideales: 'Luchó contra el gobierno de Díaz y después contra Victoriano Huerta; quería mejores condiciones para la gente pobre del norte.',
      hechos: ['1910–1911: participa en el levantamiento maderista en Chihuahua.', '1913–1914: dirige la División del Norte contra Victoriano Huerta.', '1914: participa en la toma de Zacatecas, una batalla muy importante.'],
      dialogo: 'En el norte de México se formó la División del Norte, un gran ejército que se movía en tren de una ciudad a otra. Los ferrocarriles que se construyeron en el Porfiriato ¡terminaron sirviendo a la Revolución! Mira las fichas de los personajes: cada uno luchó por razones diferentes.'
    },
    carranza: {
      nombre: 'Venustiano Carranza', anios: '1859 – 1920', origen: 'Cuatro Ciénegas, Coahuila',
      ficha: 'Fue un líder revolucionario que se opuso al gobierno de Victoriano Huerta. Encabezó el movimiento constitucionalista y promovió la creación de una nueva Constitución, promulgada el 5 de febrero de 1917.',
      ideales: 'Que el país se gobernara de acuerdo con una Constitución, es decir, con leyes por encima de cualquier gobernante.',
      hechos: ['1913: lanza el Plan de Guadalupe contra Victoriano Huerta.', '1917: se promulga la Constitución y llega a la presidencia.', '1920: pierde el poder tras el movimiento de Agua Prieta y muere ese mismo año.'],
      dialogo: 'Cuando Victoriano Huerta tomó el poder por la fuerza, encabecé el movimiento constitucionalista. Al terminar la lucha más intensa, se reunió en Querétaro un congreso que redactó una nueva Constitución. Se promulgó el 5 de febrero de 1917 y todavía hoy es la ley más importante de México.'
    }
  },

  /* Pistas que se ganan en la Sala 3 (una por respuesta correcta) */
  pistas: {
    's3-q1': 'Pista: «Tierra y Libertad» resumía lo que pedían los campesinos del sur.',
    's3-q2': 'Pista: el levantamiento armado comenzó el 20 de noviembre de 1910.',
    's3-q3': 'Pista: la División del Norte viajaba en tren por el norte del país.',
    's3-q4': 'Pista: la Constitución se promulgó en Querétaro el 5 de febrero de 1917.',
    's3-q5': 'Pista: el Porfiriato duró más de 30 años.'
  },

  /* ---------- SALA 2: Causas ---------- */
  porfiriato: [
    'Se le llama Porfiriato al periodo en que Porfirio Díaz gobernó México, en diferentes etapas, entre 1876 y 1911.',
    'Durante este periodo se construyeron ferrocarriles, se impulsó la industria y crecieron algunas ciudades. Sin embargo, los beneficios económicos no llegaron de la misma manera a toda la población.',
    'Por ejemplo, en 1906 los mineros de Cananea, en Sonora, hicieron una huelga porque cobraban menos que los trabajadores extranjeros por el mismo trabajo. En 1907 los obreros textiles de Río Blanco, en Veracruz, también protestaron por sus malas condiciones.'
  ],
  causas: {
    politicas: ['Porfirio Díaz permaneció durante muchos años en el poder.', 'Existían pocas oportunidades para una participación democrática.', 'Las elecciones no ofrecían condiciones de competencia justa.', 'Había inconformidad por la falta de libertades políticas.', 'Diferentes sectores de la población exigían cambios en el gobierno.'],
    economicas: ['La riqueza se encontraba concentrada en pocas manos.', 'Grandes extensiones de tierra estaban en posesión de hacendados.', 'Muchos campesinos no tenían tierras propias.', 'Los trabajadores enfrentaban condiciones laborales injustas.', 'Existían diferencias económicas importantes entre los grupos sociales.'],
    sociales: ['Había desigualdad entre los diferentes sectores de la población.', 'Los campesinos exigían recuperar sus tierras.', 'Los obreros buscaban mejores condiciones laborales.', 'Existían inconformidades por los abusos y las injusticias.', 'Diferentes comunidades buscaban mejores condiciones de vida.']
  },
  tiposCausa: ['Causa política', 'Causa económica', 'Causa social'],
  actCausas: [
    { id: 's2-c1', texto: 'Una comunidad campesina pierde sus tierras porque estas fueron incorporadas a una gran hacienda.', correcta: [1, 2],
      bien: '¡Muy bien! Esta situación representa una problemática económica y social, porque muestra la concentración de tierras y las dificultades que enfrentaban las comunidades campesinas.',
      mal: 'Piensa: ¿quién se quedó con la tierra y qué pasa con las familias que la pierden? Tiene que ver con la riqueza y con la vida de la comunidad.' },
    { id: 's2-c2', texto: 'Porfirio Díaz se reelige una y otra vez y permanece más de 30 años en la presidencia.', correcta: 0,
      bien: '¡Exacto! Es una causa política: tiene que ver con quién gobierna y cómo se elige a los gobernantes.',
      mal: 'Pregúntate: ¿esto trata del gobierno y de las elecciones, del dinero o de la vida de la comunidad?' },
    { id: 's2-c3', texto: 'En 1906, en Cananea, Sonora, los mineros mexicanos cobran menos que los extranjeros por hacer el mismo trabajo.', correcta: [1, 2],
      bien: '¡Correcto! Es una causa económica y social: los trabajadores enfrentaban condiciones laborales injustas y buscaban un trato igual.',
      mal: 'Fíjate en el salario y en el trato a los trabajadores. ¿Es un tema de gobierno o de trabajo y desigualdad?' },
    { id: 's2-c4', texto: 'Algunos periódicos que criticaban al gobierno son cerrados y sus periodistas encarcelados.', correcta: 0,
      bien: '¡Muy bien! Es una causa política: había inconformidad por la falta de libertades políticas, como la de expresar opiniones.',
      mal: 'Piensa en la libertad de opinar sobre el gobierno. ¿A qué tipo de causa pertenece?' },
    { id: 's2-c5', texto: 'En las haciendas, los peones compran en la «tienda de raya» y acumulan deudas que pasan de padres a hijos.', correcta: [2, 1],
      bien: '¡Correcto! Es una causa social (y también económica): muestra los abusos y las injusticias que vivían muchas familias trabajadoras.',
      mal: 'Las deudas que pasaban de padres a hijos eran un abuso contra las familias. ¿Qué tipo de causa es?' },
    { id: 's2-c6', texto: 'En 1910, Francisco I. Madero es encarcelado antes de las elecciones en las que competía contra Díaz.', correcta: 0,
      bien: '¡Excelente! Es una causa política: las elecciones no ofrecían condiciones de competencia justa.',
      mal: 'Esto ocurrió durante unas elecciones. ¿Qué tipo de causa tiene que ver con elegir gobernantes?' }
  ],

  /* ---------- SALA 3: Personajes ---------- */
  nombresPersonajes: ['Porfirio Díaz', 'Francisco I. Madero', 'Emiliano Zapata', 'Francisco Villa', 'Venustiano Carranza'],
  actQuien: [
    { id: 's3-q1', texto: 'Defendió los derechos de los campesinos y la restitución de tierras.', correcta: 2, bien: 'Emiliano Zapata luchó para que las tierras regresaran a los pueblos campesinos.', mal: 'Busca al líder del sur cuyo lema era «Tierra y Libertad».' },
    { id: 's3-q2', texto: 'Publicó el Plan de San Luis.', correcta: 1, bien: 'Francisco I. Madero publicó el Plan de San Luis y convocó al levantamiento del 20 de noviembre de 1910.', mal: 'Es el político que pedía «Sufragio efectivo, no reelección».' },
    { id: 's3-q3', texto: 'Dirigió la División del Norte.', correcta: 3, bien: 'Francisco Villa, «Pancho Villa», dirigió la División del Norte.', mal: 'Busca al líder revolucionario del norte del país.' },
    { id: 's3-q4', texto: 'Impulsó la Constitución de 1917.', correcta: 4, bien: 'Venustiano Carranza encabezó el movimiento constitucionalista y promovió la Constitución de 1917.', mal: 'Es quien encabezó el movimiento «constitucionalista».' },
    { id: 's3-q5', texto: 'Gobernó México durante el Porfiriato.', correcta: 0, bien: 'Porfirio Díaz gobernó durante el Porfiriato; ¡el periodo lleva su nombre!', mal: 'El nombre del periodo te da la respuesta: Porfiri-ato.' }
  ],
  /* Puntos del mapa (imagenes/mapa-mexico.webp, 1604 × 981 píxeles).
     x, y = posición en píxeles sobre la imagen: x crece hacia la derecha, y hacia abajo. */
  mapa: [
    /* Cada punto: posición en la imagen (x, y), lugar, resumen corto (que),
       síntesis que aparece al pasar el cursor o tocar el punto, y el personaje
       principal (quien = id de su foto; rol = cómo participó).
       Datos tomados de las fuentes de «fuentes» (ver «fuente»). */
    { x: 445, y: 140, lugar: 'Agua Prieta, Sonora', que: 'Movimiento de Agua Prieta (1920)', anio: '1920',
      quien: 'calles', nombre: 'Plutarco Elías Calles', rol: 'Firmó el Plan de Agua Prieta',
      sintesis: 'El 23 de abril de 1920, en esta ciudad fronteriza de Sonora, un grupo de revolucionarios sonorenses —Plutarco Elías Calles, Adolfo de la Huerta y Álvaro Obregón— proclamó el Plan de Agua Prieta, con el que desconocieron al presidente Venustiano Carranza. Carranza perdió el poder y murió ese mismo año.',
      fuente: 'scjn-aguaprieta' },
    { x: 580, y: 315, lugar: 'Chihuahua', que: 'Francisco Villa y la División del Norte', anio: '1910 – 1914',
      quien: 'villa', nombre: 'Francisco Villa', rol: 'Jefe de la División del Norte',
      sintesis: 'En 1910 Francisco Villa se unió al movimiento de Madero. En mayo de 1911, sus tropas y las de Pascual Orozco vencieron al ejército porfirista en Ciudad Juárez, lo que llevó a la renuncia de Porfirio Díaz. Después, con la División del Norte, luchó contra Victoriano Huerta y tomó Zacatecas el 23 de junio de 1914.',
      fuente: 'cndh-villa' },
    { x: 725, y: 372, lugar: 'Cuatro Ciénegas, Coahuila', que: 'Lugar de nacimiento de Venustiano Carranza', anio: '1859',
      quien: 'carranza', nombre: 'Venustiano Carranza', rol: 'Primer Jefe del Ejército Constitucionalista',
      sintesis: 'Venustiano Carranza nació aquí el 29 de diciembre de 1859. Fue gobernador de Coahuila. Cuando Victoriano Huerta tomó el poder y asesinaron a Madero, Carranza proclamó el Plan de Guadalupe (26 de marzo de 1913) y encabezó al Ejército Constitucionalista.',
      fuente: 'cndh-carranza' },
    { x: 742, y: 428, lugar: 'Parras, Coahuila', que: 'Lugar de nacimiento de Francisco I. Madero', anio: '1873',
      quien: 'madero', nombre: 'Francisco I. Madero', rol: 'Iniciador de la Revolución',
      sintesis: 'Francisco I. Madero nació el 30 de octubre de 1873 en la hacienda El Rosario, en Parras. En 1908 escribió el libro «La sucesión presidencial en 1910» y se convirtió en el candidato que se opuso a la reelección de Porfirio Díaz, con el lema «Sufragio efectivo. No reelección».',
      fuente: 'cndh-madero' },
    { x: 770, y: 592, lugar: 'San Luis Potosí', que: 'El Plan de San Luis lleva el nombre de esta ciudad', anio: '1910',
      quien: 'madero', nombre: 'Francisco I. Madero', rol: 'Autor del Plan de San Luis',
      sintesis: 'En 1910 Madero fue detenido y luego liberado con la condición de quedarse en San Luis Potosí. Escapó a San Antonio, Texas, y desde ahí publicó el Plan de San Luis (fechado el 5 de octubre de 1910), que llamó al pueblo a levantarse en armas el 20 de noviembre.',
      fuente: 'cndh-sanluis' },
    { x: 838, y: 655, lugar: 'Querétaro', que: 'Promulgación de la Constitución (1917)', anio: '1916 – 1917',
      quien: 'carranza', nombre: 'Venustiano Carranza', rol: 'Promulgó la Constitución de 1917',
      sintesis: 'Carranza convocó al Congreso Constituyente, que se reunió en Querétaro desde el 1 de diciembre de 1916. Ahí se redactó la nueva Constitución, que Carranza promulgó el 5 de febrero de 1917. Fue la primera en incluir derechos sociales: educación (art. 3.º), tierra (art. 27) y trabajo (art. 123).',
      fuente: 'cndh-constitucion' },
    { x: 872, y: 722, lugar: 'Ciudad de México', que: 'Sede del gobierno de Porfirio Díaz', anio: '1876 – 1911',
      quien: 'diaz', nombre: 'Porfirio Díaz', rol: 'Presidente durante más de 30 años',
      sintesis: 'Desde la capital, Porfirio Díaz gobernó México más de 30 años (de 1876 a 1880 y de nuevo de 1884 a 1911) y se reeligió varias veces. Una pequeña élite se enriqueció, mientras la mayoría de la población vivía en la pobreza y sin libertades democráticas. Renunció el 25 de mayo de 1911 y se fue a vivir a París.',
      fuente: 'cndh-20nov' },
    { x: 905, y: 768, lugar: 'Morelos', que: 'Emiliano Zapata y el Ejército Libertador del Sur', anio: '1911 – 1919',
      quien: 'zapata', nombre: 'Emiliano Zapata', rol: 'Líder del Ejército Libertador del Sur',
      sintesis: 'Emiliano Zapata nació en Anenecuilco, Morelos, en 1879. Encabezó a los campesinos que exigían que les devolvieran sus tierras, con la consigna «Tierra y Libertad». En 1911 proclamó el Plan de Ayala. Murió en una emboscada en la Hacienda de Chinameca, Morelos, el 10 de abril de 1919.',
      fuente: 'cndh-zapata' }
  ],

  /* ---------- SALA 4: Documentos ---------- */
  documentos: [
    { id: 'sanluis', nombre: 'Plan de San Luis', anio: '1910', autor: 'Francisco I. Madero',
      contenido: 'Fue un documento elaborado por Francisco I. Madero. En él desconocía la reelección de Porfirio Díaz y convocaba al pueblo mexicano a levantarse en armas el 20 de noviembre de 1910. También proponía realizar nuevas elecciones y abordaba la problemática relacionada con las tierras.',
      importancia: 'Marcó el inicio de la Revolución: fijó la fecha del levantamiento.',
      fragmento: 'Se desconoce la reelección del general Díaz. Se invita al pueblo a tomar las armas el domingo 20 de noviembre, desde las seis de la tarde en adelante. Sufragio efectivo, no reelección.' },
    { id: 'ayala', nombre: 'Plan de Ayala', anio: '1911', autor: 'Emiliano Zapata y sus seguidores',
      contenido: 'Fue proclamado por Emiliano Zapata y sus seguidores. En este documento expresaban su inconformidad con el gobierno de Francisco I. Madero y defendían la restitución de tierras a los pueblos y comunidades campesinas.',
      importancia: 'Puso en el centro la lucha por la tierra de los pueblos campesinos.',
      fragmento: 'Los terrenos, montes y aguas que los hacendados quitaron a los pueblos deberán regresar a sus dueños, los pueblos y ciudadanos que tengan los títulos de esas propiedades.' },
    { id: 'constitucion', nombre: 'Constitución Política de 1917', anio: '1917', autor: 'Congreso Constituyente reunido en Querétaro, durante el gobierno de Venustiano Carranza',
      contenido: 'Fue promulgada el 5 de febrero de 1917 durante el gobierno de Venustiano Carranza. Incorporó importantes derechos sociales y estableció principios relacionados con la educación, la propiedad de la tierra y los derechos laborales.',
      importancia: 'Sigue vigente: es la ley más importante de México hasta hoy (con muchas reformas).',
      fragmento: 'Artículo 3.º: sobre la educación. Artículo 27: sobre la propiedad de la tierra y las aguas. Artículo 123: sobre el trabajo, por ejemplo, una jornada máxima de ocho horas.' }
  ],
  actDocs: [
    { id: 's4-p1', texto: '¿Quién elaboró el Plan de San Luis?', opciones: ['Emiliano Zapata', 'Francisco I. Madero', 'Venustiano Carranza', 'Porfirio Díaz'], correcta: 1, bien: 'Francisco I. Madero elaboró el Plan de San Luis.', mal: 'Revisa el documento con el lema «Sufragio efectivo, no reelección».' },
    { id: 's4-p2', texto: '¿En qué año se publicó el Plan de San Luis?', opciones: ['1876', '1910', '1917', '1920'], correcta: 1, bien: 'Se publicó en 1910, el mismo año en que empezó la Revolución.', mal: 'El plan llamó a levantarse en armas ese mismo año, el 20 de noviembre.' },
    { id: 's4-p3', texto: '¿Qué proponía el Plan de Ayala?', opciones: ['Que Porfirio Díaz siguiera gobernando', 'Construir más ferrocarriles', 'Devolver las tierras a los pueblos y comunidades campesinas', 'Cambiar la capital del país'], correcta: 2, bien: 'El Plan de Ayala defendía la restitución de tierras a los pueblos campesinos.', mal: 'Recuerda el lema «Tierra y Libertad».' },
    { id: 's4-p4', texto: '¿Por qué fue importante la Constitución de 1917?', opciones: ['Porque incorporó derechos sociales sobre educación, tierra y trabajo', 'Porque devolvió el poder a Porfirio Díaz', 'Porque prohibió las elecciones', 'Porque solo hablaba de ferrocarriles'], correcta: 0, bien: 'Incorporó derechos sociales: educación (art. 3.º), tierra (art. 27) y trabajo (art. 123).', mal: 'Mira el fragmento: habla de educación, tierra y trabajo.' },
    { id: 's4-p5', texto: '¿Qué podemos conocer del pasado mediante los documentos históricos?', opciones: ['Lo que pasará en el futuro', 'Lo que pensaban, pedían y decidían las personas de esa época', 'Nada, porque son muy antiguos', 'Solo las fechas de cumpleaños'], correcta: 1, bien: 'Las fuentes históricas nos permiten reconstruir lo que pensaban, pedían y decidían las personas.', mal: '¿Para qué crees que los historiadores leen documentos antiguos?' }
  ],
  nombresDocumentos: ['Plan de San Luis', 'Plan de Ayala', 'Constitución de 1917'],
  actRelacionaDocs: [
    { id: 's4-r1', texto: 'Su autor fue Francisco I. Madero.', correcta: 0, bien: 'Madero escribió el Plan de San Luis.', mal: 'Piensa en el documento de 1910.' },
    { id: 's4-r2', texto: 'Lo proclamaron Emiliano Zapata y sus seguidores.', correcta: 1, bien: 'El Plan de Ayala es zapatista.', mal: 'Busca el documento campesino del sur.' },
    { id: 's4-r3', texto: 'Se promulgó durante el gobierno de Venustiano Carranza.', correcta: 2, bien: 'La Constitución se promulgó en 1917, con Carranza.', mal: 'Carranza encabezó el movimiento constitucionalista…' },
    { id: 's4-r4', texto: 'Propósito: convocar a levantarse en armas el 20 de noviembre de 1910.', correcta: 0, bien: 'Ese fue el propósito del Plan de San Luis.', mal: 'Este documento dio inicio a la Revolución.' },
    { id: 's4-r5', texto: 'Propósito: que las tierras regresaran a los pueblos campesinos.', correcta: 1, bien: 'Ese era el propósito del Plan de Ayala.', mal: 'Recuerda «Tierra y Libertad».' },
    { id: 's4-r6', texto: 'Propósito: reconocer derechos sobre educación, tierra y trabajo.', correcta: 2, bien: 'Esos derechos están en la Constitución de 1917.', mal: 'Piensa en los artículos 3.º, 27 y 123.' }
  ],

  /* ---------- SALA 5: Línea del tiempo ---------- */
  lineaTiempo: [
    { id: 'e1876', fecha: '1876', texto: 'Inicio del largo periodo de gobierno de Porfirio Díaz.', explica: 'Porfirio Díaz llegó a la presidencia en 1876. Gobernó hasta 1911, con un breve intervalo (1880–1884) en que gobernó Manuel González.' },
    { id: 'e1910a', fecha: '1910', texto: 'Francisco I. Madero publica el Plan de San Luis.', explica: 'Madero fue encarcelado durante las elecciones de 1910. Al quedar libre escapó y publicó el Plan de San Luis, fechado el 5 de octubre de 1910.' },
    { id: 'e1910b', fecha: '20 de noviembre de 1910', texto: 'Inicio del levantamiento armado revolucionario.', explica: 'Ese día, como pedía el Plan de San Luis, comenzaron los levantamientos. En el norte, sobre todo en Chihuahua, el movimiento creció rápidamente.' },
    { id: 'e1911a', fecha: '1911', texto: 'Porfirio Díaz renuncia a la presidencia.', explica: 'En mayo de 1911, después de que los revolucionarios tomaron Ciudad Juárez, Díaz renunció y se fue a Francia. Ese año Madero ganó las elecciones.' },
    { id: 'e1911b', fecha: '1911', texto: 'Emiliano Zapata proclama el Plan de Ayala.', explica: 'En noviembre de 1911, Zapata y sus seguidores desconocieron a Madero porque no se estaban devolviendo las tierras a los pueblos.' },
    { id: 'e1913', fecha: '1913', texto: 'Golpe de Estado contra Francisco I. Madero y asesinato del presidente y José María Pino Suárez.', explica: 'En febrero de 1913, Victoriano Huerta tomó el poder por la fuerza. El presidente Madero y el vicepresidente Pino Suárez fueron asesinados. Carranza se levantó contra Huerta.' },
    { id: 'e1914', fecha: '1914', texto: 'Derrota del gobierno de Victoriano Huerta.', explica: 'Constitucionalistas, villistas y zapatistas derrotaron a Huerta, que renunció en julio de 1914. Después, los grupos revolucionarios se enfrentaron entre sí porque no buscaban lo mismo.' },
    { id: 'e1917', fecha: '1917', texto: 'Promulgación de la Constitución Política de los Estados Unidos Mexicanos.', explica: 'El 5 de febrero de 1917, en Querétaro, se promulgó la nueva Constitución con derechos sobre educación, tierra y trabajo.' },
    { id: 'e1920', fecha: '1920', texto: 'Movimiento de Agua Prieta y caída del gobierno de Venustiano Carranza.', explica: 'En Agua Prieta, Sonora, un grupo de líderes sonorenses desconoció a Carranza, quien perdió el poder y murió ese año. Muchos historiadores consideran 1920 como el final de la etapa armada.' }
  ],
  ordenSala5: ['e1876', 'e1910a', 'e1910b', 'e1911a', 'e1913', 'e1917'],

  /* ---------- SALA 6: Consecuencias ---------- */
  consecuencias: [
    ['🏛️', 'Fin del gobierno de Porfirio Díaz.'],
    ['🗳️', 'Transformaciones en la organización política de México.'],
    ['📜', 'Promulgación de la Constitución de 1917.'],
    ['🛠️', 'Reconocimiento de derechos laborales.'],
    ['📚', 'Establecimiento de principios relacionados con la educación.'],
    ['🌽', 'Nuevas disposiciones sobre la propiedad de la tierra.'],
    ['👥', 'Mayor reconocimiento de las demandas de diferentes sectores sociales.'],
    ['🤝', 'Cambios en la relación entre el gobierno y la población.']
  ],
  continuidades: 'Los cambios no llegaron de un día para otro. El reparto de tierras fue lento: el mayor reparto ocurrió hasta la década de 1930. Muchas comunidades siguieron viviendo en pobreza y la desigualdad no desapareció. Por eso decimos que en la historia hay cambios, pero también continuidades: cosas que permanecen.',
  actAntesDespues: [
    { id: 's6-a1', texto: 'Un mismo presidente gobierna durante más de 30 años.', correcta: 0, bien: 'Así era durante el Porfiriato.', mal: '¿Esto describe el gobierno de Porfirio Díaz o lo que vino después?' },
    { id: 's6-a2', texto: 'La Constitución establece principios sobre la educación (artículo 3.º).', correcta: 1, bien: 'La Constitución de 1917 es un cambio que surgió de la Revolución.', mal: 'La Constitución es de 1917. ¿Antes o después?' },
    { id: 's6-a3', texto: 'Muchos peones trabajan jornadas muy largas, sin derechos laborales.', correcta: 0, bien: 'Esa era la situación de muchos trabajadores antes de la Revolución.', mal: 'Los derechos laborales se reconocieron en 1917. Entonces, esto es…' },
    { id: 's6-a4', texto: 'Se reconoce la jornada máxima de ocho horas y otros derechos de los trabajadores (artículo 123).', correcta: 1, bien: 'Es un cambio: el artículo 123 de la Constitución de 1917.', mal: 'Piensa en el artículo 123 de la Constitución.' },
    { id: 's6-a5', texto: 'Grandes extensiones de tierra pertenecen a unos cuantos hacendados.', correcta: 0, bien: 'Así era la concentración de tierras en el Porfiriato.', mal: 'Recuerda las causas económicas de la Sala 2.' },
    { id: 's6-a6', texto: 'Se establecen reglas para que pueblos y comunidades reciban tierras (artículo 27).', correcta: 1, bien: 'El artículo 27 abrió el camino al reparto de tierras, aunque fue lento.', mal: 'Piensa en el artículo 27 y en la demanda de Zapata.' }
  ],
  reflexConsecuencias: [
    { id: 'rc1', texto: '¿Qué diferencias existían entre la vida de los campesinos antes y después de la Revolución?' },
    { id: 'rc2', texto: '¿Por qué fue importante reconocer los derechos de los trabajadores?' },
    { id: 'rc3', texto: '¿Qué importancia tiene actualmente la Constitución de 1917?' },
    { id: 'rc4', texto: '¿Consideras que todos los problemas sociales desaparecieron después de la Revolución? ¿Por qué?' }
  ],

  /* ---------- SALA 7: Misiones ---------- */
  misiones: [
    { id: 'm1', titulo: 'Misión 1. Identifica al personaje', instruccion: 'Observa cada retrato del museo y lee la pista. Elige el nombre del personaje.' },
    { id: 'm2', titulo: 'Misión 2. Descubre las causas', instruccion: 'Clasifica cada situación del Porfiriato como causa política, económica o social.' },
    { id: 'm3', titulo: 'Misión 3. Ordena los acontecimientos', instruccion: 'Ordena las tarjetas del más antiguo (arriba) al más reciente (abajo).' },
    { id: 'm4', titulo: 'Misión 4. Encuentra el documento histórico', instruccion: 'Lee la descripción y elige de qué documento se trata.' },
    { id: 'm5', titulo: 'Misión 5. Resuelve la trivia histórica', instruccion: 'Contesta las preguntas sobre todo lo que aprendiste en el recorrido.' }
  ],
  m1: [
    { id: 'm1-1', retrato: 'zapata', texto: 'Pista: usa un sombrero de ala muy ancha y luchó por «Tierra y Libertad».', opciones: ['Emiliano Zapata', 'Venustiano Carranza', 'Porfirio Díaz', 'Francisco I. Madero'], correcta: 0, bien: '¡Es Emiliano Zapata, líder del sur!', mal: 'Recuerda quién defendía a los campesinos del sur.' },
    { id: 'm1-2', retrato: 'carranza', texto: 'Pista: tiene barba larga y blanca, usa anteojos y encabezó el movimiento constitucionalista.', opciones: ['Francisco Villa', 'Venustiano Carranza', 'Emiliano Zapata', 'Porfirio Díaz'], correcta: 1, bien: '¡Es Venustiano Carranza!', mal: '¿Quién impulsó la Constitución de 1917?' },
    { id: 'm1-3', retrato: 'diaz', texto: 'Pista: usa uniforme militar con medallas y gobernó más de 30 años.', opciones: ['Francisco I. Madero', 'Francisco Villa', 'Porfirio Díaz', 'Venustiano Carranza'], correcta: 2, bien: '¡Es Porfirio Díaz!', mal: 'Piensa en quién gobernó durante el Porfiriato.' },
    { id: 'm1-4', retrato: 'villa', texto: 'Pista: lleva cananas (cinturones de cartuchos) cruzadas y dirigió un gran ejército del norte.', opciones: ['Emiliano Zapata', 'Porfirio Díaz', 'Venustiano Carranza', 'Francisco Villa'], correcta: 3, bien: '¡Es Francisco Villa, de la División del Norte!', mal: '¿Quién dirigió la División del Norte?' },
    { id: 'm1-5', retrato: 'madero', texto: 'Pista: tiene barba corta y puntiaguda, viste traje y moño, y pedía «Sufragio efectivo, no reelección».', opciones: ['Francisco I. Madero', 'Emiliano Zapata', 'Francisco Villa', 'Porfirio Díaz'], correcta: 0, bien: '¡Es Francisco I. Madero!', mal: '¿Quién escribió el Plan de San Luis?' }
  ],
  m2: [
    { id: 'm2-1', texto: 'Las personas no pueden elegir libremente a sus gobernantes porque las elecciones no son justas.', correcta: 0, bien: 'Causa política: falta de democracia.', mal: '¿Trata del gobierno y las elecciones?' },
    { id: 'm2-2', texto: 'Unas cuantas familias son dueñas de enormes haciendas, mientras muchos campesinos no tienen tierra propia.', correcta: [1, 2], bien: 'Causa económica (y social): la riqueza y la tierra estaban concentradas en pocas manos.', mal: 'Fíjate en quién tiene la riqueza y la tierra.' },
    { id: 'm2-3', texto: 'Mientras un grupo pequeño vive con lujos, muchas familias del campo y de la ciudad viven con grandes carencias.', correcta: [2, 1], bien: 'Causa social: había desigualdad entre los sectores de la población.', mal: 'Trata de cómo vivían los distintos grupos de la sociedad.' },
    { id: 'm2-4', texto: 'En 1907, los obreros textiles de Río Blanco, Veracruz, protestan para exigir mejores condiciones de trabajo.', correcta: [2, 1], bien: 'Causa social (y económica): los obreros buscaban mejores condiciones laborales.', mal: 'Piensa en lo que buscaban los obreros.' },
    { id: 'm2-5', texto: 'Muchas personas están inconformes porque no hay libertad para criticar al gobierno.', correcta: 0, bien: 'Causa política: falta de libertades políticas.', mal: 'La libertad de opinar sobre el gobierno es un tema…' }
  ],
  ordenM3: ['e1910b', 'e1911b', 'e1914', 'e1917', 'e1920'],
  m4: [
    { id: 'm4-1', texto: 'Convocó al pueblo a levantarse en armas el 20 de noviembre de 1910.', correcta: 0, bien: 'Es el Plan de San Luis.', mal: 'Lo escribió Madero.' },
    { id: 'm4-2', texto: 'Exigía que las tierras regresaran a los pueblos campesinos y expresaba inconformidad con el gobierno de Madero.', correcta: 1, bien: 'Es el Plan de Ayala.', mal: 'Lo proclamó Zapata.' },
    { id: 'm4-3', texto: 'Se promulgó el 5 de febrero de 1917 e incluye derechos sobre educación, tierra y trabajo.', correcta: 2, bien: 'Es la Constitución de 1917.', mal: 'Mira la fecha: 1917.' },
    { id: 'm4-4', texto: 'Terminaba con el lema «Sufragio efectivo, no reelección».', correcta: 0, bien: 'Es el Plan de San Luis, de Francisco I. Madero.', mal: 'Ese era el lema de Madero.' }
  ],
  m5: [
    { id: 'm5-1', texto: '¿Qué acontecimiento marcó el inicio de la Revolución Mexicana?', opciones: ['La promulgación de la Constitución de 1917.', 'El levantamiento armado convocado por Francisco I. Madero.', 'La llegada de Venustiano Carranza a la presidencia.', 'La proclamación del Plan de Ayala.'], correcta: 1,
      bien: '¡Excelente! Francisco I. Madero convocó al pueblo mexicano a levantarse en armas el 20 de noviembre de 1910 mediante el Plan de San Luis.',
      mal: 'No te preocupes, detective. Revisa nuevamente las pistas del museo. Recuerda que el Plan de San Luis fue el documento que convocó al levantamiento armado.' },
    { id: 'm5-2', texto: '¿Quién gobernaba México cuando comenzó la Revolución?', opciones: ['Venustiano Carranza', 'Porfirio Díaz', 'Emiliano Zapata', 'Victoriano Huerta'], correcta: 1, bien: 'Porfirio Díaz gobernaba desde hacía más de 30 años.', mal: 'Revisa la línea del tiempo: ¿quién gobernó de 1876 a 1911?' },
    { id: 'm5-3', texto: '¿Qué lema se asocia con el movimiento de Emiliano Zapata?', opciones: ['Orden y progreso', 'Sufragio efectivo, no reelección', 'Tierra y Libertad', 'Viva el ferrocarril'], correcta: 2, bien: '«Tierra y Libertad» resumía la lucha campesina del sur.', mal: 'Revisa tu libreta de pistas.' },
    { id: 'm5-4', texto: '¿En qué ciudad se promulgó la Constitución de 1917?', opciones: ['Querétaro', 'Monterrey', 'Hermosillo', 'Mérida'], correcta: 0, bien: 'Se promulgó en Querétaro, el 5 de febrero de 1917.', mal: 'Revisa tu libreta de pistas o el mapa de la Sala 3.' },
    { id: 'm5-5', texto: '¿En qué estado ocurrió el movimiento de Agua Prieta (1920)?', opciones: ['Morelos', 'Sonora', 'Chihuahua', 'Oaxaca'], correcta: 1, bien: 'Agua Prieta está en Sonora, en la frontera norte.', mal: 'Busca Agua Prieta en el mapa de la Sala 3.' },
    { id: 'm5-6', texto: '¿Todos los grupos revolucionarios buscaban exactamente lo mismo?', opciones: ['Sí, todos querían lo mismo', 'No: unos pedían democracia, otros tierra o derechos laborales', 'No participó ningún grupo', 'Solo buscaban construir ferrocarriles'], correcta: 1, bien: 'Exacto: por eso, después de derrotar a Huerta, los grupos se enfrentaron entre sí.', mal: 'Compara a Madero (elecciones) con Zapata (tierra).' },
    { id: 'm5-7', texto: 'Después de la Revolución, ¿desaparecieron todos los problemas sociales?', opciones: ['Sí, todos de inmediato', 'No: hubo cambios importantes, pero varios problemas continuaron', 'La Revolución no cambió nada', 'Sí, en 1911'], correcta: 1, bien: 'Muy bien pensado: hubo cambios, pero también continuidades, como la desigualdad.', mal: 'Recuerda «cambios y continuidades» en la Sala 6.' }
  ],
  reflexFinal: [
    { id: 'rf1', texto: '¿Por qué consideras que comenzó la Revolución Mexicana?' },
    { id: 'rf2', texto: '¿Qué personaje defendía las demandas de los campesinos?' },
    { id: 'rf3', texto: '¿Qué cambios importantes surgieron después de este movimiento?' },
    { id: 'rf4', texto: '¿Por qué es importante conocer los documentos históricos?' },
    { id: 'rf5', texto: '¿Qué relación encuentras entre la Constitución de 1917 y los derechos que tenemos actualmente?' }
  ],

  /* ---------- Resultados ---------- */
  mensajesFinal: [
    { min: 90, texto: '¡Felicidades! Eres un gran detective de la historia. Has demostrado un excelente conocimiento de la Revolución Mexicana.', insignia: 'Gran detective de la historia' },
    { min: 70, texto: '¡Muy buen trabajo! Has aprendido bastante. Continúa investigando y descubriendo nuevos acontecimientos.', insignia: 'Detective investigador' },
    { min: 50, texto: '¡Vas por buen camino! Te invitamos a recorrer nuevamente algunas salas para fortalecer tus conocimientos.', insignia: 'Detective en formación' },
    { min: 0, texto: '¡No te desanimes! Todo gran investigador necesita seguir aprendiendo. Regresa al museo, revisa las pistas y vuelve a intentarlo.', insignia: 'Aprendiz de detective' }
  ],

  /* ---------- Créditos de las fotografías (Wikimedia Commons) ---------- */
  creditos: [
    { quien: 'Porfirio Díaz', autor: 'Autor desconocido', fuente: 'The World\'s Work (1901)', licencia: 'Dominio público', url: 'https://commons.wikimedia.org/wiki/File:Portrait_of_Porfirio_D%C3%ADaz.jpg' },
    { quien: 'Francisco I. Madero', autor: 'Instituto Nacional de Antropología e Historia (INAH), Mediateca', fuente: 'mediateca.inah.gob.mx', licencia: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Francisco_I._Madero,_retrato.png' },
    { quien: 'Emiliano Zapata', autor: 'Autor desconocido', fuente: 'Obra derivada de «116.- MIX-3.2.56.0001 - Emiliano Zapata.tif»', licencia: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Emiliano_Zapata.jpg' },
    { quien: 'Francisco Villa', autor: 'Autor desconocido', fuente: 'The World\'s Work (1914)', licencia: 'Dominio público', url: 'https://commons.wikimedia.org/wiki/File:Portrait_of_%22Pancho%22_Villa.jpg' },
    { quien: 'Venustiano Carranza', autor: 'Harris & Ewing', fuente: 'The World\'s Work (1915)', licencia: 'Dominio público', url: 'https://commons.wikimedia.org/wiki/File:Portrait_of_Venustiano_Carranza.jpg' },
    // Foto tomada de Alternopedia (wiki de Fandom), que NO es el origen de la foto.
    // Si se encuentra el archivo original (autor y licencia), cambiar estos datos.
    { quien: 'Plutarco Elías Calles', autor: 'Autor desconocido (retrato de época)', fuente: 'Imagen consultada en Alternopedia (Fandom); origen original sin confirmar', licencia: 'Sin confirmar; uso educativo sin fines de lucro', url: 'https://alternopedia.fandom.com/es/wiki/Plutarco_El%C3%ADas_Calles' }
  ],

  /* ---------- Fuentes consultadas (formato APA 7) ----------
     Todas se revisaron el 3 de diciembre de 2026: el enlace abre y el documento
     respalda los datos anotados en «respalda». Los textos del museo son una
     adaptación para niñas y niños redactada con base en ellas.
     Para agregar una fuente: súmala aquí y pon su id en «fuentesSala». */
  fuentes: [
    { id: 'sep-protestas', ref: 'Secretaría de Educación Pública. (2025, 6 de febrero). <em>Reporte especial: Los movimientos de protesta durante el Porfiriato</em> [Ficha de clase, Historia, 5.º de primaria]. Nueva Escuela Mexicana Digital.', url: 'https://nuevaescuelamexicana.sep.gob.mx/contenido/coleccion/reporte-especial-los-movimientos-de-protesta-durante-el-porfiriato/', respalda: 'Huelgas de Cananea (Sonora) y Río Blanco (Veracruz); pago desigual entre trabajadores mexicanos y estadounidenses.' },
    { id: 'cndh-20nov', ref: 'Comisión Nacional de los Derechos Humanos. (2025). <em>Inicio de la Revolución Mexicana, la lucha popular por la democracia, igualdad, justicia y libertad. 20 de noviembre de 1910</em> [Fechas relevantes].', url: 'https://www.cndh.org.mx/sites/default/files/documentos/2025-11/FRN_NOV_20-1.pdf', respalda: 'Inicio de la Revolución; Porfirio Díaz en el poder más de 30 años (primer periodo 1876-1880, de nuevo desde 1884); desigualdad, despojo de tierras y falta de libertades.' },
    { id: 'cndh-sanluis', ref: 'Comisión Nacional de los Derechos Humanos. (2025). <em>Francisco I. Madero suscribe el Plan de San Luis Potosí con el lema «Sufragio efectivo. No reelección». 5 de octubre de 1910</em> [Fechas relevantes].', url: 'https://www.cndh.org.mx/sites/default/files/documentos/2025-10/FRN_OCT_5.pdf', respalda: 'Plan de San Luis: fecha, autor, llamado a las armas el 20 de noviembre, elecciones libres y restitución de tierras.' },
    { id: 'cndh-madero', ref: 'Comisión Nacional de los Derechos Humanos. (2025). <em>Nace Francisco I. Madero, antirreeleccionista y precursor de la Revolución Mexicana. 30 de octubre de 1873</em> [Fechas relevantes].', url: 'https://www.cndh.org.mx/sites/default/files/documentos/2025-10/FRN_OCT_30.pdf', respalda: 'Madero: nacimiento en Parras, Coahuila; arresto en 1910; renuncia de Díaz (25 de mayo de 1911) y exilio en París; presidencia desde el 6 de noviembre de 1911.' },
    { id: 'banxico-madero', ref: 'Banco de México. (s. f.). <em>Francisco I. Madero (1873-1913)</em> [Biografías].', url: 'https://www.banxico.org.mx/billetes-y-monedas/francisco-i--madero-biograf.html', respalda: 'Madero: nacimiento en 1873; elecciones de 1910 mientras estaba preso; Plan de San Luis (5 de octubre de 1910); asesinato en 1913.' },
    { id: 'agn-juarez', ref: 'Archivo General de la Nación. (s. f.). <em>The Conditions and Treaty of Ciudad Juarez</em> [Exposición en línea]. Google Arts &amp; Culture.', url: 'https://artsandculture.google.com/story/_wVxbJSphxtYKQ', respalda: 'Tratados de Ciudad Juárez (21 de mayo de 1911): Díaz dejaría la presidencia.' },
    { id: 'cndh-ayala', ref: 'Comisión Nacional de los Derechos Humanos. (2025). <em>Proclamación del Plan de Ayala, mediante el cual Emiliano Zapata exigía la reivindicación del derecho a la propiedad de la tierra. 28 de noviembre de 1911</em> [Fechas relevantes].', url: 'https://www.cndh.org.mx/sites/default/files/documentos/2025-11/FRN_NOV_28.pdf', respalda: 'Plan de Ayala: fecha, autores, desconocimiento de Madero y restitución de tierras a los pueblos.' },
    { id: 'cndh-madero-asesinato', ref: 'Comisión Nacional de los Derechos Humanos. (2025). <em>Asesinato de Francisco I. Madero y José María Pino Suárez, mártires y héroes de la democracia durante el golpe de Estado liderado por Victoriano Huerta. 22 de febrero de 1913</em> [Fechas relevantes].', url: 'https://www.cndh.org.mx/sites/default/files/documentos/2025-01/FRN_FEB_22-1.pdf', respalda: 'Golpe de Estado de Victoriano Huerta y asesinato de Madero y Pino Suárez (febrero de 1913); Carranza, Villa y Zapata contra Huerta.' },
    { id: 'agn-decena', ref: 'Archivo General de la Nación. (s. f.). <em>The Tragic Ten Days. The last days of Francisco I. Madero</em> [Exposición en línea]. Google Arts &amp; Culture.', url: 'https://artsandculture.google.com/story/tAWRYiB_Vf27Cg', respalda: 'Decena Trágica (9 al 18 de febrero de 1913) y asesinato de Madero y Pino Suárez.' },
    { id: 'cndh-zapata', ref: 'Comisión Nacional de los Derechos Humanos. (2026). <em>Asesinato del General Revolucionario Emiliano Zapata. Dio su vida por defender la tierra, la libertad, la justicia y la igualdad social. 10 de abril de 1919</em> [Fechas relevantes].', url: 'https://www.cndh.org.mx/sites/default/files/documentos/2026-04/FRN_ABR_10-1.pdf', respalda: 'Zapata: nacimiento en Anenecuilco, Morelos (1879); Plan de Ayala; emboscada en la Hacienda de Chinameca (10 de abril de 1919).' },
    { id: 'cndh-villa', ref: 'Comisión Nacional de los Derechos Humanos. (2025). <em>Asesinato de Francisco Villa, líder revolucionario del norte del país. 20 de julio de 1923</em> [Fechas relevantes].', url: 'https://www.cndh.org.mx/sites/default/files/documentos/2025-07/FRN_JUL_20-1.pdf', respalda: 'Villa: nacimiento en Durango (1878); toma de Ciudad Juárez (mayo de 1911); toma de Zacatecas con la División del Norte (23 de junio de 1914); muerte en 1923.' },
    { id: 'cndh-carranza', ref: 'Comisión Nacional de los Derechos Humanos. (2025). <em>Nace Venustiano Carranza, líder revolucionario que incorporó diversos derechos económicos, sociales y laborales en la Constitución de 1917. 29 de diciembre de 1859</em> [Fechas relevantes].', url: 'https://www.cndh.org.mx/sites/default/files/documentos/2025-12/FRN_DIC_29.pdf', respalda: 'Carranza: nacimiento en Cuatro Ciénegas, Coahuila (1859); Plan de Guadalupe (26 de marzo de 1913); Congreso Constituyente en Querétaro; Plan de Agua Prieta (23 de abril de 1920); muerte en 1920.' },
    { id: 'diaz-memorias', ref: 'Díaz, P. (1947). <em>Archivo del general Porfirio Díaz. Memorias y documentos</em> (Tomo I; A. M. Carreño, prólogo y notas). Universidad Nacional Autónoma de México, Instituto de Historia.', url: 'https://historicas.unam.mx/publicaciones/publicadigital/libros/archivo/t01/06_diaz01_capitulo%20I.pdf', respalda: 'Nacimiento de Porfirio Díaz en la ciudad de Oaxaca (1830).' },
    { id: 'gob-efemerides-julio', ref: 'Gobierno de México. (s. f.). <em>Efemérides julio</em>.', url: 'https://www.gob.mx/cms/uploads/attachment/file/314588/Efemerides_Julio.pdf', respalda: 'Muerte de Porfirio Díaz en París (2 de julio de 1915); renuncia de Victoriano Huerta (15 de julio de 1914); muerte de Francisco Villa (1923).' },
    { id: 'scjn-aguaprieta', ref: 'Suprema Corte de Justicia de la Nación. (2024). <em>Efemérides jurídico-históricas del 22 al 28 de abril</em>.', url: 'https://www.scjn.gob.mx/sites/default/files/material_didactico/2024-0422-0428.pdf', respalda: 'Plan de Agua Prieta (23 de abril de 1920), que desconoció a Venustiano Carranza.' },
    { id: 'cndh-constitucion', ref: 'Comisión Nacional de los Derechos Humanos. (2025). <em>Aniversario de la promulgación de las Constituciones de 1857 y 1917 de los Estados Unidos Mexicanos. 5 de febrero</em> [Fechas relevantes].', url: 'https://www.cndh.org.mx/sites/default/files/documentos/2025-01/FRN_FEB_05-1.pdf', respalda: 'Promulgación de la Constitución por Carranza (5 de febrero de 1917); artículos 3.º (educación), 27 (tierra) y 123 (trabajo); primera en incluir derechos sociales.' },
    { id: 'scjn-cpeum', ref: 'Suprema Corte de Justicia de la Nación. (s. f.). <em>Constitución Política de los Estados Unidos Mexicanos, que reforma la de 5 de febrero de 1857: texto original y reformas</em>.', url: 'https://www.scjn.gob.mx/sites/default/files/cpeum/documento/CPEUM-001.pdf', respalda: 'Publicación en el Diario Oficial el 5 de febrero de 1917; Congreso Constituyente reunido desde el 1 de diciembre de 1916.' },
    { id: 'scjn-nota', ref: 'Suprema Corte de Justicia de la Nación. (s. f.). <em>Nota preliminar</em> [Constitución Política de los Estados Unidos Mexicanos].', url: 'https://www.scjn.gob.mx/constitucion-politica-de-los-estados-unidos-mexicanos/nota-preliminar', respalda: 'Nombre oficial de la Constitución y su publicación en el Diario Oficial (5 de febrero de 1917).' },
    { id: 'cndh-cananea', ref: 'Comisión Nacional de los Derechos Humanos. (2025). <em>Estalla la Huelga de Cananea. Los mineros y los trabajadores reclaman mejores condiciones laborales. 1 de junio de 1906</em> [Fechas relevantes].', url: 'https://www.cndh.org.mx/sites/default/files/documentos/2025-06/FRN_JUN_01-1.pdf', respalda: 'Huelga de Cananea, Sonora (1906): pago de 3 pesos a mexicanos y 7 dólares a estadounidenses; sus demandas (como la jornada de ocho horas) se incorporaron a la Constitución de 1917.' },
    { id: 'cndh-rioblanco', ref: 'Comisión Nacional de los Derechos Humanos. (2026). <em>Inicia la histórica huelga en la fábrica de textiles de Río Blanco, Veracruz, para exigir condiciones laborales dignas. 7 de enero de 1907</em> [Fechas relevantes].', url: 'https://www.cndh.org.mx/sites/default/files/documentos/2026-01/FRN_ENE_7.pdf', respalda: 'Huelga de Río Blanco (1907): jornadas largas, salarios insuficientes y prohibiciones a los obreros textiles.' },
    { id: 'inah-rioblanco', ref: 'Instituto Nacional de Antropología e Historia. (2025, 6 de enero). <em>La huelga de Río Blanco, en Veracruz, símbolo de la rebelión obrera y los derechos laborales de nuestro país</em> (Boletín n.º 7).', url: 'https://www.inah.gob.mx/images/boletines/2025/7/Boletin%207.pdf', respalda: 'Río Blanco: jornadas de más de 14 horas y salarios de hambre; antecedente de la Revolución y del artículo 123.' },
    { id: 'cndh-reparto', ref: 'Comisión Nacional de los Derechos Humanos. (2023). <em>Lucio Blanco lleva a cabo el primer reparto de tierras en México. 6 de agosto de 1913</em> [Fechas relevantes].', url: 'https://www.cndh.org.mx/sites/default/files/documentos/2023-07/FRN_AGO_06-1.pdf', respalda: 'Avance lento del reparto agrario hasta 1934; el mayor reparto ocurrió con Lázaro Cárdenas (1934-1940).' },
    { id: 'cch-cardenismo', ref: 'Domínguez Chávez, H. y Carrillo Aguilar, R. A. (2009). <em>El cardenismo: consolidación del corporativismo (1934-1940)</em> [Material didáctico, Historia de México II]. Colegio de Ciencias y Humanidades, UNAM.', url: 'https://portalacademico.cch.unam.mx/materiales/prof/matdidac/sitpro/hist/mex/mex2/HMII(original)/Cardenismo.pdf', respalda: 'A partir de 1920 comienza la etapa de «reconstrucción nacional e institucionalización de la Revolución» (1920-1940).' }
  ],
  // Fuentes que respaldan cada sala (sala 7 usa las de todas).
  fuentesSala: {
    1: ['cndh-20nov', 'cndh-sanluis', 'sep-protestas'],
    2: ['cndh-20nov', 'sep-protestas', 'cndh-cananea', 'cndh-rioblanco', 'inah-rioblanco', 'cndh-madero', 'banxico-madero'],
    3: ['diaz-memorias', 'gob-efemerides-julio', 'cndh-madero', 'banxico-madero', 'agn-decena', 'cndh-zapata', 'cndh-ayala', 'cndh-villa', 'cndh-carranza', 'scjn-aguaprieta'],
    4: ['cndh-sanluis', 'cndh-ayala', 'cndh-constitucion', 'scjn-cpeum', 'scjn-nota'],
    5: ['cndh-20nov', 'cndh-sanluis', 'agn-juarez', 'cndh-madero', 'cndh-ayala', 'cndh-madero-asesinato', 'agn-decena', 'gob-efemerides-julio', 'cndh-constitucion', 'scjn-aguaprieta', 'cndh-carranza', 'cch-cardenismo'],
    6: ['cndh-constitucion', 'scjn-cpeum', 'cndh-cananea', 'inah-rioblanco', 'cndh-reparto']
  },

  mensajeIntentar: 'No te preocupes, detective. Revisa nuevamente las pistas del museo y vuelve a intentarlo.'
};
