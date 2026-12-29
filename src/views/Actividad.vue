<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Aplicación normativa y medidas de seguridad en Misión Médica',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> verificar la comprensión de los conceptos, principios y relaciones desarrollados en el componente formativo, mediante la identificación, comprensión y aplicación conceptual de los fundamentos de la aplicación normativa y medidas de seguridad en Misión Médica.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Cuáles de los siguientes elementos forman parte de la Misión Médica?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo los hospitales públicos y sus directivos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Únicamente las ambulancias y los medicamentos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'El personal, las unidades, las actividades y los transportes sanitarios.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Exclusivamente los médicos de atención de urgencias.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! La Misión Médica comprende personas, instalaciones, actividades y medios destinados a la atención sanitaria.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto:
            'Durante una emergencia, ¿qué criterio debe orientar la atención de dos personas heridas de distintos grupos?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Priorizar la gravedad clínica sin discriminación.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Atender primero a quien pertenezca al grupo mayoritario.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Esperar instrucciones de los grupos involucrados.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Atender según la condición económica del paciente.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! La imparcialidad exige atender según las necesidades médicas y sin discriminación.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto:
            '¿Cuál de las siguientes actuaciones constituye un derecho del personal sanitario?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Utilizar cualquier emblema sin autorización.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Suspender la atención para apoyar hostilidades.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Divulgar historias clínicas sin justificación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Prestar atención conforme a la ética profesional sin ser sancionado por ello.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! La atención sanitaria ética está protegida, independientemente de quién reciba la asistencia.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto:
            '¿Qué principio ético exige respetar las decisiones informadas de cada paciente?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Beneficencia.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Autonomía.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Neutralidad.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Integridad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! La autonomía reconoce el derecho del paciente a tomar decisiones informadas sobre su atención.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto:
            '¿En cuál de las siguientes situaciones se aplica el Derecho Internacional Humanitario?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'En cualquier discusión entre particulares.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'En un conflicto armado internacional o no internacional.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'En toda manifestación pacífica.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'En toda emergencia sanitaria sin conflicto armado.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! El DIH regula los conflictos armados; los derechos humanos rigen de manera más amplia.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto:
            '¿Qué principio del DIH exige diferenciar a la población civil de los combatientes?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Confidencialidad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Autonomía.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Solidaridad.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Distinción.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! La distinción obliga a diferenciar personas y bienes civiles de objetivos militares.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto:
            '¿Cuál norma colombiana adopta el Manual de Misión Médica y regula su emblema?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Resolución 4481 de 2012.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Resolución 1020 de 2002, actualmente vigente.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Ley 1751 de 2015, sobre identificación gráfica.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Decreto 780 de 2016, exclusivamente sobre emblemas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! La Resolución 4481 de 2012 adoptó el Manual de Misión Médica y derogó la Resolución 1020 de 2002.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto:
            '¿Qué diferencia la aplicación de los derechos humanos de la del DIH?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Ambos se aplican únicamente durante guerras internacionales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El DIH rige solo en hospitales y los derechos humanos solo en escuelas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Los derechos humanos rigen en todo momento; el DIH se aplica durante conflictos armados.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Los derechos humanos dejan de existir cuando comienza un conflicto.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! Los derechos humanos mantienen su vigencia en paz y conflicto; el DIH se activa en conflictos armados.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto:
            '¿Cuáles son los tres emblemas protectores reconocidos internacionalmente por el DIH?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Cruz blanca, círculo azul y rectángulo rojo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Cruz roja, escudo nacional y bandera blanca.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Media luna azul, cruz verde y cristal blanco.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Cruz roja, media luna roja y cristal rojo.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! Estos tres emblemas internacionales tienen el mismo valor protector cuando se utilizan conforme a las normas.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto:
            '¿Qué elemento distingue visualmente al emblema colombiano de Misión Médica?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Una cruz roja sin texto sobre fondo blanco.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Un rectángulo rojo con círculo azul, cruz blanca y texto «MISIÓN MÉDICA».',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Una media luna roja encerrada en un círculo blanco.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Un cristal rojo con letras azules en su interior.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! El distintivo colombiano conserva elementos gráficos y tipográficos establecidos en el Manual.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto: '¿Cómo debe utilizarse el emblema de Misión Médica?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Solo en personal, instalaciones o recursos sanitarios autorizados.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'En cualquier vehículo para facilitar el tránsito.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'En publicidad comercial de medicamentos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'En actividades políticas para darles visibilidad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! El uso del emblema requiere autorización y debe respetar su finalidad sanitaria.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto:
            '¿Cuál afirmación sobre el emblema y la protección sanitaria es correcta?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Sin emblema desaparecen todos los derechos del paciente.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El símbolo garantiza seguridad absoluta en cualquier circunstancia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La protección jurídica no depende únicamente de portar un distintivo.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'El uso del emblema permite participar en hostilidades.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! El emblema facilita la identificación, pero la protección deriva de las normas aplicables.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto:
            'Antes de realizar una brigada de salud en una zona con alertas de violencia, ¿qué debe hacerse?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Salir sin informar para evitar retrasos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Evaluar las amenazas y planificar rutas y comunicaciones.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Elegir atajos desconocidos para llegar antes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Difundir públicamente la ruta exacta del equipo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! La prevención empieza con evaluación de riesgos, planificación y comunicación institucional.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto:
            'Si una persona amenaza verbalmente al equipo sanitario, ¿qué comportamiento es más adecuado?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Responder con amenazas para disuadirla.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Grabarla y divulgar el video inmediatamente.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Ignorar la situación y continuar sin avisar.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Mantener la calma, evitar confrontaciones y seguir el protocolo.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! El autocontrol y los procedimientos institucionales ayudan a reducir la exposición al riesgo.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto:
            '¿Qué debe hacerse al observar un objeto sospechoso en una zona con riesgo de minas?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Moverlo con una herramienta para revisar su forma.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Acercarse para fotografiar sus componentes.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'No acercarse ni tocarlo y reportar desde un lugar seguro.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Pedir a un habitante que lo retire del camino.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! Ante objetos sospechosos se debe evitar toda manipulación o aproximación y comunicar el riesgo.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto:
            '¿Cuál es el orden de los tres momentos de la ruta pedagógica de Educación en el Riesgo de Minas?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Reconocer amenazas, identificar riesgos y adoptar comportamientos seguros.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Identificar culpables, inspeccionar objetos y realizar desactivaciones.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Atender víctimas, retirar explosivos y señalizar recorridos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Practicar rescates, buscar artefactos y elaborar inventarios.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! La ERM fortalece progresivamente el reconocimiento, la valoración de riesgos y el autocuidado.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto:
            'Al conocer que una ruta rural ha sido utilizada muchas veces sin accidentes, ¿qué conclusión es válida?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Debe considerarse segura por la ausencia de accidentes.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Puede utilizarse sin comunicar el desplazamiento.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La ausencia de señalización elimina el riesgo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'No puede considerarse segura sin información y evaluación confiables.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! El uso habitual de un camino no demuestra que esté libre de artefactos explosivos.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto:
            'Si se reporta una víctima dentro de una zona posiblemente contaminada por minas, ¿qué procede?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Entrar de inmediato sin valorar los riesgos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Enviar a cualquier acompañante a retirar a la víctima.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'No ingresar de manera improvisada y activar la respuesta especializada.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Buscar y mover primero los artefactos sospechosos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! La asistencia debe coordinarse sin exponer a otras personas a un segundo accidente.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto:
            '¿Cuál es el propósito de las mesas intersectoriales de Misión Médica?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Reemplazar al personal médico en la atención clínica.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Articular entidades para prevenir incidentes y apoyar respuestas institucionales.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Autorizar la participación sanitaria en hostilidades.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Sustituir todos los mecanismos oficiales de reporte.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! Las mesas intersectoriales fortalecen la coordinación y el seguimiento, sin sustituir la atención inmediata.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto:
            'Tras una amenaza contra una ambulancia, ¿cuál es una secuencia adecuada de respuesta?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Proteger, comunicar, registrar, coordinar y hacer seguimiento.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Publicar la amenaza, continuar el trayecto y reportar al final.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Esperar a que sesione la mesa intersectorial antes de actuar.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Priorizar los trámites antes que la seguridad de los pacientes.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Ha acertado la respuesta! La ruta de respuesta prioriza la protección inmediata y el reporte oportuno, seguidos de coordinación y seguimiento.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado:
        '¡Excelente! Has demostrado una comprensión adecuada de los contenidos de Misión Médica. Continúa aplicando estas orientaciones en situaciones de aprendizaje y práctica segura.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
