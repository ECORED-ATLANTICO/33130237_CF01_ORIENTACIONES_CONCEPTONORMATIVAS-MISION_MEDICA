export default {
  global: {
    Name: 'Aplicación normativa y medidas de seguridad en Misión Médica',
    Description:
      'El componente formativo aborda los fundamentos conceptuales, normativos y éticos de la Misión Médica, orientados a la protección del personal sanitario, los pacientes, las instalaciones y los medios de transporte. Integra el estudio del Derecho Internacional Humanitario, los derechos humanos, la normativa vigente y el uso adecuado de los emblemas, así como las medidas de seguridad, la prevención de riesgos por minas antipersonal y los mecanismos de reporte y respuesta institucional, con el fin de fortalecer la actuación segura, la coordinación intersectorial y la continuidad de los servicios de salud en contextos de conflicto armado y violencia.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
      {
        clases: ['banner-principal-decorativo-3', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-3.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Misión médica',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Concepto',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Elementos',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Deberes',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Derechos',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo: 'Principios y valores éticos',
            hash: 't_1_5',
          },
        ],
      },

      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Normatividad vigente de la Misión Medica',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Derecho Internacional Humanitario',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Derechos Humanos',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo:
              'Marco normativo internacional y nacional de la Misión Médica',
            hash: 't_2_3',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Grafismo de misión médica',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Concepto',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Emblemas',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Características',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Especificaciones del emblema',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo: 'Usos',
            hash: 't_3_5',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Medidas de protección y mecanismos de reporte',
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Concepto',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Recomendaciones de seguridad',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Comportamientos seguros',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Educación en el Riesgo de Minas (ERM)',
            hash: 't_4_4',
          },
        ],
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Mesas intersectoriales de Misión Médica',
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Concepto',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Ruta de respuesta de la Misión Médica',
            hash: 't_5_2',
          },
        ],
        desarrolloContenidos: true,
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Asistencia humanitaria',
      significado:
        'Conjunto de acciones destinadas a proteger la vida, aliviar el sufrimiento y atender las necesidades esenciales de las personas afectadas por conflictos armados, desastres u otras emergencias.',
    },
    {
      termino: 'Confidencialidad sanitaria',
      significado:
        'Obligación de proteger la información personal y médica de los pacientes, evitando su divulgación sin autorización o justificación legal.',
    },
    {
      termino: 'Derecho Internacional Humanitario (DIH)',
      significado:
        'Conjunto de normas internacionales que, durante los conflictos armados, protegen a las personas que no participan o han dejado de participar en las hostilidades y limitan los medios y métodos de guerra.',
    },
    {
      termino: 'Distinción',
      significado:
        'Principio del DIH que obliga a diferenciar entre población civil y combatientes, así como entre bienes civiles y objetivos militares, al dirigir los ataques.',
    },
    {
      termino: 'Emblema protector',
      significado:
        'Signo distintivo reconocido por el DIH que permite identificar al personal, las unidades y los transportes sanitarios autorizados para utilizarlo durante un conflicto armado.',
    },
    {
      termino: 'Educación en el Riesgo de Minas (ERM)',
      significado:
        'Proceso educativo que promueve conocimientos y comportamientos seguros para reducir el riesgo de accidentes causados por minas antipersonal y otros artefactos explosivos.',
    },
    {
      termino: 'Grafismo de Misión Médica',
      significado:
        'Conjunto de elementos visuales y especificaciones que regulan la representación del distintivo nacional de Misión Médica, facilitando su identificación y uso adecuado.',
    },
    {
      termino: 'Imparcialidad sanitaria',
      significado:
        'Principio que orienta la atención de las personas según sus necesidades médicas, sin discriminación por razones políticas, sociales, religiosas o de cualquier otra índole.',
    },
    {
      termino: 'Incidente contra la Misión Médica',
      significado:
        'Hecho que afecta o pone en riesgo al personal, las actividades, las instalaciones o los medios de transporte sanitarios durante el cumplimiento de sus funciones.',
    },
    {
      termino: 'Infracción a la Misión Médica',
      significado:
        'Conducta que vulnera las normas aplicables de protección y respeto a la Misión Médica, particularmente en situaciones de conflicto armado.',
    },
    {
      termino: 'Mesa intersectorial',
      significado:
        'Espacio de coordinación y articulación entre instituciones y actores competentes para analizar riesgos, promover medidas preventivas y apoyar respuestas ante afectaciones a la Misión Médica.',
    },
    {
      termino: 'Mina antipersonal (MAP)',
      significado:
        'Artefacto explosivo diseñado para detonar por la presencia, proximidad o contacto de una persona y causar lesiones, incapacidad o muerte.',
    },
    {
      termino: 'Munición sin explosionar (MSE)',
      significado:
        'Munición explosiva que fue preparada y utilizada en un conflicto, pero que no detonó como estaba previsto y continúa representando un peligro.',
    },
    {
      termino: 'Neutralidad sanitaria',
      significado:
        'Deber de mantener las actividades médicas al margen de las hostilidades y evitar actuaciones que comprometan su finalidad exclusivamente humanitaria.',
    },
    {
      termino: 'Proporcionalidad',
      significado:
        'Principio del DIH que prohíbe ataques cuando se prevé que los daños incidentales a civiles o bienes civiles serán excesivos respecto de la ventaja militar concreta y directa prevista.',
    },
    {
      termino: 'Ruta de respuesta institucional',
      significado:
        'Secuencia de acciones orientadas a proteger a las personas, comunicar y reportar incidentes, coordinar la intervención de las entidades competentes y realizar seguimiento.',
    },
    {
      termino: 'Secreto profesional',
      significado:
        'Deber ético y jurídico de preservar la información conocida durante el ejercicio de una profesión, especialmente los datos relacionados con la atención y el estado de salud de los pacientes.',
    },
    {
      termino: 'Trampa explosiva (TE)',
      significado:
        'Artefacto o dispositivo diseñado para causar daño al activarse de manera inesperada, generalmente al realizar una acción aparentemente inofensiva o entrar en contacto con un objeto.',
    },
    {
      termino: 'Transporte sanitario',
      significado:
        'Medio de transporte terrestre, aéreo o acuático destinado al traslado de pacientes, personal sanitario o material médico, conforme a las condiciones de protección establecidas en la normativa aplicable.',
    },
    {
      termino: 'Unidad sanitaria',
      significado:
        'Establecimiento o instalación organizada para desarrollar actividades médicas, como búsqueda, atención, tratamiento o recuperación de personas heridas o enfermas.',
    },
  ],
  referencias: [
    {
      referencia:
        'Acción Integral contra Minas Antipersonal. (s. f.). Educación en el Riesgo de Minas (ERM).',
      link: 'https://www.accioncontraminas.gov.co/AICMA/Paginas/ERM.aspx',
    },
    {
      referencia:
        'Castellanos Ramírez, J. C. (2026). Revisión de la normatividad vigente para el ejercicio de la Misión Médica en Colombia.',
      link: '',
    },
    {
      referencia:
        'Comité Internacional de la Cruz Roja. (2014, 6 de noviembre). Asistencia de salud en peligro.',
      link: 'https://www.icrc.org/es/document/asistencia-de-salud-en-peligro',
    },
    {
      referencia:
        'Comité Internacional de la Cruz Roja. (2015, 28 de diciembre). Los emblemas.',
      link: 'https://www.icrc.org/es/document/los-emblemas',
    },
    {
      referencia:
        'Comité Internacional de la Cruz Roja. (2017, 25 de abril). La cruz roja, la media luna roja y el cristal rojo. ¿Qué significan? En una palabra: protección.',
      link: 'https://www.icrc.org/es/document/emblema-cruz-media-luna-roja-cristal-rojo-significan-proteccion',
    },
    {
      referencia:
        'Comité Internacional de la Cruz Roja. (2022). ¿Qué es el derecho internacional humanitario?',
      link: 'https://www.icrc.org/sites/default/files/document/file_list/4543_que_es_el_dih_spa_bookmarks.pdf',
    },
    {
      referencia:
        'Comité Internacional de la Cruz Roja. (s. f.). Los Convenios de Ginebra y sus comentarios.',
      link: 'https://www.icrc.org/es/derecho-y-politicas/los-convenios-de-ginebra-y-sus-comentarios',
    },
    {
      referencia:
        'Congreso de la República de Colombia. (2015, 16 de febrero). Ley Estatutaria 1751 de 2015, por medio de la cual se regula el derecho fundamental a la salud y se dictan otras disposiciones. Departamento Administrativo de la Función Pública.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=60733&utm',
    },
    {
      referencia:
        'Footer, K. H. A., & Rubenstein, L. S. (2013). Asistencia de salud en peligro: un enfoque de derechos humanos. <em>International Review of the Red Cross</em>, (889).',
      link: 'https://international-review.icrc.org/sites/default/files/irrc-889-footer.pdf',
    },
    {
      referencia:
        'Congreso de la República de Colombia. (1981). Ley 23 de 1981, por la cual se dictan normas en materia de ética médica.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Salud y Protección Social. (2012, 28 de diciembre). Resolución 4481 de 2012, por la cual se adopta el Manual de Misión Médica y se establecen normas relacionadas con la señalización y divulgación de su emblema. Superintendencia Nacional de Salud.',
      link: 'https://normograma.supersalud.gov.co/compilacion/docs/resolucion_minsaludps_4481_2012.htm',
    },
    {
      referencia:
        'Ministerio de Salud y Protección Social. (2014, 25 de febrero). Circular 0010 de 2014: Manual de la Misión Médica, Resolución 4481 de 2012.',
      link: 'https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ/Circular-0010-de-2014.pdf',
    },
    {
      referencia:
        'Naciones Unidas. (1948). Declaración Universal de los Derechos Humanos.',
      link: '',
    },
    {
      referencia:
        'Protocolos adicionales a los Convenios de Ginebra. (1977). Protocolos I y II.',
      link: '',
    },
    {
      referencia:
        'Oficina del Alto Comisionado para la Paz. (2021). NTC 6481: Educación en el riesgo de minas antipersonal, municiones sin explosionar y trampas explosivas (ERM): Anexo J. Ruta pedagógica (Versión 3). Acción Integral Contra Minas Antipersonal.',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Miguel de Jesús Paredes Maestre ',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Nombre responsable',
          cargo: 'Diseñador de contenidos',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nombre responsable',
          cargo: 'Desarrollador <i>full stack</i>',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Alexander Rafael Acosta Bedoya',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nelson Iván Vera Briceño',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Luz Karime Amaya Cabra',
          cargo: 'Evaluador de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Laura Daniela Burgos Rueda',
          cargo: 'Evaluador de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Jonathan Adié Villafañe',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Karine Isabel Ospino Fritz',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
