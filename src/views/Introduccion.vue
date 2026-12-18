<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
  
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción
    
    .row.justify-content-center.align-items-center.mb-4
      .col-sm-6.col-lg-4.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/intro.png", alt="" data-aos="zoom-in-down")
      .col-lg-8
        p La Misión Médica en Colombia ha tenido un proceso de evolución normativa orientado a fortalecer la protección del personal sanitario, las instituciones y los medios destinados a la prestación de servicios de salud en contextos de conflicto armado, violencia y desastres naturales.
        .bg-primario-p10.p-4.rounded-4.py-3
          p.mb-0 El componente formativo Aplicación normativa y medidas de seguridad en Misión Médica orienta al aprendiz en la comprensión de la protección especial que requiere la atención en salud cuando se desarrolla en escenarios complejos, como situaciones de violencia, emergencias o contextos que pueden afectar la prestación segura de los servicios.

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-8
        p Desde esta perspectiva, el componente favorece una lectura integral de la labor sanitaria, resaltando su sentido humanitario, su valor social y la necesidad de actuar con responsabilidad, criterio ético y respeto por la vida y la dignidad de las personas. 
        .bg-terciario-t10.p-4.rounded-4.py-3.mb-4.mb-lg-0
          p.mb-0 De igual forma, este componente permite reconocer los fundamentos que respaldan la labor del personal de salud, así como las acciones preventivas, los mecanismos de protección, la identificación visible de la labor asistencial y las rutas de actuación que fortalecen la seguridad durante el desarrollo de las actividades. 
      .col-sm-8.col-lg-4
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/intro-2.png", alt="")
    
    p Además, promueve la comprensión de prácticas seguras, la respuesta organizada frente a situaciones que puedan poner en riesgo la atención y la importancia de la articulación institucional para brindar una protección efectiva. En conjunto, estos aprendizajes contribuyen a que el participante actúe de manera informada, prudente y coherente con las disposiciones vigentes y con el carácter humanitario de la asistencia en salud. 

 



 























</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
