<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Medidas de protección y mecanismos de reporte
    
    img(src="@/assets/curso/tema4/1.png", alt="", data-aos="zoom-in-down")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.bg-contenido-a5
          p.mb-0 El desarrollo de las actividades sanitarias en escenarios de conflicto armado, violencia y situaciones de riesgo exige una preparación adecuada para enfrentar circunstancias que puedan comprometer la integridad del personal de salud y la continuidad de la atención. en estos contextos, resulta fundamental reconocer las posibles amenazas, actuar con prudencia y fortalecer la comunicación entre los diferentes actores involucrados. asimismo, es necesario promover una cultura de prevención, responsabilidad y coordinación institucional que permita responder oportunamente ante situaciones adversas, preservar la vida y garantizar la prestación de los servicios de salud en condiciones de seguridad.

    separador
    #t_4_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.1 Concepto

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema4/2.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Las medidas de protección y los mecanismos de reporte en Misión Médica comprenden el conjunto de acciones preventivas, procedimientos de seguridad y canales de comunicación establecidos para proteger la vida e integridad del personal sanitario, los pacientes, las instalaciones y los medios de transporte utilizados durante la prestación de servicios de salud.

    .bg-primario-p10.p-4.rounded-5.py-3
      p.mb-0 Su aplicación permite identificar riesgos, prevenir incidentes, informar oportunamente sobre situaciones que afecten la Misión Médica y facilitar la coordinación institucional para garantizar la continuidad de la atención sanitaria, especialmente en contextos de conflicto armado y otras situaciones de violencia. 

    .fullwidth-bg.fullwidth-bg--1
    separador
    #t_4_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.2 Recomendaciones de seguridad 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-sm-8.col-lg-5
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema4/3.png", alt="" data-aos="zoom-in-down")
      .col-lg-7
        p Las recomendaciones de seguridad buscan prevenir situaciones que puedan comprometer la integridad del personal sanitario, los pacientes y los recursos destinados a la atención en salud. Su aplicación resulta especialmente importante en territorios afectados por conflictos armados, violencia y otras condiciones de riesgo. 
        .bg-primario-p10.p-4.rounded-4.py-3
          p.mb-0 A continuación, se presentan ocho recomendaciones prioritarias, seleccionadas por su importancia para prevenir incidentes y garantizar una actuación segura durante las actividades de Misión Médica. 

    .row.justify-content-center.z-2
      .col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Tabla 7.
          span Recomendaciones de seguridad
        .tabla-a.color-acento-contenido.tabla-a--text-left.mb-5
          table
            thead
              tr(style="background-color: #F3F6FE")
                th Recomendación
                th(colspan="3") Descripción
            tbody
              tr(style="background-color: #E8EFFE")
                td #[strong Identificar y evaluar los riesgos]
                td(colspan="3") 
                  p.mb-0 Reconocer las amenazas del entorno antes de iniciar las actividades sanitarias, considerando las condiciones de seguridad, los antecedentes de violencia y las restricciones de acceso.  
                  p.mb-0 #[strong Ejemplo:] antes de realizar una jornada de vacunación rural, verificar si existen alertas de seguridad en la zona. 
              tr(style="background-color: #FFFFFF")
                td #[strong Planificar los desplazamientos]
                td(colspan="3") 
                  p.mb-0 Definir previamente las rutas, los horarios, los medios de transporte y los puntos de contacto, evitando recorridos improvisados o lugares con amenazas conocidas.  
                  p.mb-0 #[strong Ejemplo:] organizar el traslado de un paciente por una ruta previamente evaluada y comunicar el itinerario a la institución. 
              tr(style="background-color: #E8EFFE")
                td #[strong Mantener una comunicación permanente]
                td(colspan="3") 
                  p.mb-0 Establecer canales de contacto con la institución y el equipo sanitario para informar sobre desplazamientos, novedades o situaciones que requieran apoyo. También es importante acordar qué hacer cuando se pierda la comunicación.  
                  p.mb-0 #[strong Ejemplo:] reportar la llegada a un puesto de salud rural y comunicar cualquier cambio de ubicación. 
              tr(style="background-color: #FFFFFF")
                td #[strong Utilizar correctamente la identificación]
                td(colspan="3") 
                  p.mb-0 Portar los documentos y distintivos autorizados de Misión Médica, respetando las condiciones establecidas para su utilización. La identificación facilita el reconocimiento de la labor sanitaria, aunque por sí sola no garantiza la seguridad.  
                  p.mb-0 #[strong Ejemplo:] utilizar el emblema autorizado en el vehículo asistencial y portar la identificación institucional durante una brigada de salud. 
              tr(style="background-color: #E8EFFE")
                td #[strong Mantener la neutralidad e imparcialidad]
                td(colspan="3") 
                  p.mb-0 Desarrollar las actividades exclusivamente con fines sanitarios, sin favorecer a las partes involucradas en un conflicto ni participar en acciones que comprometan el carácter humanitario de la misión.  
                  p.mb-0 #[strong Ejemplo:] atender a las personas heridas según la gravedad de su condición, sin considerar su pertenencia a determinado grupo. 
              tr(style="background-color: #FFFFFF")
                td #[strong Reconocer señales de peligro]
                td(colspan="3") 
                  p.mb-0 Permanecer atento a amenazas, movimientos inusuales, enfrentamientos, artefactos sospechosos y otras circunstancias que puedan poner en riesgo la vida. Ante una señal de peligro, evitar acercarse o manipular objetos desconocidos.  
                  p.mb-0 #[strong Ejemplo:] suspender el ingreso a un área donde se reporta la posible presencia de minas antipersonal y comunicar la situación. 
              tr(style="background-color: #E8EFFE")
                td #[strong Priorizar la seguridad durante la atención]
                td(colspan="3") 
                  p.mb-0 Aplicar los protocolos institucionales y valorar continuamente las condiciones del entorno. Cuando aparezcan amenazas graves, interrumpir las actividades o trasladarse a un lugar seguro, siguiendo el procedimiento establecido.  
                  p.mb-0 #[strong Ejemplo:] suspender temporalmente una consulta extramural si se presentan enfrentamientos cerca del punto de atención. 
              tr(style="background-color: #FFFFFF")
                td #[strong Reportar incidentes y amenazas]
                td(colspan="3") 
                  p.mb-0 Informar oportunamente cualquier agresión, intimidación, impedimento de acceso o afectación a la Misión Médica, utilizando los canales institucionales establecidos y protegiendo la información sensible.  
                  p.mb-0 #[strong Ejemplo:] comunicar a la institución una amenaza contra el personal de una ambulancia y registrar los hechos para activar la ruta de respuesta correspondiente. 

    p.mb-0 Estas ocho recomendaciones integran las acciones preventivas más importantes para el personal de Misión Médica: evaluar riesgos, preparar los desplazamientos, mantener la comunicación, utilizar la identificación autorizada, preservar la neutralidad, reconocer amenazas, priorizar la seguridad y reportar incidentes. 

    separador
    #t_4_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.3 Comportamientos seguros

    img(src="@/assets/curso/tema4/4.png", alt="", data-aos="zoom-in-down")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.bg-contenido-a5
          p.mb-0 Son las conductas que debe adoptar el personal sanitario para prevenir accidentes, reducir la exposición a amenazas y proteger su integridad y la de los pacientes durante la atención en salud. Estos comportamientos se reflejan en decisiones cotidianas, como actuar con prudencia, mantener la calma, respetar las restricciones de seguridad y responder adecuadamente ante situaciones de peligro, especialmente en contextos de conflicto armado y violencia. A continuación, se presentan ocho comportamientos fundamentales, acompañados de ejemplos prácticos para facilitar su comprensión y aplicación. 
    
    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 5.
          span Comportamientos seguros
        img.mb-2.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema4/5-mob.png", alt="La figura muestra una representación visual de los comportamientos seguros que debe adoptar el personal sanitario durante el desarrollo de actividades de Misión Médica. En el centro se observa una escena de atención en salud en un entorno comunitario, rodeada de seis recuadros de diferentes colores que contienen símbolos, encabezados y explicaciones breves. La organización permite relacionar las conductas preventivas con situaciones que pueden presentarse durante la prestación de servicios sanitarios. En conjunto, lse destaca la importancia de actuar responsablemente, reconocer posibles riesgos y fortalecer una cultura de prevención orientada a proteger la vida, la integridad y el bienestar de las personas. ")
        img.mb-2.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema4/5.png", alt="La figura muestra una representación visual de los comportamientos seguros que debe adoptar el personal sanitario durante el desarrollo de actividades de Misión Médica. En el centro se observa una escena de atención en salud en un entorno comunitario, rodeada de seis recuadros de diferentes colores que contienen símbolos, encabezados y explicaciones breves. La organización permite relacionar las conductas preventivas con situaciones que pueden presentarse durante la prestación de servicios sanitarios. En conjunto, lse destaca la importancia de actuar responsablemente, reconocer posibles riesgos y fortalecer una cultura de prevención orientada a proteger la vida, la integridad y el bienestar de las personas. ")

    separador
    #t_4_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.4 Educación en el Riesgo de Minas (ERM)

    .row.justify-content-center.align-items-center.mb-5
      .col-sm-8.col-lg-5
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema4/6.png", alt="" data-aos="zoom-in-down")
      .col-lg-7
        p La Educación en el Riesgo de Minas (ERM) es un proceso educativo orientado a fortalecer los conocimientos, las capacidades de autocuidado y los comportamientos seguros de las personas que viven, trabajan o se desplazan por territorios donde existe presencia o sospecha de artefactos explosivos. 
        .bg-primario-p10.p-4.rounded-4.py-3.mb-3
          p.mb-0 En el contexto de la Misión Médica, esta formación es especialmente importante porque el personal sanitario puede enfrentar riesgos durante los desplazamientos, las jornadas extramurales, el traslado de pacientes y la atención de emergencias en zonas afectadas por el conflicto armado. 
        p.mb-0 La ruta pedagógica básica comprende nueve lecciones, organizadas en tres momentos de aprendizaje: #[strong reconocer las amenazas, identificar las situaciones de riesgo y adoptar comportamientos seguros.]


    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.png")
        h3.titulo-con-imagen__texto Primer momento. Reconocer las amenazas 

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema4/7.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El reconocimiento de las amenazas constituye el punto de partida para fortalecer la prevención y el autocuidado en territorios afectados por artefactos explosivos. En esta etapa, se busca que los participantes comprendan los peligros asociados a estos elementos, reconozcan sus posibles consecuencias y desarrollen una mayor conciencia sobre los riesgos que representan para la vida y la integridad de las personas. Este aprendizaje es fundamental para el personal de Misión Médica, especialmente durante el desarrollo de actividades sanitarias en zonas afectadas por el conflicto armado.

    .row.justify-content-center.align-items-center.mb-5
      .col-xl-8
        .bg-slider.p-4
          SlyderA(tipo="b").p-4.bg-white.rounded-4.py-5
            div
              h5 ¿Qué son los artefactos explosivos? 
              p.mb-0 Reconocer las minas antipersonales (MAP), las municiones sin explosionar (MSE) y las trampas explosivas (TE) como amenazas capaces de causar lesiones graves o la muerte. 
              p.mb-0 #[strong Metodología de aprendizaje:] Explicación guiada: presentar definiciones sencillas y ejemplos ilustrados que permitan diferenciar los principales tipos de amenazas, sin manipular objetos reales. 
            div
              h5 ¿Cómo son los artefactos explosivos? 
              p.mb-0 Comprender que estos elementos pueden presentar diferentes formas, tamaños y apariencias, incluso similares a objetos cotidianos. No siempre son visibles ni fáciles de identificar. 
              p.mb-0 #[strong Metodología de aprendizaje:] Observación de imágenes: utilizar fotografías o ilustraciones para comprender que la apariencia de un objeto no permite determinar si es seguro. Reforzar la importancia de no tocarlo. 
            div
              h5 ¿Qué efectos producen? 
              p.mb-0 Identificar las consecuencias físicas, psicológicas, familiares y comunitarias de los accidentes, así como las limitaciones que estos riesgos generan para el acceso a los servicios de salud. 
              p.mb-0 #[strong Metodología de aprendizaje:] Análisis de situaciones: presentar un caso ficticio que permita reconocer las consecuencias humanas y sociales, y reflexionar sobre la prevención. 
      .col-xl-4.d-none.d-xl-block
        figure
          img(src="@/assets/curso/tema4/8.png", alt="" data-aos="zoom-in-down")

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.png")
        h3.titulo-con-imagen__texto Segundo momento. Identificar situaciones de riesgo

    img(src="@/assets/curso/tema4/9.png", alt="", data-aos="zoom-in-down")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.bg-primario-p10
          p.mb-0 La identificación de situaciones de riesgo permite fortalecer la capacidad de observación y análisis frente a las condiciones del entorno que pueden representar una amenaza. En este momento, los participantes aprenden a reconocer señales de advertencia, interpretar información sobre posibles peligros y comprender la importancia de actuar con precaución en territorios donde se sospeche la presencia de artefactos explosivos. Estos conocimientos favorecen la toma de decisiones preventivas durante los desplazamientos y la prestación de servicios de salud. 

    .row.justify-content-center.mb-5
      .col-xl-10
        TabsC.color-acento-contenido
          .py-4.py-lg-5.px-4.px-lg-0(titulo="¿Dónde pueden encontrarse? ")
            .row.justify-content-center
              .col-lg-7
                p.mb-0 Reconocer lugares donde podría existir contaminación por artefactos explosivos, especialmente territorios con antecedentes de enfrentamientos, presencia de grupos armados o alertas comunitarias. 
                p.mb-4.mb-lg-0 #[strong Metodología de aprendizaje:] Lectura de escenarios: analizar mapas educativos e identificar zonas con antecedentes o reportes de riesgo, evitando señalar como seguros lugares que no hayan sido evaluados. 
              .col-sm-8.col-lg-4
                figure
                  img(src="@/assets/curso/tema4/10.png", alt="" data-aos="zoom-in-down")
          .py-4.py-lg-5.px-4.px-lg-0(titulo="¿Qué señales advierten su posible presencia? ")
            .row.justify-content-center
              .col-lg-7
                p.mb-0 Identificar indicios de peligro, como advertencias comunitarias, señalizaciones, objetos abandonados sospechosos o evidencias de enfrentamientos. La ausencia de señales no significa que un lugar sea seguro. 
                p.mb-4.mb-lg-0 #[strong Metodología de aprendizaje:] Identificación visual: analizar imágenes de situaciones simuladas para reconocer indicios de riesgo y explicar por qué debe evitarse el ingreso o acercamiento. 
              .col-sm-8.col-lg-4
                figure
                  img(src="@/assets/curso/tema4/11.png", alt="" data-aos="zoom-in-down")

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.png")
        h3.titulo-con-imagen__texto Tercer momento: Adoptar comportamientos seguros 

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema4/12.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El reconocimiento de las amenazas constituye el punto de partida para fortalecer la prevención y el autocuidado en territorios afectados por artefactos explosivos. En esta etapa, se busca que los participantes comprendan los peligros asociados a estos elementos, reconozcan sus posibles consecuencias y desarrollen una mayor conciencia sobre los riesgos que representan para la vida y la integridad de las personas. Este aprendizaje es fundamental para el personal de Misión Médica, especialmente durante el desarrollo de actividades sanitarias en zonas afectadas por el conflicto armado.
    
    .bg-slider.bg-slider--2.p-4.mb-4
      SlyderA(tipo="b").p-4.bg-white.rounded-4.py-5
        .row.justify-content-center.align-items-center
          .col-lg-7
            h5 ¿Qué es un camino o zona segura y cómo mantenerse seguro? 
            p Comprender la importancia de utilizar únicamente rutas y lugares evaluados, evitando atajos y desplazamientos hacia zonas desconocidas o con alertas de riesgo. 
            p.mb-4.mb-lg-0 #[strong Metodología de aprendizaje:] Análisis de recorridos: presentar un mapa ficticio para que los participantes identifiquen las rutas que requieren verificación y expliquen por qué no deben improvisar desplazamientos. 
          .col-sm-8.col-lg-4
            figure
              img(src="@/assets/curso/tema4/13.png", alt="" data-aos="zoom-in-down")
          
        .row.justify-content-center.align-items-center
          .col-lg-7
            h5 ¿Qué hacer si se observa un artefacto explosivo? 
            p Reconocer que cualquier objeto sospechoso debe tratarse como peligroso. Es fundamental no tocarlo, no acercarse, evitar que otras personas se aproximen y comunicar el hallazgo desde un lugar seguro. 
            p.mb-4.mb-lg-0 #[strong Metodología de aprendizaje:] Estudio de casos: analizar una situación hipotética y seleccionar las conductas preventivas adecuadas, sin realizar prácticas de aproximación ni manipulación. 
          .col-sm-8.col-lg-4
            figure
              img(src="@/assets/curso/tema4/14.png", alt="" data-aos="zoom-in-down")
        
        .row.justify-content-center.align-items-center
          .col-lg-7
            h5 ¿Qué hacer si se encuentra una víctima? 
            p Comprender que la atención debe priorizar la seguridad de quien auxilia y de las demás personas. No se debe ingresar a una zona posiblemente contaminada para efectuar un rescate improvisado; es necesario activar los servicios competentes. 
            p.mb-4.mb-lg-0 #[strong Metodología de aprendizaje:] Simulación de decisiones: analizar cómo comunicar una emergencia, solicitar asistencia especializada y coordinar la respuesta sanitaria sin exponerse a nuevos accidentes. 
          .col-sm-8.col-lg-4
            figure
              img(src="@/assets/curso/tema4/15.png", alt="" data-aos="zoom-in-down")
        
        .row.justify-content-center.align-items-center
          .col-lg-7
            h5 ¿Cómo cuidar a los demás? 
            p Promover la responsabilidad colectiva mediante la difusión de mensajes preventivos, la comunicación de riesgos y la orientación a familiares, compañeros y comunidades. 
            p.mb-4.mb-lg-0 #[strong Metodología de aprendizaje:] Ejercicio comunicativo: elaborar mensajes sencillos de prevención dirigidos a una comunidad rural o a un equipo de salud que deba desplazarse por un territorio con alertas. 
          .col-sm-8.col-lg-4
            figure
              img(src="@/assets/curso/tema4/16.png", alt="" data-aos="zoom-in-down")

    .row.justify-content-center.align-items-center.mb-5
      .col-sm-8.col-lg-5.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema4/6.png", alt="" data-aos="zoom-in-down")
      .col-lg-7
        p La denominación y secuencia de estas nueve lecciones se basan en la guía oficial de facilitación de ERM. Las metodologías propuestas son adaptaciones didácticas para el componente formativo de Misión Médica, no actividades obligatorias establecidas para cada lección. 
        .bg-primario-p10.p-4.rounded-4.py-3.mb-3
          p.mb-0 Es fundamental enfatizar que ninguna ruta se considera segura únicamente porque sea transitada habitualmente o porque no se conozcan accidentes anteriores. Los desplazamientos sanitarios deben basarse en información confiable y en los procedimientos institucionales de seguridad. 
        p.mb-0 Asimismo, ante un accidente por artefactos explosivos, la asistencia a las víctimas debe coordinarse con los organismos competentes. El personal sanitario no debe ingresar por iniciativa propia a una zona sospechosa ni intentar localizar, mover o desactivar artefactos. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.png")
        h3.titulo-con-imagen__texto Ejemplo práctico aplicado a Misión Médica

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema4/17.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Un equipo sanitario debe desplazarse a una comunidad rural para desarrollar una jornada de atención. Antes de iniciar, recibe información sobre la posible presencia de artefactos explosivos en sectores cercanos. Durante una actividad formativa, los aprendices analizan el escenario y explican cómo reconocer la amenaza, interpretar las alertas, evitar desplazamientos inseguros y comunicar las novedades. También identifican la importancia de suspender la actividad cuando no existan condiciones adecuadas y coordinar cualquier emergencia con los organismos competentes. 

    .bg-primario-p10.p-4.rounded-5.py-3
      p.mb-0 Este ejercicio permite integrar las nueve lecciones mediante decisiones preventivas relacionadas con situaciones que pueden presentarse durante la prestación de servicios de salud. 
    

    





























</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
