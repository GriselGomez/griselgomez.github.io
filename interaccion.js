// Todo lo que se mueve o responde en el portafolio.
// Cada bloque { ... } es independiente: se puede leer o borrar por separado.
const buscar = id => document.getElementById(id);
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 0) Cursos: arma las tarjetas con lo que está en datos.js. Las que tienen foto se abren en grande.
//    Si el navegador guardó una página anterior, sin esta sección, se saltea y lo demás sigue andando.
if (buscar('visor') && buscar('lista-cursos')) {
  const visor = buscar('visor');
  const conFoto = CURSOS.filter(c => c.foto);
  let actual = 0;
  const mostrar = i => {
    actual = (i + conFoto.length) % conFoto.length;
    const { nombre, lugar, anio, foto } = conFoto[actual];
    const imagen = visor.querySelector('img');
    imagen.src = foto;
    imagen.alt = `Certificado: ${nombre}`;
    visor.querySelector('p').textContent = [nombre, lugar, anio].filter(Boolean).join(' · ');
  };
  for (const boton of visor.querySelectorAll('[data-paso]')) boton.addEventListener('click', () => mostrar(actual + Number(boton.dataset.paso)));
  // Se cierra con el botón, con Escape o tocando afuera.
  visor.addEventListener('click', e => { if (e.target === visor || 'cerrar' in e.target.dataset) visor.close(); });
  visor.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') mostrar(actual + 1);
    if (e.key === 'ArrowLeft') mostrar(actual - 1);
  });

  const texto = (etiqueta, contenido, clase = '') => {
    const nodo = document.createElement(etiqueta);
    nodo.textContent = contenido;
    nodo.className = clase;
    return nodo;
  };
  for (const grupo of new Set(CURSOS.map(c => c.grupo))) {
    const lista = document.createElement('ul');
    lista.className = 'cursos';
    lista.append(...CURSOS.filter(c => c.grupo === grupo).map(curso => {
      const renglon = document.createElement('li');
      const tarjeta = document.createElement(curso.foto ? 'button' : 'div');
      tarjeta.className = 'curso';
      if (curso.foto) {
        const imagen = new Image(1500, 1040);
        imagen.loading = 'lazy';
        imagen.src = curso.foto;
        imagen.alt = 'Ver certificado:';
        tarjeta.type = 'button';
        tarjeta.append(imagen);
        tarjeta.addEventListener('click', () => { mostrar(conFoto.indexOf(curso)); visor.showModal(); });
      }
      tarjeta.append(texto('span', curso.anio, 'anio'), texto('strong', curso.nombre), texto('span', curso.lugar));
      renglon.append(tarjeta);
      return renglon;
    }));
    const bloque = document.createElement('div');
    bloque.className = 'grupo';
    bloque.append(texto('h3', grupo), lista);
    buscar('lista-cursos').append(bloque);
  }
}

