/* =========================================================================
   MIS TRABAJOS · archivo de datos
   -------------------------------------------------------------------------
   Aquí están TODOS los proyectos del portafolio. Para agregar, quitar o
   corregir un trabajo, edita solo este archivo: el diseño se arma solo.

   - El orden del arreglo es el orden en que aparecen las tarjetas.
   - En la página de Inicio se muestran los 3 primeros con destacado: true.
   - Si "imagen" está vacía, el sitio dibuja una portada con el nombre del
     proyecto y los colores del sitio (no uses imágenes de stock).
   - Los botones "Ver demo" y "Ver código" SOLO aparecen si pones un enlace.
   - Para ocultar un proyecto sin borrarlo, pon visible: false.
   - GALERÍA: si llenas "capturas", la tarjeta muestra el botón
     "Ver capturas" y se abre una galería para ver todas las imágenes.
     Guarda las imágenes en img/proyectos/<id-del-proyecto>/ (mejor .webp
     o .jpg, de unos 1200 px de ancho) y escribe su ruta exacta.
     Ojo: GitHub distingue mayúsculas y minúsculas en los nombres.

   Categorías válidas (para los filtros):
     "Web", "Móvil", "Bases de datos", "Educativo / IA"

   ---------------- PLANTILLA PARA UN PROYECTO NUEVO ----------------------
   Copia este bloque, quítale los comentarios y pégalo dentro del arreglo:

   {
     id: "mi-proyecto",                    // sin espacios ni tildes
     nombre: "Nombre del proyecto",
     descripcion: "Qué hace, en una o dos oraciones cortas.",
     categorias: ["Web"],                  // una o varias de la lista
     rol: "Qué hiciste tú",
     tecnologias: ["HTML", "CSS", "JavaScript"],
     estado: "Académico",                  // ej.: Académico, En desarrollo, Grupal
     imagen: "img/proyectos/mi-proyecto.webp",  // o "" para portada automática
     alt: "Captura de la pantalla principal de Nombre del proyecto",
     demo: "",                             // https://... o "" si no hay
     codigo: "",                           // https://github.com/Ronaldtipan/... o ""
     capturas: [                           // [] si no tienes capturas
       { src: "img/proyectos/mi-proyecto/1.webp", texto: "Pantalla de inicio" },
       { src: "img/proyectos/mi-proyecto/2.webp", texto: "Formulario de registro" }
     ],
     destacado: false,
     visible: true
   },
   ======================================================================= */

