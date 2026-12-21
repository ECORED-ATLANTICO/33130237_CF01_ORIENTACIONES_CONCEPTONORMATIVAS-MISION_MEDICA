<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Misión Médica

    img(src="@/assets/curso/tema1/1.png", alt="", data-aos="zoom-in-down")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.bg-terciario-t10
          p.mb-0 La protección de la vida y la atención en salud adquieren especial importancia en escenarios donde la violencia, las emergencias y otras situaciones de riesgo pueden comprometer la seguridad de las personas. En estas circunstancias, el personal sanitario debe actuar con responsabilidad, prudencia y sentido humanitario, apoyándose en principios éticos, disposiciones normativas y medidas de protección que favorezcan el desarrollo seguro de sus actividades y la continuidad de los servicios de salud. 

    separador
    
    #t_1_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.1 Concepto

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/2.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La Misión Médica se define como el conjunto de bienes, instalaciones, instituciones, transporte terrestre, aéreo, fluvial y marítimo, equipos y materiales necesarios para llevar a cabo las actividades propias de la prestación de servicios de salud, tales como, asistencia sanitaria, salud preventiva, educación en salud, administración y apoyo en la prestación de los servicios de salud, atención prehospitalaria, hospitalaria y extramural, conformado a su vez, por el personal profesional de la salud y otras disciplinas, con vinculación laboral o civil, que ejercen funciones sanitarias, en el marco de la misión humanitaria en situaciones o zonas de conflicto armado u otras situaciones de violencia que afecten la seguridad pública, desastres naturales y otras calamidades.

    .row.justify-content-center.align-items-center
      .col-lg-8
        p Más que representar únicamente al personal asistencial, como es pensado comúnmente, la Misión Médica comprende todos los componentes necesarios para garantizar la atención en salud de toda la población de manera oportuna. Se entiende entonces que, por la naturaleza de su labor, la Misión Médica requiere protección especial para garantizar la asistencia humanitaria. 
        .bg-primario-p10.p-4.rounded-4.py-3.mb-4.mb-lg-0
          p.mb-0 Esta protección debe brindarse desde el Estado y desde la sociedad, pues el incumplimiento a esta premisa ocasiona consecuencias graves para la vida y la integridad de las personas que requieren atención en salud. 
      .col-sm-8.col-lg-4.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema1/3.png", alt="")
    
    separador

    #t_1_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.2 Elementos

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-8.col-lg-5
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/4.png", alt="" data-aos="zoom-in-down")
      .col-lg-7
        p La Misión Médica está conformada por diferentes elementos que permiten desarrollar las actividades de atención en salud y garantizar la asistencia sanitaria en situaciones de conflicto armado, violencia, emergencias y desastres.
        .bg-terciario-t10.p-4.rounded-4.py-3
          p.mb-0 De acuerdo con la Resolución 4481 de 2012, estos elementos comprenden el personal, las instalaciones, las actividades y los medios de transporte destinados a proteger la vida y preservar la salud de la persona. Cada uno cumple una función fundamental en la protección de la vida y la continuidad de la atención sanitaria:  
 
    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-xl-8
        TabsA.color-acento-botones
          .tarjeta.bg-contenido-a5.p-4(titulo="Personal sanitario")
            p Comprende a los profesionales, técnicos, auxiliares y demás personas de diferentes disciplinas que desempeñan funciones relacionadas con la atención en salud, incluyendo actividades asistenciales, administrativas y de apoyo.
          .tarjeta.bg-contenido-a5.p-4(titulo="Unidades sanitarias")
            p Son las instalaciones permanentes o temporales destinadas a la prestación de servicios de salud, como hospitales, clínicas, centros de salud, puestos de atención y unidades médicas móviles.
          .tarjeta.bg-contenido-a5.p-4(titulo="Actividades sanitarias")
            p Incluyen las acciones de promoción, prevención, diagnóstico, tratamiento, rehabilitación, primeros auxilios, atención de urgencias y demás intervenciones necesarias para proteger la salud de las personas.
          .tarjeta.bg-contenido-a5.p-4(titulo="Medios de transporte sanitario")
            p Son los vehículos terrestres, aéreos, fluviales o marítimos destinados al traslado de pacientes, personal sanitario, equipos e insumos necesarios para desarrollar las actividades de atención en salud.
      .col-sm-8.col-lg-4.d-none.d-xl-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema1/5.png", alt="")
    
    separador

    #t_1_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.3 Deberes

    p Son las responsabilidades éticas, humanitarias y normativas que orientan la actuación del personal sanitario durante la prestación de servicios de salud. Su cumplimiento busca garantizar una atención segura, imparcial y humanizada, proteger la dignidad de las personas y preservar el carácter humanitario de las actividades sanitarias, especialmente en situaciones de conflicto armado, violencia y emergencias. 

    p.mb-4 De acuerdo con la Resolución 4481 de 2012, los principales deberes del personal sanitario son: 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-xl-5.d-none.d-xl-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/6.png", alt="" data-aos="zoom-in-down")
      .col-xl-7
        .bg-slider.p-4
          SlyderA(tipo="b").p-4.bg-white.rounded-4.py-5
            div
              h5 Brindar atención sin discriminación 
              p.mb-0 Atender a todas las personas sin distinción de origen, condición social, religión, nacionalidad o participación en un conflicto, priorizando exclusivamente las necesidades médicas. 
            div
              h5 Respetar y proteger a las personas 
              p.mb-0 Salvaguardar la vida, integridad y dignidad de los pacientes, heridos y enfermos, garantizando un trato humano y respetuoso. 
            div
              h5 Prestar asistencia humanitaria 
              p.mb-0 Desarrollar acciones de búsqueda, recogida, atención y asistencia de personas heridas o enfermas, dentro de las condiciones de seguridad correspondientes. 
            div
              h5 Mantener la neutralidad 
              p.mb-0 Abstenerse de participar en hostilidades o actuaciones que comprometan el carácter humanitario de la atención sanitaria. 
            div
              h5 Cumplir los principios éticos 
              p.mb-0 Actuar con responsabilidad, honestidad, respeto y compromiso profesional, procurando siempre el bienestar de las personas atendidas. 
            div
              h5 Portar la identificación correspondiente 
              p.mb-0 Utilizar los documentos de identificación y el emblema protector cuando su uso esté debidamente autorizado, facilitando el reconocimiento del personal sanitario. 
            div
              h5 Evitar el uso indebido del emblema 
              p.mb-0 Utilizar el símbolo protector únicamente para los fines autorizados, evitando cualquier actividad que comprometa su significado humanitario. 
            div
              h5 Respetar las disposiciones de seguridad 
              p.mb-0 Cumplir los protocolos de protección durante las actividades sanitarias y los desplazamientos, así como facilitar las verificaciones legalmente procedentes, respetando los derechos y garantías aplicables. 

    separador

    #t_1_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.4 Derechos

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/7.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Los derechos de la Misión Médica son garantías que buscan proteger al personal sanitario y facilitar el desarrollo de sus actividades humanitarias en situaciones de conflicto armado, violencia y emergencias. Su reconocimiento permite preservar la integridad de quienes prestan servicios de salud, garantizar la atención de las personas heridas o enfermas y evitar interferencias que comprometan el ejercicio de la labor sanitaria. De acuerdo con la Resolución 4481 de 2012, mediante la cual se adopta el Manual de Misión Médica en Colombia, se reconocen los siguientes derechos del personal sanitario: 
    
    .row.justify-content-center.align-items-center.z-2
      .col-xl-8
        SlyderF(columnas="col-lg-6")
          .tarjeta.tarjeta--gris.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema1/9.png' alt='')
            h5.mb-4.text-center Ser respetado y protegido 
            p.mb-0.text-center Recibir protección frente a amenazas, agresiones o acciones que pongan en peligro su vida, integridad y seguridad durante el ejercicio de sus funciones sanitarias. 
          .tarjeta.tarjeta--gris.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema1/9.png' alt='')
            h5.mb-4.text-center No ser atacado 
            p.mb-0.text-center No ser objeto de ataques, agresiones o actos de violencia mientras desarrolla actividades de atención y asistencia sanitaria. 
          .tarjeta.tarjeta--gris.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema1/9.png' alt='')
            h5.mb-4.text-center Acceder y prestar atención sanitaria 
            p.mb-0.text-center Desarrollar actividades de asistencia a personas heridas o enfermas, sin obstáculos arbitrarios que impidan el cumplimiento de su labor humanitaria. 
          .tarjeta.tarjeta--gris.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema1/9.png' alt='')
            h5.mb-4.text-center Disponer de los medios necesarios 
            p.mb-0.text-center Contar con equipos, medicamentos, insumos y demás recursos necesarios para brindar atención sanitaria en condiciones adecuadas. 
          .tarjeta.tarjeta--gris.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema1/9.png' alt='')
            h5.mb-4.text-center Protección frente a sanciones profesionales 
            p.mb-0.text-center No recibir castigos o sanciones por prestar atención sanitaria conforme a la ética profesional, independientemente de la condición de las personas atendidas.
          .tarjeta.tarjeta--gris.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema1/9.png' alt='')
            h5.mb-4.text-center Cumplir los principios éticos profesionales 
            p.mb-0.text-center No ser obligado a realizar procedimientos o actuaciones contrarias a los principios éticos que orientan el ejercicio de su profesión. 
          .tarjeta.tarjeta--gris.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema1/9.png' alt='')
            h5.mb-4.text-center Mantener el secreto profesional 
            p.mb-0.text-center Exigir el respeto por la confidencialidad de la información conocida durante la atención sanitaria, de acuerdo con las disposiciones legales aplicables. 
          .tarjeta.tarjeta--gris.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema1/9.png' alt='')
            h5.mb-4.text-center Identificarse como personal sanitario 
            p.mb-0.text-center Portar los documentos y distintivos de identificación correspondientes, incluido el emblema protector cuando su uso esté autorizado, para facilitar su reconocimiento durante las actividades sanitarias. 
      .col-lg-4.d-none.d-xl-block
        figure
          img(src='@/assets/curso/tema1/8.png', alt='')

    separador

    #t_1_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.5 Principios y valores éticos

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-8.col-lg-5
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/10.png", alt="" data-aos="zoom-in-down")
      .col-lg-7
        p Los principios y valores éticos orientan las decisiones y comportamientos del personal sanitario, promoviendo una atención responsable, humanizada y comprometida con el bienestar de las personas. Su aplicación adquiere especial importancia cuando existen situaciones de riesgo, presiones externas o circunstancias que requieren actuar con prudencia, sensibilidad y criterio profesional. 
        .bg-primario-p10.p-4.rounded-4.py-3
          p.mb-0 El ejercicio de la labor sanitaria exige valores que orienten las decisiones y fortalezcan la confianza entre el personal de salud y las personas atendidas. Estos principios y valores promueven una actuación íntegra, justa y responsable, donde el compromiso profesional se complementa con la sensibilidad humana, como se presenta en la siguiente figura: 

    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 1.
          span Principios y valores éticos de la Misión Médica
        img.mb-2.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema1/11-mob.png", alt="La figura presenta los principios y valores éticos que orientan la actuación del personal sanitario, destacando su importancia en la toma de decisiones y en la prestación de servicios de salud. A través de siete elementos relacionados, se resaltan las conductas y compromisos que favorecen una atención responsable, equitativa y humanizada. En conjunto, la información permite comprender cómo estos fundamentos fortalecen el ejercicio profesional, la confianza de los pacientes y el respeto durante la atención sanitaria.")
        img.mb-2.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema1/11.png", alt="La figura presenta los principios y valores éticos que orientan la actuación del personal sanitario, destacando su importancia en la toma de decisiones y en la prestación de servicios de salud. A través de siete elementos relacionados, se resaltan las conductas y compromisos que favorecen una atención responsable, equitativa y humanizada. En conjunto, la información permite comprender cómo estos fundamentos fortalecen el ejercicio profesional, la confianza de los pacientes y el respeto durante la atención sanitaria.")


</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
