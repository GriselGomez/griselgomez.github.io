// ============================================================
//  DATOS DEL PORTAFOLIO
//  Este es el archivo para agregar cursos o cambiar respuestas.
//  Los textos van entre comillas y cada renglón termina con coma.
// ============================================================

// CURSOS Y CERTIFICADOS
// Para agregar uno, copiá un renglón completo, pegalo abajo y cambiá los textos.
//   lugar: dónde lo hiciste, y el año. Si no lo sabés, dejá las comillas vacías: ''
//   foto:  el nombre de la imagen, guardada en esta misma carpeta. Por ejemplo: 'excel.jpg'
//          Antes de subirla, tapá tu DNI si aparece en el certificado.
const CURSOS = [
  { nombre: 'Excel', lugar: '', foto: '' },
  { nombre: 'Reparación de impresoras', lugar: '', foto: '' },
  { nombre: 'Reparación de PlayStation 2', lugar: '', foto: '' },
];

// TERMINAL
// A la izquierda va el comando; a la derecha, los renglones que responde.
const RESPUESTAS = {
  'sobre-mi': ['Estudio Analista y Diseñador de Software en la FAEN, Formosa. En 2027 curso tercer año, el último de la carrera.', 'Analizar y programar me gustó siempre. Era algo que tenía pendiente.'],
  'proyectos': ['Formosa Alerta: la altura del río y los avisos oficiales.', 'Turnos Salud: turnos médicos desde el celular.', 'Más abajo podés probar los dos.'],
  'cursos': CURSOS.map(c => c.lugar ? `${c.nombre} (${c.lugar})` : c.nombre), // Sale solo de la lista de arriba.
  'equipo': ['Trabajé con Scrum: sprints, tareas en Trello y revisión de cada cambio en GitHub.'],
  'futuro': ['Terminar los finales y seguir aprendiendo lenguajes.'],
  'contacto': ['griseldagomez.dev@gmail.com', 'github.com/GriselGomez'],
};

// PANTALLAS DE LOS CELULARES EN 3D
// foto: la imagen, guardada en esta misma carpeta. texto: lo que se lee al lado.
const PANTALLAS = {
  alerta: [
    { foto: 'alerta-rio.jpg', texto: 'La altura del río y su tendencia' },
    { foto: 'alerta-grafico.jpg', texto: 'Cómo creció en 30 días' },
    { foto: 'alerta-avisos.jpg', texto: 'Avisos con su fuente' },
    { foto: 'alerta-ayuda.jpg', texto: 'A quién llamar' },
  ],
  // Capturas reales de la aplicación. No usar pantallas que muestren DNI, correo o celular.
  turnos: [
    { foto: 'turnos-bienvenida.jpg', texto: 'La bienvenida' },
    { foto: 'turnos-inicio.jpg', texto: 'Elegís la especialidad' },
    { foto: 'turnos-horarios.jpg', texto: 'Elegís día y horario' },
    { foto: 'turnos-confirmado.jpg', texto: 'Turno confirmado' },
    { foto: 'turnos-mis-turnos.jpg', texto: 'Tus próximos turnos' },
  ],
};
