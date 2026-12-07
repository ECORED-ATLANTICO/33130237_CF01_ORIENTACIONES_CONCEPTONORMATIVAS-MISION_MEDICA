<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    p.mb-5 El componente formativo Aplicación normativa y medidas de seguridad en Misión Médica aborda los fundamentos conceptuales, normativos y éticos que orientan la protección del personal sanitario, los pacientes, las instalaciones y los medios de transporte destinados a la atención en salud. Desarrolla conocimientos relacionados con los elementos, deberes, derechos y principios éticos de la Misión Médica, el Derecho Internacional Humanitario, los derechos humanos, la normativa vigente y el uso autorizado de los emblemas. Asimismo, fortalece capacidades para aplicar recomendaciones de seguridad, adoptar comportamientos preventivos, reconocer riesgos asociados a minas antipersonal y activar mecanismos de reporte y respuesta, promoviendo la articulación intersectorial, la protección de la vida y la continuidad de los servicios sanitarios. 

    .row.justify-content-center
      .col-lg-12
        figure
          img.mb-5(src="@/assets/curso/sintesis.svg", alt="La figura presenta la estructura jerárquica del componente formativo Aplicación normativa y medidas de seguridad en Misión Médica. Su estructura parte de un tema central, del cual se desprenden cinco bloques principales que integran los conocimientos fundamentales para comprender la importancia de la protección y el respeto por la labor sanitaria. Cada bloque se divide en diferentes apartados que permiten identificar la relación entre los fundamentos conceptuales, las disposiciones normativas, la identificación institucional, la prevención de riesgos y la coordinación entre entidades. Las conexiones gráficas facilitan la comprensión de cómo estos conocimientos se complementan para fortalecer una actuación responsable y segura. En conjunto, el diagrama ofrece una visión integral del proceso de aprendizaje, orientado a preservar la vida, proteger al personal sanitario y favorecer la continuidad de los servicios de salud en situaciones de riesgo.")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
