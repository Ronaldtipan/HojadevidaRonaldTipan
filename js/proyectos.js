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
     destacado: false,
     visible: true
   },
   ======================================================================= */

window.PROYECTOS = [
  {
    id: "arquibot",
    nombre: "ArquiBot 3.0",
    descripcion: "Tutor web interactivo para aprender Arquitectura Computacional desde cero, con lecciones, simuladores, explorador 3D, quizzes y un chat tutor.",
    categorias: ["Educativo / IA", "Web"],
    rol: "Diseño UX y desarrollo completo",
    tecnologias: ["JavaScript", "HTML", "CSS", "Three.js", "SVG", "localStorage"],
    estado: "Proyecto propio",
    imagen: "img/arquibot/captura-inicio.webp",
    alt: "Panel de inicio de ArquiBot 3.0 con nivel, racha, insignias y progreso por módulo",
    demo: "proyectos/arquibot/index.html",
    codigo: "",
    destacado: true,
    visible: true
  },
  {
    id: "sistema-enfermeria",
    nombre: "Sistema de enfermería ISTPET",
    descripcion: "Sistema web de agendamiento de citas médicas con roles de administrador, doctor y estudiante, detección de choques de horario y control del horario institucional.",
    categorias: ["Web", "Bases de datos"],
    rol: "Desarrollo y documentación (proyecto PAIT en dupla)",
    tecnologias: ["PHP", "MySQL", "CSS", "SMTP"],
    estado: "Académico",
    imagen: "",
    alt: "",
    demo: "",
    codigo: "",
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