// 1) Fondo de toda la página: una red de puntos conectados, como las neuronas de una IA.
//    Los puntos cercanos se unen al mouse o al dedo. Al tocar, sale una onda que los empuja.
{
  const lienzo = buscar('red');
  const dibujo = lienzo.getContext('2d');
  const DISTANCIA = 130;
  const puntero = { x: -999, y: -999 };
  let puntos = [], ondas = [], ancho = 0, alto = 0;

  const medir = () => {
    const escala = Math.min(devicePixelRatio || 1, 2);
    ancho = lienzo.clientWidth;
    alto = lienzo.clientHeight;
    lienzo.width = ancho * escala;
    lienzo.height = alto * escala;
    dibujo.setTransform(escala, 0, 0, escala, 0, 0);
    // Menos puntos en pantallas chicas, para que ande bien en cualquier celular.
    const cantidad = Math.min(90, Math.round(ancho * alto / 9000));
    puntos = Array.from({ length: cantidad }, () => ({
      x: Math.random() * ancho, y: Math.random() * alto,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      color: Math.random() < 0.5 ? '#ff6aa9' : '#ffb066',
    }));
  };

  const unir = (a, b, limite, fuerza) => {
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > limite) return;
    dibujo.globalAlpha = (1 - d / limite) * fuerza;
    dibujo.strokeStyle = a.color;
    dibujo.beginPath();
    dibujo.moveTo(a.x, a.y);
    dibujo.lineTo(b.x, b.y);
    dibujo.stroke();
  };

  const pintar = () => {
    dibujo.clearRect(0, 0, ancho, alto);
    ondas = ondas.filter(o => (o.radio += 7) < 420);
    for (const o of ondas) {
      dibujo.globalAlpha = 0.5 * (1 - o.radio / 420);
      dibujo.strokeStyle = '#ffb066';
      dibujo.beginPath();
      dibujo.arc(o.x, o.y, o.radio, 0, Math.PI * 2);
      dibujo.stroke();
    }
    puntos.forEach((p, i) => {
      for (const o of ondas) {
        const d = Math.hypot(p.x - o.x, p.y - o.y) || 1;
        if (Math.abs(d - o.radio) < 14) { p.vx += (p.x - o.x) / d * 1.6; p.vy += (p.y - o.y) / d * 1.6; }
      }
      // Después de un empujón, vuelve de a poco a su velocidad normal.
      if (Math.hypot(p.vx, p.vy) > 0.4) { p.vx *= 0.96; p.vy *= 0.96; }
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > ancho) { p.vx *= -1; p.x = Math.max(0, Math.min(ancho, p.x)); }
      if (p.y < 0 || p.y > alto) { p.vy *= -1; p.y = Math.max(0, Math.min(alto, p.y)); }
      for (let k = i + 1; k < puntos.length; k++) unir(p, puntos[k], DISTANCIA, 0.35);
      unir(p, puntero, 190, 0.9);
      dibujo.globalAlpha = 0.85;
      dibujo.fillStyle = p.color;
      dibujo.beginPath();
      dibujo.arc(p.x, p.y, 2, 0, Math.PI * 2);
      dibujo.fill();
    });
  };

  const animar = () => {
    pintar();
    requestAnimationFrame(animar); // El navegador lo frena solo si se cambia de pestaña.
  };
  const ubicar = e => { puntero.x = e.clientX; puntero.y = e.clientY; };
  const soltar = () => { puntero.x = puntero.y = -999; };

  // En la portada se ve fuerte; al bajar se suaviza para poder leer.
  const suavizar = () => {
    lienzo.style.opacity = Math.max(0.5, 1 - scrollY / innerHeight);
  };
  addEventListener('scroll', suavizar, { passive: true });
  suavizar();

  new ResizeObserver(() => { medir(); pintar(); }).observe(lienzo);
  medir();
  pintar();
  if (!sinMovimiento) {
    addEventListener('pointermove', ubicar);
    addEventListener('pointerdown', e => { ubicar(e); ondas.push({ x: puntero.x, y: puntero.y, radio: 0 }); });
    document.documentElement.addEventListener('pointerleave', soltar);
    // Con el dedo, la red se suelta al levantarlo.
    for (const fin of ['pointerup', 'pointercancel']) addEventListener(fin, e => { if (e.pointerType !== 'mouse') soltar(); });
    requestAnimationFrame(animar);
  }
}

// 2) Portada: los celulares se inclinan con el mouse y, al tocarlos, cambian de lugar.
{
  const celulares = buscar('celulares');
  const botones = [...celulares.querySelectorAll('button')];
  for (const boton of botones) {
    boton.addEventListener('click', () => {
      // Si toca el que ya está adelante, pasa el otro.
      const elegido = boton.classList.contains('adelante') ? botones.find(b => b !== boton) : boton;
      for (const b of botones) b.classList.toggle('adelante', b === elegido);
    });
  }
  if (!sinMovimiento && matchMedia('(hover: hover)').matches) {
    buscar('inicio').addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      celulares.style.transform = `perspective(1100px) rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`;
    });
  }
}

// 3) Las tarjetas aparecen al bajar. Solo se esconden las que todavía no se ven.
if (!sinMovimiento) {
  const vigia = new IntersectionObserver(entradas => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.remove('escondida');
      vigia.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -40px' });
  for (const tarjeta of document.querySelectorAll('article, .terminal, .grupo')) {
    if (tarjeta.getBoundingClientRect().top < innerHeight) continue;
    tarjeta.classList.add('aparece', 'escondida');
    vigia.observe(tarjeta);
  }
}

// 4) Menú: marca la sección que se está leyendo.
{
  const enlaces = [...document.querySelectorAll('nav div a')];
  const secciones = enlaces.map(a => document.querySelector(a.getAttribute('href')));
  const marcar = () => {
    let actual = -1;
    secciones.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) actual = i; });
    if (scrollY + innerHeight > document.documentElement.scrollHeight - 4) actual = secciones.length - 1;
    enlaces.forEach((a, i) => i === actual ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', marcar, { passive: true });
  marcar();
}

