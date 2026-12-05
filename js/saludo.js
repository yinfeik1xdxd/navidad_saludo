// Lógica de la página de saludo
(() => {
  const params = new URLSearchParams(location.search);
  // Formato nuevo: ?c=<código>. Se siguen aceptando los links viejos (?para=&de=&msg=).
  const datos = (params.get('c') && Codigo.decodificar(params.get('c'))) || {
    para: params.get('para'),
    de: params.get('de'),
    msg: params.get('msg'),
  };
  const texto = (v) => (typeof v === 'string' ? v.trim() : '');
  const nombre = (texto(datos.para) || 'amigo/a').slice(0, 40);
  const de = texto(datos.de).slice(0, 40);
  const extra = texto(datos.msg).slice(0, 300);

  const mensaje =
    'Que esta Navidad llene tu hogar de paz, amor y alegría. ' +
    'Que el próximo año venga cargado de sueños cumplidos y momentos inolvidables. ' +
    '¡Te deseo lo mejor! 🎄✨';

  document.title = `🎄 ¡Feliz Navidad, ${nombre}!`;
  document.getElementById('texto-portada').textContent = `¡${nombre}, tienes un regalo!`;

  // --- Guirnalda de luces ---
  const luces = document.getElementById('luces');
  const cantidadLuces = Math.ceil(innerWidth / 45);
  for (let i = 0; i < cantidadLuces; i++) luces.appendChild(document.createElement('li'));

  // --- Estrellas titilando ---
  const cielo = document.getElementById('cielo');
  for (let i = 0; i < 40; i++) {
    const s = document.createElement('span');
    s.textContent = '✦';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 60 + '%';
    s.style.animationDelay = Math.random() * 3 + 's';
    s.style.fontSize = Math.random() * 10 + 6 + 'px';
    cielo.appendChild(s);
  }

  // --- Abrir el regalo ---
  const portada = document.getElementById('portada');
  const contenido = document.getElementById('contenido');
  const btnSonido = document.getElementById('sonido');

  document.getElementById('abrir-regalo').addEventListener('click', () => {
    Musica.iniciar();
    portada.classList.add('abriendo');
    confeti();
    setTimeout(() => {
      portada.remove();
      contenido.classList.remove('oculto');
      btnSonido.classList.remove('oculto');
      escribir(document.getElementById('nombre'), nombre + '!', 90, () => {
        escribir(document.getElementById('mensaje'), mensaje, 35, () => {
          const mostrarFirma = () => {
            if (!de) return;
            const firma = document.getElementById('firma');
            firma.textContent = `Con cariño, ${de} 💌`;
            firma.classList.remove('oculto');
          };
          if (extra) {
            document.getElementById('caja-extra').classList.remove('oculto');
            escribir(document.getElementById('mensaje-extra'), extra, 40, mostrarFirma);
          } else {
            mostrarFirma();
          }
        });
      });
      setInterval(regaloCayendo, 900);
    }, 700);
  });

  btnSonido.addEventListener('click', () => {
    const sonando = Musica.alternar();
    btnSonido.textContent = sonando ? '🔊' : '🔇';
  });

  // Efecto máquina de escribir (usa textContent: seguro frente a HTML en el link)
  function escribir(el, texto, velocidad, alTerminar) {
    const letras = Array.from(texto);
    let i = 0;
    el.classList.add('escribiendo');
    const t = setInterval(() => {
      el.textContent += letras[i++];
      if (i >= letras.length) {
        clearInterval(t);
        el.classList.remove('escribiendo');
        alTerminar && alTerminar();
      }
    }, velocidad);
  }

  // Emojis navideños que caen
  const cosas = ['🎁', '🍬', '⭐', '🔔', '❄️', '🎄', '🧦', '🍪'];
  function regaloCayendo() {
    const e = document.createElement('span');
    e.className = 'cayendo';
    e.textContent = cosas[Math.floor(Math.random() * cosas.length)];
    e.style.left = Math.random() * 95 + 'vw';
    e.style.fontSize = Math.random() * 20 + 18 + 'px';
    e.style.animationDuration = Math.random() * 4 + 5 + 's';
    document.body.appendChild(e);
    e.addEventListener('animationend', () => e.remove());
  }

  // Explosión de confeti al abrir
  function confeti() {
    const colores = ['#e53935', '#43a047', '#fdd835', '#ffffff', '#1e88e5'];
    for (let i = 0; i < 120; i++) {
      const c = document.createElement('i');
      c.className = 'confeti';
      c.style.background = colores[i % colores.length];
      c.style.setProperty('--dx', (Math.random() - 0.5) * 140 + 'vw');
      c.style.setProperty('--dy', (Math.random() * 0.9 + 0.1) * 100 + 'vh');
      c.style.setProperty('--rot', Math.random() * 1080 + 'deg');
      c.style.animationDelay = Math.random() * 0.2 + 's';
      document.body.appendChild(c);
      c.addEventListener('animationend', () => c.remove());
    }
  }
})();
