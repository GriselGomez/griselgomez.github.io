// ============================================================
//  DATOS DEL PORTAFOLIO
//  Este es el archivo para agregar cursos o cambiar respuestas.
//  Los textos van entre comillas y cada renglón termina con coma.
// ============================================================

// CURSOS Y CERTIFICADOS
// Para agregar uno, copiá un renglón completo, pegalo abajo y cambiá los textos.
//   grupo:  el título bajo el que aparece. Los que tienen el mismo grupo se muestran juntos.
//   nombre: el nombre del curso.
//   lugar:  dónde lo hiciste, y las horas si las sabés.
//   anio:   el año.
//   foto:   el nombre de la imagen, guardada en esta misma carpeta. Si no hay, dejá las comillas vacías: ''
//           Antes de subirla, tapá tu DNI, las firmas y el código QR. El repositorio es público.
const CURSOS = [
  { grupo: 'Informática', nombre: 'Motor de base de datos DB2 9 Express-C', lugar: 'Asistencia a conferencia, Instituto Robustiano Macedo Martínez', anio: '2007', foto: 'cert-db2.jpg' },
  { grupo: 'Informática', nombre: 'Operador de PC', lugar: 'I.N.S.I.', anio: '2005', foto: 'cert-operador-pc.jpg' },
  { grupo: 'Informática', nombre: 'Planilla electrónica', lugar: 'Instituto Informático del Noreste, 16 horas', anio: '1994', foto: 'cert-planilla-electronica.jpg' },
  { grupo: 'Informática', nombre: 'Sistema operativo DOS 6.20', lugar: 'Instituto Informático del Noreste, 10 horas', anio: '1994', foto: 'cert-dos.jpg' },
  { grupo: 'Reparación de equipos', nombre: 'Reparación de celulares', lugar: 'CEDAR, 32 horas', anio: '2024', foto: 'cert-celulares.jpg' },
  { grupo: 'Reparación de equipos', nombre: 'Reparación de PlayStation 2', lugar: 'Onda 2001, 6 horas', anio: '2011', foto: 'cert-playstation.jpg' },
  { grupo: 'Reparación de equipos', nombre: 'Reparación de impresoras', lugar: 'Onda 2001, 6 horas', anio: '2011', foto: 'cert-impresoras.jpg' },
];

// TERMINAL
// A la izquierda va el comando; a la derecha, los renglones que responde.
const RESPUESTAS = {
  'sobre-mi': ['Estudio Analista y Diseñador de Software en la FAEN, Formosa. En 2027 curso tercer año, el último de la carrera.', 'Analizar y programar me gustó siempre. Era algo que tenía pendiente.'],
  'proyectos': ['Formosa Alerta: la altura del río y los avisos oficiales.', 'Turnos Salud: turnos médicos desde el celular.', 'Más abajo podés probar los dos.'],
  'cursos': CURSOS.map(c => c.anio ? `${c.nombre} (${c.anio})` : c.nombre), // Sale solo de la lista de arriba.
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