// 5) Simulador del río, con los niveles de Puerto Pilcomayo.
{
  const ALERTA = 5.35, EVACUACION = 6, FONDO = 2, TOPE = 10;
  const control = buscar('nivel');
  const mostrar = () => {
    const metros = Number(control.value);
    buscar('agua').style.height = `${(metros - FONDO) / (TOPE - FONDO) * 100}%`;
    buscar('altura').textContent = `${metros.toFixed(2).replace('.', ',')} m`;
    const [texto, clase] =
      metros >= EVACUACION ? ['Sobre el nivel de evacuación', 'evacuacion'] :
      metros >= ALERTA ? ['Sobre el nivel de alerta', 'alerta'] :
      ['Debajo del nivel de alerta', ''];
    const estado = buscar('estado');
    if (estado.textContent !== texto) estado.textContent = texto;
    buscar('simulador').dataset.estado = clase;
  };
  control.addEventListener('input', mostrar);
  buscar('lectura').addEventListener('click', () => { control.value = 9.24; mostrar(); });
  mostrar();
}

// 6) Demostración de Turnos Salud. Los médicos son ficticios, los mismos de la aplicación.
{
  const MEDICOS = {
    'Clínica Médica': 'Dra. Mariana López',
    'Pediatría': 'Dra. Carolina Ayala',
    'Odontología': 'Dra. Paula Villalba',
  };
  const HORARIOS = ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30'];

  // Los próximos tres días hábiles, desde mañana.
  const dias = [];
  for (const d = new Date(); dias.length < 3;) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() % 6 !== 0) dias.push(d.toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'numeric' }));
  }
  const elegido = { especialidad: 'Clínica Médica', dia: dias[0], hora: null };

  // Algunos horarios salen ocupados, distintos para cada médico y día.
  const ocupado = i => (i + dias.indexOf(elegido.dia) + Object.keys(MEDICOS).indexOf(elegido.especialidad)) % 3 === 1;

  const opciones = (id, lista, campo, estaOcupado = () => false) => {
    buscar(id).replaceChildren(...lista.map((texto, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = texto;
      b.disabled = estaOcupado(i);
      if (b.disabled) b.setAttribute('aria-label', `${texto}, ocupado`);
      b.setAttribute('aria-pressed', elegido[campo] === texto);
      b.addEventListener('click', () => {
        elegido[campo] = texto;
        if (campo !== 'hora') elegido.hora = null; // Al cambiar el día o el médico, cambian los horarios.
        mostrar();
        buscar(id).children[i].focus({ preventScroll: true });
      });
      return b;
    }));
  };

  const mostrar = () => {
    opciones('especialidades', Object.keys(MEDICOS), 'especialidad');
    opciones('dias', dias, 'dia');
    opciones('horarios', HORARIOS, 'hora', ocupado);
    buscar('medico').textContent = MEDICOS[elegido.especialidad];
    buscar('confirmar').disabled = !elegido.hora;
  };

  const cambiarPaso = listo => {
    buscar('paso-elegir').hidden = listo;
    buscar('paso-listo').hidden = !listo;
  };

  buscar('confirmar').addEventListener('click', () => {
    buscar('resumen').textContent = `${MEDICOS[elegido.especialidad]}, ${elegido.especialidad}. ${elegido.dia} a las ${elegido.hora}.`;
    cambiarPaso(true);
    buscar('paso-listo').focus({ preventScroll: true });
  });
  buscar('otro').addEventListener('click', () => {
    elegido.hora = null;
    mostrar();
    cambiarPaso(false);
  });
  mostrar();
}

