<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Mesas intersectoriales de Misión Médica

    .row.justify-content-center.align-items-center
      .col-sm-8.col-lg-5
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema5/1.png", alt="" data-aos="zoom-in-down")
      .col-lg-7
        p.mb-0 La protección del personal sanitario y la continuidad de los servicios de salud en territorios afectados por el conflicto armado y otras situaciones de violencia requieren una respuesta articulada entre las instituciones y los actores involucrados. En estos escenarios, resulta fundamental fortalecer la comunicación, compartir información sobre posibles amenazas y establecer acciones conjuntas que permitan prevenir incidentes y atender oportunamente las situaciones que afectan la prestación de los servicios sanitarios. Asimismo, la participación de las autoridades y las organizaciones humanitarias contribuye a promover el respeto por la labor médica, mejorar la capacidad de respuesta y garantizar una atención segura y oportuna a las comunidades.
      
    separador
    #t_5_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.1 Concepto

    img(src="@/assets/curso/tema5/2.png", alt="", data-aos="zoom-in-down")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.bg-contenido-a5
          p.mb-0 Las mesas intersectoriales de Misión Médica son espacios de articulación, coordinación y participación entre instituciones de salud, autoridades gubernamentales, organismos humanitarios y otros actores competentes, orientados a fortalecer la protección y el respeto por la Misión Médica. Su propósito es analizar situaciones de riesgo, promover acciones preventivas, facilitar el reporte y seguimiento de incidentes y coordinar respuestas institucionales frente a hechos que afecten al personal sanitario, los pacientes, las instalaciones y los medios de transporte, contribuyendo a garantizar la seguridad y continuidad de los servicios de salud.

    separador

    #t_5_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.2 Ruta de respuesta de la Misión Médica

    .fullwidth-bg.fullwidth-bg--1
    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-sm-8.col-lg-5
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema5/3.png", alt="" data-aos="zoom-in-down")
      .col-lg-7
        p Es el conjunto de procedimientos y acciones coordinadas que se activan cuando se presenta una amenaza, incidente o infracción que afecta al personal sanitario, los pacientes, las instalaciones, los medios de transporte o la prestación de los servicios de salud. Su finalidad es proteger la vida, atender las consecuencias del evento, garantizar el reporte oportuno y facilitar la intervención de las instituciones competentes para prevenir nuevas afectaciones.
        .bg-primario-p10.p-4.rounded-4.py-3
          p.mb-0 En Colombia, esta ruta se fundamenta en el Manual de Misión Médica, adoptado mediante la Resolución 4481 de 2012, y en las orientaciones posteriores del Ministerio de Salud y Protección Social. El paso a paso de la ruta es él es siguiente: 

    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 6.
          span Ruta de respuesta de la Misión Medica
        img.mb-2.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema5/4-mob.png", alt="La figura representa de manera secuencial la ruta de respuesta de la Misión Médica ante situaciones que puedan afectar la seguridad del personal sanitario y la continuidad de los servicios de salud. Su estructura vertical está organizada en seis recuadros de diferentes colores, conectados mediante flechas que indican el orden de las acciones. Cada recuadro contiene un número, un símbolo ilustrativo y una breve explicación que facilita la comprensión del procedimiento. En la parte inferior se destaca un mensaje relacionado con la protección de la vida y la atención sanitaria. En conjunto, la imagen resalta la importancia de actuar oportunamente, mantener la coordinación institucional y desarrollar acciones preventivas frente a posibles incidentes.")
        img.mb-2.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema5/4.png", alt="La figura representa de manera secuencial la ruta de respuesta de la Misión Médica ante situaciones que puedan afectar la seguridad del personal sanitario y la continuidad de los servicios de salud. Su estructura vertical está organizada en seis recuadros de diferentes colores, conectados mediante flechas que indican el orden de las acciones. Cada recuadro contiene un número, un símbolo ilustrativo y una breve explicación que facilita la comprensión del procedimiento. En la parte inferior se destaca un mensaje relacionado con la protección de la vida y la atención sanitaria. En conjunto, la imagen resalta la importancia de actuar oportunamente, mantener la coordinación institucional y desarrollar acciones preventivas frente a posibles incidentes.")

    .row.justify-content-center.mb-4.align-items-center.z-2
      .col-lg-8
        .bg-audio.rounded-4.px-4.py-4.py-lg-0
          .row.align-items-center.justify-content-center
            .col-8.col-sm-4
              figure
                img.imgw-190.mb-4.mb-sm-0(src="@/assets/curso/common/mic.png", alt="")
            .col-sm-8.col-lg-8
              h5 ¿Sabías qué?
              p A continuación, se invita a ir al siguiente pódcast: 
              TarjetaAudio.mb-3(
                texto="Misión Médica: cuidar la vida también exige protección"
                tiempo
                :audio="require_src('@/assets/curso/podcast/podcast1.mp3')"
                @audio-hover="mostrarIndicadorTarjetaAudio = true")
































</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
