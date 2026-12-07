<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Normatividad vigente de la Misión Médica 

    img(src="@/assets/curso/tema2/1.png", alt="", data-aos="zoom-in-down")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.bg-terciario-t10
          p.mb-0 La protección de quienes prestan servicios de salud se encuentra respaldada por un conjunto de disposiciones internacionales y nacionales que buscan garantizar el respeto por la vida, la dignidad humana y la continuidad de la atención sanitaria, especialmente en situaciones de conflicto armado y violencia. Este marco jurídico establece responsabilidades, garantías y límites de actuación que permiten desarrollar las actividades humanitarias en condiciones de mayor seguridad.

    .bg-primario-p10.p-4.rounded-4.py-3
      p.mb-0 Conocer estas disposiciones es fundamental para comprender su aplicación en el contexto colombiano y reconocer la importancia de su cumplimiento en la protección del personal sanitario, los pacientes y los recursos destinados a la atención en salud.

    separador
    #t_2_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.1 Derecho Internacional Humanitario 

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/2.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El Derecho Internacional Humanitario (DIH) es el conjunto de normas internacionales que busca limitar los efectos de los conflictos armados, proteger a las personas que no participan o han dejado de participar en las hostilidades y restringir los medios y métodos utilizados durante la guerra. Su finalidad es reducir el sufrimiento humano y preservar la vida, la integridad y la dignidad de las personas afectadas, estableciendo obligaciones que deben respetarse incluso en situaciones de enfrentamiento armado. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.png")
        h3.titulo-con-imagen__texto Medidas de respeto y protección establecidas por el Derecho Internacional Humanitario (DIH)

    .bg-contenido-a5.p-4.p-lg-0.ps-lg-4.rounded-4.py-3.mb-5
      .row.justify-content-center.align-items-center
        .col-lg-10
          p.mb-0 El Derecho Internacional Humanitario establece medidas especiales para proteger al personal, las instalaciones y los medios de transporte sanitario durante los conflictos armados, favoreciendo la continuidad de la atención y el respeto por la vida humana.
        .col-lg-2.d-none.d-lg-block
          figure
            img(src="@/assets/curso/tema2/3.png", alt="", data-aos="zoom-in-down")
        
    .row.justify-content-center.cursor-pointer.z-2.mb-5
      .col-sm-9.col-lg-6.col-xl-4.mb-4.mb-xl-0
        .crd_hover_txt
          .indicador--hover
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/4.png", alt="")
          .crd_hover_txt--body
            h4.mb-4 Personal sanitario
            p Debe ser respetado y protegido frente a ataques, amenazas e interferencias indebidas, permitiéndole atender a las personas heridas o enfermas sin discriminación. 
            p.mb-0 #[strong Ejemplo]: en una zona rural afectada por enfrentamientos, una enfermera atiende a una persona herida sin sufrir amenazas ni impedimentos por parte de los actores armados. 
      .col-sm-9.col-lg-6.col-xl-4.mb-4.mb-xl-0
        .crd_hover_txt
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/5.png", alt="")
          .crd_hover_txt--body
            h4.mb-4 Unidades médicas 
            p Los hospitales, centros de salud y demás instalaciones sanitarias deben ser respetados y protegidos para garantizar la atención de pacientes durante los conflictos armados. 
            p.mb-0 #[strong Ejemplo]: durante enfrentamientos en un municipio, los actores armados respetan las instalaciones de un centro de salud y permiten que continúe atendiendo a la comunidad. 
      .col-sm-9.col-lg-6.col-xl-4.mb-4.mb-xl-0
        .crd_hover_txt
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/6.png", alt="")
          .crd_hover_txt--body
            h4.mb-4 Medios de transporte sanitario 
            p Las ambulancias y demás transportes sanitarios protegidos no deben ser atacados ni sometidos a obstáculos arbitrarios que impidan el traslado de personas heridas o enfermas. 
            p.mb-0 #[strong Ejemplo]: una ambulancia traslada a un paciente desde una vereda hasta un hospital, mientras los actores armados respetan su desplazamiento y evitan retrasos injustificados. 
    
    p.mb-0 Estas garantías buscan facilitar la prestación de servicios de salud sin ataques ni interferencias indebidas, independientemente de la condición de las personas atendidas. 
    p.mb-5 El DIH también es conocido como derecho de la guerra o derecho de los conflictos armados, y constituye un marco jurídico obligatorio para los Estados firmantes.  

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.png")
        h3.titulo-con-imagen__texto Historia del Derecho Internacional Humanitario

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-8.col-lg-5
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema2/7.png", alt="" data-aos="zoom-in-down")
      .col-lg-7
        p El Derecho Internacional Humanitario (DIH) surgió en el siglo XIX como respuesta a las consecuencias de los conflictos armados. Uno de los hechos que impulsó su creación fue la Batalla de Solferino, ocurrida en 1859, donde Henry Dunant, empresario suizo, presenció el sufrimiento de miles de soldados heridos sin atención médica.  
        .bg-primario-p10.rounded-4.p-4.py-3.mb-3
          p.mb-0 Esta experiencia motivó la aprobación del primer Convenio de Ginebra en 1864, que estableció normas para proteger a los heridos en combate y la creación del Comité Internacional de Socorro, conocido en la actualidad como Comité Internacional de la Cruz Roja. (CICR,2016). 
        p.mb-0 Con el paso de los años y debido a los cambios en los conflictos armados, estas normas fueron ampliándose. Después de la Segunda Guerra Mundial, los Estados revisaron el sistema existente y, en 1949, aprobaron cuatro nuevos Convenios de Ginebra, que fortalecieron la protección de los heridos y enfermos, los náufragos, los prisioneros de guerra y, por primera vez en un convenio específico para protección a la población civil.  

    .row.justify-content-center
      .col-lg-10.col-xl-8
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Tabla 1.
          span Convenios de Ginebra de 1949
        .tabla-a.color-acento-contenido.tabla-a--text-left.mb-5
          table
            thead
              tr(style="background-color: #F3F6FE")
                th Convenio
                th(colspan="2") Dirigido a
            tbody
              tr(style="background-color: #FFFFFF")
                td #[strong I Convenio de Ginebra]
                td(colspan="2") Protección de heridos en el campo de batalla
              tr(style="background-color: #E8EFFE")
                td #[strong II Convenio de Ginebra]
                td(colspan="2") Tratamiento de los náufragos: víctimas de guerras navales
              tr(style="background-color: #FFFFFF")
                td #[strong III Convenio de Ginebra]
                td(colspan="2") Tratamiento de los prisioneros de guerra.
              tr(style="background-color: #E8EFFE")
                td #[strong IV Convenio de Ginebra]
                td(colspan="2") Protección de población civil

    .bg-terciario-t5.p-4.rounded-4.py-3.mb-5
      p.mb-0.text-center Más adelante, en 1977, se adoptaron dos protocolos adicionales que ampliaron estas garantías en los conflictos armados internacionales y no internacionales. (CICR,2016): 

    .row.justify-content-center
      .col-lg-10.col-xl-8
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Tabla 2.
          span Protocolos adicionales de 1977 
        .tabla-a.color-acento-contenido.tabla-a--text-left.mb-5
          table
            thead
              tr(style="background-color: #F3F6FE")
                th Protocolo adicional
                th(colspan="2") Objetivo
            tbody
              tr(style="background-color: #FFFFFF")
                td #[strong Protocolo Adicional I]
                td(colspan="2") Unifica el derecho de la Haya y el Derecho de Ginebra. Modifica la protección de las víctimas en conflictos internacionales 
              tr(style="background-color: #E8EFFE")
                td #[strong Protocolo Adicional II]
                td(colspan="2") Aborda el Artículo 3 común a los convenios de Ginebra ampliando su aplicación a los conflictos armados no internacionales. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.png")
        h3.titulo-con-imagen__texto Aplicación del Derecho Internacional Humanitario- DIH 

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/8.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El Derecho Internacional Humanitario se aplica exclusivamente en situaciones de conflicto armado, ya sean de carácter internacional (conflictos entre Estados) o no internacional (conflictos al interior de un Estado). El DIH no es aplicable en contextos de disturbios internos, tensiones sociales o situaciones de criminalidad y delincuencia común, en estos casos aplican los derechos humanos y las normas que contempla el Estado para su regulación. (CICR,2016). 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.png")
        h3.titulo-con-imagen__texto Finalidad del Derecho Internacional Humanitario- DIH 

    .bloque-texto-g.bloque-texto-g--inverso.color-primario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/9.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La finalidad del DIH radica en la protección de la vida, la integridad física y la dignidad de las personas afectadas por los conflictos armados. El DIH busca reducir el sufrimiento humano, poner límite al uso de medios y métodos de combate que ocasionan daños excesivos y establecer condiciones mínimas de respeto entre las partes en conflicto. Cabe resaltar que estas normas no tienen como propósito prohibir la guerra, sino regular su desarrollo, imponiendo límites claros a las acciones de los actores armados. (CICR,2016). 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.png")
        h3.titulo-con-imagen__texto Principios del Derecho Internacional Humanitario  

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/10.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Los principios constituyen el eje fundamental del DIH y se encargan de orientar la aplicación de este en situaciones concretas. La obligación de respetar estos principios recae sobre las partes en conflicto, es decir, es a los actores del conflicto, a quienes les corresponde su cumplimiento y respeto. La siguiente figura presenta, de manera resumida, los principios del Derecho Internacional Humanitario que orientan la actuación de las partes en conflicto. Estos principios permiten comprender cómo se busca proteger a las personas, limitar los efectos de las hostilidades y reducir el sufrimiento humano en medio de los conflictos armados. 

    .fullwidth-bg.fullwidth-bg--1
      .row.justify-content-center.align-items-center.z-2.mb-5
        .col-lg-10.col-xl-8
          .titulo-sexto.color-acento-contenido.mb-4
            h5 Figura 2.
            span Principios del Derecho Internacional Humanitario
          img.mb-2.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema2/11-mob.png", alt="La figura presenta los principios fundamentales del Derecho Internacional Humanitario y su importancia para orientar la conducta de las partes en conflicto. Mediante cinco elementos relacionados, se destacan las disposiciones que buscan proteger a las personas, reducir el sufrimiento humano y establecer límites durante las hostilidades. La imagen incorpora una escena de asistencia humanitaria que refuerza el respeto por la vida. En conjunto, permite comprender cómo estos principios se complementan para disminuir las consecuencias de los enfrentamientos armados.")
          img.mb-2.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema2/11.png", alt="La figura presenta los principios fundamentales del Derecho Internacional Humanitario y su importancia para orientar la conducta de las partes en conflicto. Mediante cinco elementos relacionados, se destacan las disposiciones que buscan proteger a las personas, reducir el sufrimiento humano y establecer límites durante las hostilidades. La imagen incorpora una escena de asistencia humanitaria que refuerza el respeto por la vida. En conjunto, permite comprender cómo estos principios se complementan para disminuir las consecuencias de los enfrentamientos armados.")

    separador
    #t_2_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.2 Derechos humanos

    
    img(src="@/assets/curso/tema2/12.png", alt="", data-aos="zoom-in-down")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.bg-terciario-t10
          p.mb-0 Los derechos humanos son las garantías y libertades fundamentales que corresponden a todas las personas por el solo hecho de ser humanas, sin distinción de nacionalidad, origen, sexo, religión, condición social o cualquier otra característica. Su finalidad es proteger la vida, la dignidad, la libertad, la igualdad y el bienestar de las personas, promoviendo condiciones que permitan su desarrollo integral. Estos derechos son universales, inherentes, interdependientes e indivisibles, y deben ser respetados y garantizados por los Estados. 

    .bg-contenido-a5.p-4.p-xl-0.ps-xl-4.rounded-4.py-3.mb-5
      .row.justify-content-center.align-items-center
        .col-lg-10
          p.mb-0 En el contexto de la Misión Médica, los derechos humanos constituyen un fundamento esencial para garantizar el acceso a la atención sanitaria, proteger la integridad de los pacientes y preservar la seguridad del personal de salud. Su aplicación adquiere especial importancia en situaciones de violencia, emergencias y conflictos armados, donde la prestación de los servicios puede verse afectada. A diferencia del Derecho Internacional Humanitario, que se aplica específicamente durante los conflictos armados, los derechos humanos rigen en todo momento, tanto en tiempos de paz como durante situaciones de conflicto, con las limitaciones y excepciones permitidas por el derecho internacional. 
        .col-lg-2.d-none.d-lg-block
          figure
            img(src="@/assets/curso/tema2/13.png", alt="", data-aos="zoom-in-down")
    
    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-xl-8
        TabsA.color-acento-botones
          .tarjeta.bg-contenido-a5.p-4(titulo="Derecho a la vida")
            figure
              img.imgh-130.mb-4(src="@/assets/curso/tema2/15.png", alt="")
            p.mb-0 Proteger la vida de los pacientes y del personal sanitario frente a situaciones que puedan ponerla en peligro.
          .tarjeta.bg-contenido-a5.p-4(titulo="Derecho a la salud")
            figure
              img.imgh-130.mb-4(src="@/assets/curso/tema2/16.png", alt="")
            p.mb-0 Favorecer el acceso oportuno y sin discriminación a los servicios de atención sanitaria.
          .tarjeta.bg-contenido-a5.p-4(titulo="Derecho a la integridad personal")
            figure
              img.imgh-130.mb-4(src="@/assets/curso/tema2/17.png", alt="")
            p.mb-0 Proteger a las personas frente a agresiones, amenazas, torturas y otros tratos que comprometan su integridad física o psicológica.
          .tarjeta.bg-contenido-a5.p-4(titulo="Derecho a la igualdad")
            figure
              img.imgh-130.mb-4(src="@/assets/curso/tema2/18.png", alt="")
            p.mb-0 Garantizar que todas las personas reciban atención sin discriminación, de acuerdo con sus necesidades de salud.
          .tarjeta.bg-contenido-a5.p-4(titulo="Derecho a la privacidad")
            figure
              img.imgh-130.mb-4(src="@/assets/curso/tema2/19.png", alt="")
            p.mb-0 Respetar la intimidad de los pacientes y proteger la información relacionada con su estado de salud.
          .tarjeta.bg-contenido-a5.p-4(titulo="Derecho a la dignidad humana")
            figure
              img.imgh-130.mb-4(src="@/assets/curso/tema2/20.png", alt="")
            p.mb-0 Promover un trato respetuoso y humanizado, reconociendo el valor de cada persona durante la atención sanitaria.
      .col-sm-8.col-lg-4.d-none.d-xl-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema2/14.png", alt="")

    .bg-contenido-a5.p-4.p-xl-0.ps-xl-4.rounded-4.py-3
      .row.justify-content-center.align-items-center
        .col-lg-2.d-none.d-lg-block
          figure
            img.imgw-130(src="@/assets/curso/tema2/21.png", alt="", data-aos="zoom-in-down")
        .col-lg-10
          p.mb-0 En Colombia, la Ley Estatutaria 1751 de 2015 reconoce la salud como un derecho fundamental autónomo e irrenunciable y establece mecanismos para su protección. Esta norma complementa las disposiciones internacionales que respaldan la atención sanitaria y la protección de las personas.  

    separador
    #t_2_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.3 Marco normativo internacional y nacional de la Misión Médica

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/22.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La protección de la Misión Médica se fundamenta en disposiciones internacionales y nacionales que establecen garantías para el personal sanitario, las personas atendidas, las instalaciones y los medios de transporte. En Colombia, este marco comprende tratados internacionales, leyes, decretos y resoluciones que orientan la prestación de los servicios de salud, el respeto por la labor humanitaria y la prevención de situaciones que puedan ponerla en riesgo. 
    
    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.png")
        h3.titulo-con-imagen__texto Instrumentos internacionales

    .bg-contenido-a5.p-4.py-3.rounded-4.mb-5
      p.mb-0.text-center Los instrumentos internacionales establecen obligaciones para los Estados y las partes en conflicto, orientadas a proteger a las personas afectadas por las hostilidades y garantizar el respeto por la asistencia sanitaria. 

    .row.justify-content-center
      .col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Tabla 3.
          span Instrumentos internacionales
        .tabla-a.color-acento-contenido.tabla-a--text-left.mb-5
          table
            thead
              tr(style="background-color: #F3F6FE")
                th Instrumento 
                th(colspan="3") Finalidad y aplicación en la Misión Médica 
            tbody
              tr(style="background-color: #FFFFFF")
                td #[strong Convenios de Ginebra de 1949]
                td(colspan="3") Establecen normas para proteger a las personas afectadas por los conflictos armados, incluidos los heridos, enfermos, personal sanitario y unidades médicas. 
              tr(style="background-color: #E8EFFE")
                td #[strong Protocolo adicional I de 1977]
                td(colspan="3") Amplía la protección de las víctimas de conflictos armados internacionales y establece garantías para el personal, las unidades y los transportes sanitarios. 
              tr(style="background-color: #FFFFFF")
                td #[strong Protocolo adicional II de 1977]
                td(colspan="3") Fortalece la protección de las personas durante determinados conflictos armados no internacionales, incluyendo la asistencia y las unidades sanitarias. 
              tr(style="background-color: #E8EFFE")
                td #[strong Declaración Universal de Derechos Humanos de 1948]
                td(colspan="3") Reconoce derechos fundamentales relacionados con la vida, la igualdad, la seguridad y la dignidad humana. 
              tr(style="background-color: #FFFFFF")
                td #[strong Pacto Internacional de Derechos Económicos, Sociales y Culturales de 1966]
                td(colspan="3") Reconoce el derecho a disfrutar del más alto nivel posible de salud física y mental y establece obligaciones estatales relacionadas con su garantía. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-8.col-lg-5
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema2/23.png", alt="" data-aos="zoom-in-down")
      .col-lg-7
        p Estos instrumentos tienen distinta naturaleza jurídica: los Convenios y Protocolos son tratados; la Declaración Universal es una declaración internacional. Por tanto, no deben presentarse todos como leyes o resoluciones. 
        .bg-primario-p10.rounded-4.p-4.py-3
          p.mb-0 En Colombia, los Convenios de Ginebra fueron aprobados mediante la Ley 5 de 1960 y el Protocolo II mediante la Ley 171 de 1994 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.png")
        h3.titulo-con-imagen__texto Leyes nacionales

    p.mb-5 Las leyes establecen disposiciones de obligatorio cumplimiento que permiten incorporar compromisos internacionales, reconocer derechos y definir responsabilidades relacionadas con la protección y prestación de servicios sanitarios. 
    
    .row.justify-content-center
      .col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Tabla 4.
          span Marco normativo en Colombia
        .tabla-a.color-acento-contenido.tabla-a--text-left.mb-5
          table
            thead
              tr(style="background-color: #F3F6FE")
                th Ley
                th(colspan="3") Aplicación en la Misión Médica 
            tbody
              tr(style="background-color: #FFFFFF")
                td #[strong Ley 5 de 1960]
                td(colspan="3") Aprueba los cuatro Convenios de Ginebra de 1949, fundamentales para la protección de la asistencia sanitaria durante los conflictos armados. 
              tr(style="background-color: #E8EFFE")
                td #[strong Ley 171 de 1994]
                td(colspan="3") Aprueba el Protocolo adicional II, relacionado con la protección de las víctimas de conflictos armados no internacionales. 
              tr(style="background-color: #FFFFFF")
                td #[strong Ley 599 de 2000]
                td(colspan="3") Establece delitos contra personas y bienes protegidos por el DIH, incluidos comportamientos que afectan al personal y las instalaciones sanitarias. 
              tr(style="background-color: #E8EFFE")
                td #[strong Ley 1751 de 2015]
                td(colspan="3") Reconoce y regula el derecho fundamental a la salud, promoviendo el acceso oportuno, equitativo y de calidad a los servicios sanitarios. 

    .bg-primario-p10.p-4.rounded-4.py-3.mb-5.py-lg-0
      .row.justify-content-center.align-items-center
        .col-lg-10
          p.mb-0 #[strong La Ley 1751 de 2015] es especialmente importante para comprender que la atención de urgencias no debe condicionarse a autorizaciones administrativas previas que impidan su prestación. 
        .col-lg-2.col-xl-1.d-none.d-lg-block
          figure
            img(src="@/assets/curso/tema2/24.png", alt="", data-aos="zoom-in-down")

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.png")
        h3.titulo-con-imagen__texto Decretos nacionales

    p.mb-5 Los decretos reglamentarios desarrollan disposiciones legales y establecen condiciones para la organización, funcionamiento y prestación de los servicios de salud. 

    .row.justify-content-center
      .col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Tabla 5.
          span Decretos nacionales
        .tabla-a.color-acento-contenido.tabla-a--text-left.mb-5
          table
            thead
              tr(style="background-color: #F3F6FE")
                th Decreto
                th(colspan="3") Aplicación en la Misión Médica 
            tbody
              tr(style="background-color: #FFFFFF")
                td #[strong Decreto 780 de 2016]
                td(colspan="3") Compila disposiciones reglamentarias del sector Salud y Protección Social, relacionadas con la prestación de servicios, la atención de urgencias y otros aspectos del sistema sanitario. 
              tr(style="background-color: #E8EFFE")
                td #[strong Decreto 4747 de 2007]
                td(colspan="3") Constituye un antecedente de la regulación de las relaciones entre prestadores y responsables del pago, incluidos procedimientos de atención de urgencias y coordinación sanitaria. Sus disposiciones deben consultarse en la normativa compilada y modificada. 

    .fullwidth-bg.fullwidth-bg--1
    .bg-primario-p10.p-4.rounded-4.py-3.mb-5.py-xl-0.z-2
      .row.justify-content-center.align-items-center
        .col-lg-10
          p.mb-0 #[strong Precisión]: estos decretos son complementarios para comprender la organización y continuidad de la atención sanitaria. No son normas específicas de protección de la Misión Médica durante conflictos armados. El Decreto 780 de 2016 ha recibido múltiples modificaciones y debe consultarse en su versión integrada aplicable. 
        .col-lg-2.d-none.d-lg-block
          figure
            img.imgw-130(src="@/assets/curso/tema2/25.png", alt="", data-aos="zoom-in-down")

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/icon-title.png")
        h3.titulo-con-imagen__texto Resoluciones nacionales 

    p.mb-5.z-2 Las resoluciones permiten desarrollar aspectos técnicos, administrativos y operativos relacionados con la identificación, organización y protección de la Misión Médica. 

    .row.justify-content-center.z-2
      .col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Tabla 6.
          span Resoluciones nacionales
        .tabla-a.color-acento-contenido.tabla-a--text-left.mb-5
          table
            thead
              tr(style="background-color: #F3F6FE")
                th Resolución
                th(colspan="2") Aplicación en la Misión Médica 
                th Estado
            tbody
              tr(style="background-color: #FFFFFF")
                td #[strong Resolución 4481 de 2012]
                td(colspan="2") Adopta el Manual de Misión Médica y establece disposiciones sobre identificación, señalización, divulgación y uso del emblema. 
                td Referencia principal del componente formativo. 
              tr(style="background-color: #E8EFFE")
                td #[strong Resolución 1020 de 2002]
                td(colspan="2") Constituyó un antecedente en la adopción y regulación del emblema de Misión Médica en Colombia. 
                td Derogada por la Resolución 4481 de 2012. 

    .row.justify-content-center.mb-4.align-items-center.z-2
      .col-lg-8
        .bg-audio.rounded-4.p-4.py-xl-0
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
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