// 7) Tecnologías: al tocar una, cuenta dónde se usa.
{
  const USOS = {
    'C#': 'el lenguaje principal de Formosa Alerta y de Turnos Salud.',
    'JavaScript': 'los mapas y gráficos de Formosa Alerta, y todo lo que se mueve en esta página.',
    'SQL': 'los scripts que crean la base de datos de Turnos Salud.',
    'HTML': 'las páginas de Formosa Alerta y este portafolio.',
    'CSS': 'los colores y la adaptación al celular de Formosa Alerta y de este portafolio.',
    '.NET MAUI': 'la aplicación para celular de Turnos Salud.',
    'ASP.NET Core': 'el sitio de Formosa Alerta y la API de Turnos Salud.',
    'Entity Framework': 'conecta el código C# con la base de datos en los dos proyectos.',
    'Bootstrap': 'los botones y formularios de Formosa Alerta.',
    'Leaflet': 'el mapa de los ríos de Formosa Alerta.',
    'Chart.js': 'el gráfico de la altura del río en Formosa Alerta.',
    'SQL Server': 'guarda los datos de los dos proyectos publicados.',
    'SQLite': 'la base de datos de Formosa Alerta cuando se prueba en la computadora.',
    'Visual Studio': 'el programa donde se abren y ejecutan los dos proyectos.',
    'GitHub': 'guarda el código de los dos proyectos.',
    'Trello': 'el tablero de tareas del equipo de Turnos Salud.',
  };
  const botones = [...document.querySelectorAll('[data-tec]')];
  for (const boton of botones) {
    boton.addEventListener('click', () => {
      const nombre = document.createElement('strong');
      nombre.textContent = boton.dataset.tec;
      buscar('detalle').replaceChildren(nombre, `: ${USOS[boton.dataset.tec]}`);
      for (const b of botones) b.setAttribute('aria-pressed', b === boton);
    });
  }
}

// 8) Luz que sigue al mouse: en toda la página y en el borde de cada tarjeta.
if (!sinMovimiento && matchMedia('(hover: hover)').matches) {
  const luz = document.createElement('div');
  luz.className = 'luz';
  document.body.append(luz);
  const tarjetas = document.querySelectorAll('article, .terminal, .iconos button, .curso');
  let ultimo = null;
  const mover = () => {
    luz.style.transform = `translate(${ultimo.clientX}px, ${ultimo.clientY}px)`;
    for (const t of tarjetas) {
      const caja = t.getBoundingClientRect();
      if (caja.bottom < 0 || caja.top > innerHeight) continue;
      t.style.setProperty('--x', `${ultimo.clientX - caja.left}px`);
      t.style.setProperty('--y', `${ultimo.clientY - caja.top}px`);
    }
    ultimo = null;
  };
  addEventListener('pointermove', e => {
    if (!ultimo) requestAnimationFrame(mover);
    ultimo = e;
  });
}

// 9) Títulos que se "descifran": letras al azar que se van acomodando.
if (!sinMovimiento) {
  const SIGNOS = '01<>/{}[]=+*#';
  const descifrar = nodo => {
    if (nodo.ocupado) return;
    nodo.ocupado = true;
    const texto = nodo.data;
    let paso = 0;
    const reloj = setInterval(() => {
      paso += 0.5;
      nodo.data = [...texto].map((letra, i) =>
        i < paso || letra === ' ' ? letra : SIGNOS[Math.floor(Math.random() * SIGNOS.length)]).join('');
      if (paso >= texto.length) { clearInterval(reloj); nodo.data = texto; nodo.ocupado = false; }
    }, 35);
  };
  const vigia = new IntersectionObserver(entradas => {
    for (const e of entradas) if (e.isIntersecting) { e.target.descifrar(); vigia.unobserve(e.target); }
  });
  for (const titulo of document.querySelectorAll('h1, h2')) {
    // El lector de pantalla siempre lee el texto verdadero.
    titulo.setAttribute('aria-label', titulo.textContent);
    const nodos = [...titulo.childNodes].map(n => n.firstChild || n).filter(n => n.data?.trim());
    titulo.descifrar = () => nodos.forEach(descifrar);
    titulo.addEventListener('pointerenter', titulo.descifrar);
    vigia.observe(titulo);
  }
}