window.PROYECTOS = [
  {
    id: "edutec",
    nombre: "EduTec",
    descripcion: "Plataforma web interactiva para aprender Arquitectura Computacional desde cero, con lecciones, simuladores, explorador 3D, quizzes y el tutor ArquiBot.",
    categorias: ["Educativo / IA", "Web"],
    rol: "Diseño UX y desarrollo completo",
    tecnologias: ["JavaScript", "HTML", "CSS", "Three.js", "SVG", "localStorage"],
    estado: "Proyecto propio",
    imagen: "img/edutec/captura-inicio.webp",
    alt: "Panel de inicio de EduTec con nivel, racha, insignias y progreso por módulo",
    demo: "proyectos/edutec/index.html",
    codigo: "",
    capturas: [
      { src: "img/edutec/captura-inicio.webp", texto: "Panel de inicio con progreso, nivel, racha e insignias" },
      { src: "img/edutec/captura-mini-cpu.webp", texto: "Mini CPU: el ciclo de instrucción paso a paso" },
      { src: "img/edutec/captura-compuertas.webp", texto: "Laboratorio de compuertas lógicas (tema oscuro)" },
      { src: "img/edutec/captura-leccion.webp", texto: "Lección con diagrama y el chat tutor ArquiBot" }
    ],
    destacado: true,
    visible: true
  },
  {
    id: "sistema-enfermeria",
    nombre: "Sistema de enfermería ISTPET",
    descripcion: "Sistema web de agendamiento de citas médicas con roles de administrador, doctor, estudiante y enfermería: agenda por turnos, historial médico, carga laboral e inventario de farmacia.",
    categorias: ["Web", "Bases de datos"],
    rol: "Desarrollo y documentación (proyecto PAIT en dupla)",
    tecnologias: ["PHP", "MySQL", "CSS", "SMTP"],
    estado: "Académico",
    imagen: "img/proyectos/sistema-enfermeria/1.webp",
    alt: "Página de inicio del sistema de agendamiento de citas médicas del ISTPET",
    demo: "",          // pon aquí la dirección de tu sitio en Hostinger
    codigo: "",
    capturas: [
      { src: "img/proyectos/sistema-enfermeria/1.webp", texto: "Página de inicio del sistema" },
      { src: "img/proyectos/sistema-enfermeria/2.webp", texto: "Estudiante: solicitar una cita eligiendo malestar y turno" },
      { src: "img/proyectos/sistema-enfermeria/3.webp", texto: "Estudiante: historial de citas con diagnóstico y comprobante" },
      { src: "img/proyectos/sistema-enfermeria/4.webp", texto: "Doctor: resumen del día y agenda" },
      { src: "img/proyectos/sistema-enfermeria/5.webp", texto: "Doctor: citas por aceptar, reagendar o atender" },
      { src: "img/proyectos/sistema-enfermeria/6.webp", texto: "Administrador: calendario mensual de citas" },
      { src: "img/proyectos/sistema-enfermeria/7.webp", texto: "Administrador: carga laboral de los doctores con recomendaciones" },
      { src: "img/proyectos/sistema-enfermeria/8.webp", texto: "Enfermería: inventario, stock bajo y lotes por vencer" },
      { src: "img/proyectos/sistema-enfermeria/9.webp", texto: "Enfermería: catálogo de productos y stock" }
    ],
    destacado: true,
    visible: true
  },
  {
    id: "gestor-tareas",
    nombre: "Gestor de tareas móvil",
    descripcion: "App Android para crear, editar y organizar tareas con almacenamiento local en SQLite, compilada como APK.",
    categorias: ["Móvil", "Bases de datos"],
    rol: "Desarrollo de la app",
    tecnologias: ["React Native", "Expo", "SQLite", "EAS Build"],
    estado: "Académico",
    imagen: "",
    alt: "",
    demo: "",
    codigo: "",
    destacado: true,
    visible: true
  },
  {
    id: "laravel-api",
    nombre: "Gestión de usuarios + API REST en Laravel",
    descripcion: "CRUD de usuarios con patrón MVC, vistas Blade, validaciones, migraciones y seeders; además, una API REST de productos desplegada en Render.",
    categorias: ["Web"],
    rol: "Desarrollo backend y frontend",
    tecnologias: ["Laravel", "PHP", "Blade", "Eloquent", "MySQL", "Bootstrap", "Render"],
    estado: "Académico",
    imagen: "",
    alt: "",
    demo: "",
    codigo: "",
    destacado: false,
    visible: true
  },
  {
    id: "shoppet",
    nombre: "ShopPET · base de datos híbrida",
    descripcion: "Arquitectura de datos para una tienda en línea de mascotas: productos, clientes y órdenes en SQL; reseñas e historial de navegación en NoSQL.",
    categorias: ["Bases de datos"],
    rol: "Análisis, modelado lógico y justificación",
    tecnologias: ["MySQL", "MongoDB", "Modelado de datos"],
    estado: "Académico",
    imagen: "",
    alt: "",
    demo: "",
    codigo: "",
    destacado: false,
    visible: true
  },
  {
    id: "repuestos",
    nombre: "Catálogo de repuestos multibodega",
    descripcion: "Catálogo web de repuestos de vehículos con consulta de stock en varias bodegas, carrito y confirmación del pedido por WhatsApp.",
    categorias: ["Web", "Bases de datos"],
    rol: "Desarrollo",
    tecnologias: ["Python", "HTML", "Firebase"],
    estado: "Académico",
    imagen: "",
    alt: "",
    demo: "",
    codigo: "",
    destacado: false,
    visible: true
  },
  {
    id: "banco-chillo",
    nombre: "banco_chillo · banca web",
    descripcion: "Banca web desarrollada en equipo. Me encargo del rol Cajero y de tareas de API Gateway y DevOps.",
    categorias: ["Web"],
    rol: "Colaborador: historias de usuario (Cajero), API Gateway y DevOps",
    tecnologias: ["YARP", "Docker", "Postman", "Render", "GitHub"],
    estado: "Grupal · en desarrollo",
    imagen: "",
    alt: "",
    demo: "",
    codigo: "",
    destacado: false,
    visible: true
  },
  {
    id: "ecodroide",
    nombre: "EcoDroide ISTPET",
    descripcion: "Contenedor de reciclaje con forma de robot Android, desarrollado para la asignatura de Educación Ambiental del ISTPET.",
    categorias: ["Educativo / IA"],
    rol: "Diseño y elaboración del proyecto",
    tecnologias: ["Educación ambiental", "Diseño", "Reciclaje"],
    estado: "Académico",
    imagen: "",
    alt: "",
    demo: "",
    codigo: "",
    destacado: false,
    visible: true
  }
];
