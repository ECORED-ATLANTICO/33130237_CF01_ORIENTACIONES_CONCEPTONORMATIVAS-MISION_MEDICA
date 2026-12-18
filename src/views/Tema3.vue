<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Grafismo de Misión Médica

    img(src="@/assets/curso/tema3/1.png", alt="", data-aos="zoom-in-down")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.bg-terciario-t10
          p.mb-0 La identificación y el reconocimiento del personal, las instalaciones y los medios de transporte sanitario son fundamentales para fortalecer su protección durante situaciones de conflicto armado y violencia. En este contexto, el uso adecuado de elementos visuales distintivos facilita su reconocimiento, contribuye a prevenir riesgos y promueve el respeto por las actividades humanitarias. Por ello, es importante conocer las características, condiciones de utilización y disposiciones normativas que regulan estos elementos, garantizando su uso responsable y autorizado.


    separador
    #t_3_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.1 Concepto

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/2.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El grafismo de Misión Médica es el conjunto de elementos visuales y características gráficas que permiten identificar al personal sanitario, las instituciones, las instalaciones y los medios de transporte destinados a prestar asistencia en salud. Su finalidad es facilitar el reconocimiento de las actividades sanitarias y contribuir a su respeto y protección, especialmente en situaciones de conflicto armado y violencia. En Colombia, su diseño, características y condiciones de uso se encuentran regulados por la Resolución 4481 de 2012, que adopta el Manual de Misión Médica.

    .bg-primario-p10.p-4.rounded-4.py-3
      p.mb-0 En términos gráficos, comprende las características de forma, color, proporción, tipografía y visibilidad establecidas para el emblema oficial, cuyo uso debe ajustarse a las disposiciones de identificación y autorización correspondientes.

    .fullwidth-bg.fullwidth-bg--1
    separador
    #t_3_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.2 Emblemas

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-sm-8.col-lg-5
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema3/3.png", alt="" data-aos="zoom-in-down")
      .col-lg-7
        p El emblema de la Misión Médica es un distintivo visual utilizado para identificar al personal sanitario, las instituciones, las instalaciones y los medios de transporte destinados a prestar asistencia en salud. Su finalidad es facilitar el reconocimiento de quienes desarrollan actividades humanitarias, promover el respeto por su labor y contribuir a su protección, especialmente en situaciones de conflicto armado y violencia.
        .bg-primario-p10.p-4.rounded-4.py-3
          p.mb-0 Estos distintivos tienen especial importancia porque permiten diferenciar los recursos destinados a la atención sanitaria de aquellos utilizados para otras actividades. Sin embargo, la protección del personal y de los bienes sanitarios no depende exclusivamente de portar un emblema, sino de las garantías reconocidas por las normas aplicables.
    
    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-xl-10
        p.mb-0 En Colombia, sus características, condiciones de autorización y uso están reguladas por la Resolución 4481 de 2012 y el Manual de Misión Médica. 

    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 3.
          span Emblema de la Misión Médica
        img.mb-2.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema3/4-mob.png", alt="La figura presenta el emblema oficial de la Misión Médica en Colombia, compuesto por un rectángulo rojo de orientación vertical. En la parte superior se observa un círculo azul que contiene una cruz blanca de brazos iguales, ubicada en el centro. Debajo del símbolo aparece la expresión «MISIÓN MÉDICA», escrita en letras mayúsculas, blancas y distribuidas en dos líneas. Este distintivo permite identificar visualmente al personal, las instalaciones y los recursos destinados a la atención sanitaria, contribuyendo a su reconocimiento, respeto y protección durante el desarrollo de actividades humanitarias, especialmente en situaciones de conflicto armado y violencia.")
        img.mb-2.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema3/4.png", alt="La figura presenta el emblema oficial de la Misión Médica en Colombia, compuesto por un rectángulo rojo de orientación vertical. En la parte superior se observa un círculo azul que contiene una cruz blanca de brazos iguales, ubicada en el centro. Debajo del símbolo aparece la expresión «MISIÓN MÉDICA», escrita en letras mayúsculas, blancas y distribuidas en dos líneas. Este distintivo permite identificar visualmente al personal, las instalaciones y los recursos destinados a la atención sanitaria, contribuyendo a su reconocimiento, respeto y protección durante el desarrollo de actividades humanitarias, especialmente en situaciones de conflicto armado y violencia.")

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-xl-10
        p.mb-0 La Circular 031 de 2025 del Ministerio de Salud también contiene orientaciones sobre el grafismo y la utilización adecuada del emblema.

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.png")
        h3.titulo-con-imagen__texto Emblemas reconocidos internacionalmente

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/5.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El Derecho Internacional Humanitario reconoce tres emblemas principales: la cruz roja, la media luna roja y el cristal rojo. Aunque tienen diseños diferentes, poseen el mismo valor protector y su utilización se encuentra regulada por los Convenios de Ginebra y sus Protocolos adicionales.

    .row.justify-content-center.z-2
      .col-lg-10.col-xl-8
        TabsC.color-acento-contenido
          .py-4.py-lg-5.px-4.px-lg-0(titulo="Cruz roja ")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-4.mb-lg-0 Es una cruz de color rojo sobre fondo blanco, adoptada en 1864. Se utiliza en numerosos países, entre ellos Colombia, Suiza, España, México y Japón, para identificar a las respectivas Sociedades Nacionales de la Cruz Roja. Durante los conflictos armados, también puede identificar al personal y los servicios sanitarios autorizados, facilitando su reconocimiento y protección. 
              .col-sm-8.col-lg-3
                figure
                  img.imgw-146(src="@/assets/curso/tema3/6.png", alt="")
          .py-4.py-lg-5.px-4.px-lg-0(titulo="Media luna roja ")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-4.mb-lg-0 Está representada por una media luna roja sobre fondo blanco. Comenzó a utilizarse en el siglo XIX y obtuvo reconocimiento internacional en 1929. Se emplea en países como Turquía, Egipto, Pakistán, Afganistán y Marruecos, cuyas Sociedades Nacionales utilizan este distintivo. Cumple las mismas funciones de identificación y protección que la cruz roja, especialmente en actividades sanitarias y humanitarias autorizadas. 
              .col-sm-8.col-lg-4
                figure
                  img.imgw-146(src="@/assets/curso/tema3/7.png", alt="")
          .py-4.py-lg-5.px-4.px-lg-0(titulo="Cristal rojo ")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-4.mb-lg-0 Está formado por un marco rojo en forma de rombo sobre fondo blanco. Fue incorporado en 2005 para ofrecer una alternativa cuando los otros emblemas puedan generar dificultades de aceptación o reconocimiento. Un ejemplo es la organización humanitaria israelí Magen David Adom, que puede utilizar el cristal rojo en operaciones internacionales conforme a las disposiciones aplicables. También puede ser empleado por otros servicios sanitarios autorizados. 
              .col-sm-8.col-lg-4
                figure
                  img.imgw-146(src="@/assets/curso/tema3/8.png", alt="")

    separador
    #t_3_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.3 Características
 
    img(src="@/assets/curso/tema3/9.png", alt="", data-aos="zoom-in-down")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.bg-terciario-t10
          p.mb-0 El emblema de la Misión Médica cuenta con características gráficas específicas que permiten su identificación y reconocimiento en diferentes escenarios de atención sanitaria. Su diseño responde a criterios de uniformidad, visibilidad y claridad, establecidos en la normativa colombiana para garantizar un uso adecuado y evitar interpretaciones o modificaciones indebidas. A continuación, se presentan los elementos que conforman este distintivo y las especificaciones que deben respetarse para conservar su identidad y finalidad protectora.

    .row.justify-content-center
      .col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Tabla 7.
          span Características del emblema
        .tabla-a.color-acento-contenido.tabla-a--text-left
          table
            thead
              tr(style="background-color: #F3F6FE")
                th Elemento 
                th(colspan="3") Descripción 
            tbody
              tr(style="background-color: #FFFFFF")
                td #[strong Forma]
                td(colspan="3") Rectángulo rojo de orientación vertical que contiene los elementos gráficos y el nombre del distintivo. 
              tr(style="background-color: #E8EFFE")
                td #[strong Símbolo central]
                td(colspan="3") Círculo azul con una cruz blanca formada por cinco cuadrados iguales, sin tocar los bordes del círculo. 
              tr(style="background-color: #FFFFFF")
                td #[strong Colores]
                td(colspan="3") Rojo para el rectángulo, azul para el círculo y blanco para la cruz y las letras. 
              tr(style="background-color: #E8EFFE")
                td #[strong Tipografía]
                td(colspan="3") Letra Arial, con la expresión «MISIÓN MÉDICA» en mayúsculas, centrada y distribuida en dos líneas. 
              tr(style="background-color: #FFFFFF")
                td #[strong Dimensiones]
                td(colspan="3") Proporciones establecidas en el Manual de Misión Médica para conservar la uniformidad del diseño. 
              tr(style="background-color: #E8EFFE")
                td #[strong Visibilidad]
                td(colspan="3") Debe ubicarse en lugares visibles y puede utilizar materiales reflectivos para facilitar su identificación. 
              tr(style="background-color: #FFFFFF")
                td #[strong Uso autorizado]
                td(colspan="3") Identificar al personal y los bienes sanitarios que cumplan las condiciones establecidas por la normativa. 

    .fullwidth-bg.fullwidth-bg--1
    separador
    #t_3_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.4 Especificaciones del emblema 

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-5.z-2
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/2.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El emblema de la Misión Médica en Colombia debe conservar unas características gráficas uniformes que faciliten su identificación y eviten modificaciones que puedan generar confusión. La Resolución 4481 de 2012 establece las especificaciones de diseño y utilización, complementadas por las orientaciones de la Circular 031 de 2025 del Ministerio de Salud y Protección Social, como se representa a continuación: 

    .row.justify-content-center.align-items-center.z-2
      .col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 4.
          span Especificaciones del logo de Misión Médica
        img.mb-2.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema3/10-mob.png", alt="La figura presenta las especificaciones gráficas del emblema de la Misión Médica en Colombia, destacando los elementos que permiten conservar su identidad visual y facilitar su reconocimiento. En el centro aparece el distintivo oficial, acompañado de tres apartados que explican las condiciones establecidas para su correcta reproducción. La información resalta la importancia de mantener un diseño uniforme, respetar las proporciones y utilizar los elementos gráficos autorizados. En conjunto, la imagen permite comprender cómo estas especificaciones contribuyen a evitar modificaciones indebidas y favorecen la identificación del personal, las instalaciones y los recursos destinados a la atención sanitaria.")
        img.mb-2.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema3/10.png", alt="La figura presenta las especificaciones gráficas del emblema de la Misión Médica en Colombia, destacando los elementos que permiten conservar su identidad visual y facilitar su reconocimiento. En el centro aparece el distintivo oficial, acompañado de tres apartados que explican las condiciones establecidas para su correcta reproducción. La información resalta la importancia de mantener un diseño uniforme, respetar las proporciones y utilizar los elementos gráficos autorizados. En conjunto, la imagen permite comprender cómo estas especificaciones contribuyen a evitar modificaciones indebidas y favorecen la identificación del personal, las instalaciones y los recursos destinados a la atención sanitaria.")

    separador
    #t_3_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.5 Usos 

    p.mb-5.z-2 El emblema de la Misión Médica debe utilizarse exclusivamente en actividades sanitarias autorizadas, procurando que permanezca visible y que no se confunda con otros símbolos institucionales o comerciales. Su ubicación varía según el personal, las instalaciones y los recursos que requieran identificación. 

    .row.justify-content-center.align-items-stretch.z-2
      .col-sm-6.col-lg-4.mb-4
        .bg-primario-p10.p-4.rounded-4.custom-card.h-100.shadow-sm
          figure
            img.custom-card__img(src="@/assets/curso/tema3/11.png")
          h5.mb-0 Personal sanitario
          p.mb-0 Puede portarse en chalecos blancos, camisetas y otras prendas de identificación, acompañado de la tarjeta correspondiente y sin compartir espacio con publicidad o logotipos ajenos. 
      .col-sm-6.col-lg-4.mb-4
        .bg-primario-p10.p-4.rounded-4.custom-card.h-100.shadow-sm
          figure
            img.custom-card__img(src="@/assets/curso/tema3/12.png")
          h5.mb-0 Transporte sanitario
          p.mb-0 Debe ubicarse en el techo, los costados, la parte delantera y posterior de los vehículos permanentes autorizados, facilitando su reconocimiento desde diferentes direcciones. 
      .col-sm-6.col-lg-4.mb-4
        .bg-primario-p10.p-4.rounded-4.custom-card.h-100.shadow-sm
          figure
            img.custom-card__img(src="@/assets/curso/tema3/13.png")
          h5.mb-0 Instituciones de salud
          p.mb-0 Puede instalarse en paredes exteriores y techos de hospitales, clínicas, centros y puestos de salud autorizados. 
      .col-sm-6.col-lg-4.mb-4
        .bg-primario-p10.p-4.rounded-4.custom-card.h-100.shadow-sm
          figure
            img.custom-card__img(src="@/assets/curso/tema3/14.png")
          h5.mb-0 Actividades temporales
          p.mb-0 Puede utilizarse en banderas o pendones durante jornadas sanitarias autorizadas, retirándolos al finalizar las actividades. 
      .col-sm-6.col-lg-4.mb-4
        .bg-primario-p10.p-4.rounded-4.custom-card.h-100.shadow-sm
          figure
            img.custom-card__img(src="@/assets/curso/tema3/15.png")
          h5.mb-0 Ayudas humanitarias y sanitarias
          p.mb-0 Puede identificar determinados envíos de asistencia, conforme a las competencias del Ministerio de Salud y las secretarías de Salud. 


</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