// 10) Terminal: responde comandos escritos o tocados. Las respuestas están en datos.js.
{
  const salida = buscar('salida');
  const campo = buscar('comando');

  const escribir = (texto, clase = '', turno = 0) => {
    const p = document.createElement('p');
    p.textContent = texto;
    p.className = `nueva ${clase}`;
    p.style.animationDelay = `${turno * 0.35}s`;
    salida.append(p);
  };
  const ejecutar = escrito => {
    // Acepta mayúsculas, tildes y espacios: "Sobre mí" funciona igual que "sobre-mi".
    const comando = escrito.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-');
    if (!comando) return;
    if (comando === 'limpiar') { salida.replaceChildren(); return; }
    escribir(escrito.trim(), 'orden');
    const lineas = comando === 'ayuda' ? [`Comandos: ${Object.keys(RESPUESTAS).join(', ')}, limpiar.`] :
      Object.hasOwn(RESPUESTAS, comando) ? RESPUESTAS[comando] : ['No conozco ese comando. Escribí ayuda.'];
    lineas.forEach((l, i) => escribir(l, '', i + 1));
    salida.scrollTop = salida.scrollHeight;
  };

  buscar('linea').addEventListener('submit', e => {
    e.preventDefault();
    ejecutar(campo.value);
    campo.value = '';
  });
  for (const comando of [...Object.keys(RESPUESTAS), 'limpiar']) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = comando;
    b.addEventListener('click', () => ejecutar(comando));
    buscar('comandos').append(b);
  }
}

// 11) Celulares en 3D: se hamacan solos, giran al arrastrarlos y cambian de pantalla.
for (const bolsillo of document.querySelectorAll('.bolsillo')) {
  const pantallas = PANTALLAS[bolsillo.dataset.pantallas];
  const celu = bolsillo.querySelector('.celu3d');
  const escena = bolsillo.querySelector('.escena');
  const leyenda = bolsillo.querySelector('.leyenda');
  const crear = (clase, padre = celu) => {
    const parte = document.createElement('div');
    parte.className = clase;
    padre.append(parte);
    return parte;
  };

  // El grosor se logra apilando láminas con las mismas esquinas redondeadas.
  crear('dorso');
  for (let z = -8; z <= 8; z += 2) crear('lamina').style.transform = `translateZ(${z}px)`;
  const frente = crear('frente');
  const fotos = pantallas.map(p => {
    const foto = new Image(663, 1380);
    foto.src = p.foto;
    foto.alt = '';
    foto.draggable = false;
    frente.append(foto);
    return foto;
  });
  crear('brillo', frente);

  let actual = 0, cambio = 0;
  const botones = pantallas.map((p, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', p.texto);
    b.addEventListener('click', () => mostrar(i));
    bolsillo.querySelector('.puntos').append(b);
    return b;
  });
  const mostrar = i => {
    actual = i;
    cambio = performance.now();
    leyenda.textContent = pantallas[i].texto;
    fotos.forEach((f, k) => f.classList.toggle('visible', k === i));
    botones.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  };
  mostrar(0);

  // giro e inclinacion son grados. impulso hace que siga girando un poco al soltarlo.
  let giro = 0, inclinacion = 0, impulso = 0, arrastrando = false, x = 0, y = 0, cuadro = 0, visible = false;
  const ubicar = (g, i) => { celu.style.transform = `rotateX(${i}deg) rotateY(${g}deg)`; };
  ubicar(-24, 6);

  escena.addEventListener('pointerdown', e => {
    arrastrando = true;
    x = e.clientX;
    y = e.clientY;
    escena.setPointerCapture(e.pointerId);
  });
  escena.addEventListener('pointermove', e => {
    if (!arrastrando) return;
    impulso = (e.clientX - x) * 0.6;
    giro += impulso;
    inclinacion = Math.max(-25, Math.min(25, inclinacion - (e.clientY - y) * 0.3));
    x = e.clientX;
    y = e.clientY;
    if (sinMovimiento) ubicar(giro - 24, inclinacion + 6);
  });
  for (const fin of ['pointerup', 'pointercancel']) escena.addEventListener(fin, () => { arrastrando = false; });

  if (sinMovimiento) continue;
  const animar = ahora => {
    if (!arrastrando) {
      giro += impulso;
      impulso *= 0.94;
      // Cuando se frena, vuelve de a poco a mostrar la pantalla de frente.
      if (Math.abs(impulso) < 0.3) {
        giro += (Math.round(giro / 360) * 360 - giro) * 0.04;
        inclinacion *= 0.96;
      }
      if (ahora - cambio > 3800) mostrar((actual + 1) % pantallas.length);
    }
    ubicar(giro + Math.sin(ahora / 1500) * 28, inclinacion + Math.sin(ahora / 2100) * 6);
    cuadro = visible ? requestAnimationFrame(animar) : 0;
  };
  // Solo se mueve cuando está a la vista.
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !cuadro) { cambio = performance.now(); cuadro = requestAnimationFrame(animar); }
  }).observe(escena);
}
