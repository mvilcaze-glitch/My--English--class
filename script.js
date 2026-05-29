document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('toggleInfo');
  const infoExtra = document.getElementById('infoExtra');
  const themeToggle = document.getElementById('themeToggle');
  const cambiarFrase = document.getElementById('cambiarFrase');
  const fraseClave = document.getElementById('fraseClave');
  const prevSlide = document.getElementById('prevSlide');
  const nextSlide = document.getElementById('nextSlide');
  const slideImage = document.getElementById('slideImage');
  const slideTitle = document.getElementById('slideTitle');
  const slideText = document.getElementById('slideText');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const sectorButtons = document.querySelectorAll('.sector-btn');
  const decisionButtons = document.querySelectorAll('.decision-btn');
  const sectorInfo = document.getElementById('sectorInfo');
  const decisionBox = document.getElementById('decisionBox');
  const temaCards = document.querySelectorAll('.tema-card');
  const temaInfo = document.getElementById('temaInfo');
  const checklist = document.querySelectorAll('.check-item');
  const progressBar = document.getElementById('progressBar');
  const progressText = document.getElementById('progressText');

  if (toggleBtn && infoExtra) {
    toggleBtn.addEventListener('click', () => {
      const visible = !infoExtra.classList.contains('oculto');
      infoExtra.classList.toggle('oculto', visible);
      toggleBtn.textContent = visible ? 'Mostrar por qué importa' : 'Ocultar explicación';
    });
  }

  const ingresosRange = document.getElementById('ingresos');
  const gastosRange = document.getElementById('gastos');
  const ingresosValor = document.getElementById('ingresosValor');
  const gastosValor = document.getElementById('gastosValor');
  const ahorroValor = document.getElementById('ahorroValor');
  const resultado = document.getElementById('resultado');
  const year = document.getElementById('year');

  if (year) year.textContent = new Date().getFullYear();

  const frases = [
    'Un presupuesto transparente fortalece la confianza y mejora la toma de decisiones públicas.',
    'Priorizar inversiones sostenibles impulsa el desarrollo económico y social.',
    'Controlar el gasto público ayuda a que los recursos lleguen donde más se necesitan.'
  ];

  const slides = [
    {
      src: 'images/presupuesto.svg',
      title: 'Presupuesto público',
      text: 'Planifica, autoriza y controla el uso de los recursos del Estado.'
    },
    {
      src: 'images/transparencia.svg',
      title: 'Transparencia fiscal',
      text: 'Brinda claridad sobre ingresos, gastos y decisiones de inversión.'
    },
    {
      src: 'images/inversion.svg',
      title: 'Inversión pública',
      text: 'Dirige los recursos hacia proyectos que impulsan el desarrollo sostenible.'
    }
  ];

  let slideIndex = 0;

  const mostrarSlide = (index) => {
    slideIndex = (index + slides.length) % slides.length;
    const slide = slides[slideIndex];
    if (slideImage) slideImage.src = slide.src;
    if (slideTitle) slideTitle.textContent = slide.title;
    if (slideText) slideText.textContent = slide.text;
  };

  if (prevSlide && nextSlide) {
    prevSlide.addEventListener('click', () => mostrarSlide(slideIndex - 1));
    nextSlide.addEventListener('click', () => mostrarSlide(slideIndex + 1));
  }
  mostrarSlide(0);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      themeToggle.textContent = document.body.classList.contains('dark') ? 'Modo claro' : 'Modo oscuro';
    });
  }

  if (cambiarFrase && fraseClave) {
    cambiarFrase.addEventListener('click', () => {
      const siguiente = frases[Math.floor(Math.random() * frases.length)];
      fraseClave.textContent = siguiente;
    });
  }

  const sectorMessages = {
    vial: 'El mantenimiento vial mejora la movilidad, reduce accidentes y fortalece la calidad de vida en barrios y accesos urbanos de Arequipa.',
    agua: 'La inversión en agua y saneamiento protege la salud pública y mejora la infraestructura básica que demanda la ciudad.',
    turismo: 'La inversión en turismo y cultura impulsa la economía local, el patrimonio y la imagen de Arequipa como destino.',
    seguridad: 'La seguridad ciudadana y la iluminación pública ayudan a cuidar a la población y a generar confianza en el espacio urbano.'
  };

  sectorButtons.forEach((button) => {
    button.addEventListener('click', () => {
      sectorButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      if (sectorInfo) sectorInfo.textContent = sectorMessages[button.dataset.sector] || 'Selecciona un sector para ver su impacto local.';
    });
  });

  const decisionMessages = {
    prioridad: 'Recomendación: priorizar mantenimiento vial es la opción más rápida para mejorar movilidad, seguridad y ahorro en reparaciones en Arequipa.',
    transparencia: 'Recomendación: fortalecer la transparencia ayuda a ganar confianza ciudadana y a usar mejor cada sol del presupuesto.',
    social: 'Recomendación: impulsar servicios sociales es ideal si buscas un impacto inmediato en salud, educación y bienestar comunitario.',
    turismo: 'Recomendación: apoyar turismo y cultura potencia la economía local y el patrimonio histórico de la ciudad.'
  };

  decisionButtons.forEach((button) => {
    button.addEventListener('click', () => {
      decisionButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      if (decisionBox) decisionBox.textContent = decisionMessages[button.dataset.option] || 'Elige una alternativa para recibir una recomendación.';
    });
  });

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      const filtro = button.dataset.filter;

      temaCards.forEach((card) => {
        const visible = filtro === 'todos' || card.dataset.categoria === filtro;
        card.classList.toggle('is-hidden', !visible);
      });
    });
  });

  temaCards.forEach((card) => {
    card.addEventListener('click', () => {
      const titulo = card.querySelector('h3')?.textContent || 'Tema';
      const texto = card.querySelector('p')?.textContent || '';
      temaInfo.textContent = `${titulo}: ${texto}`;
    });
  });

  const actualizarProgreso = () => {
    const total = checklist.length;
    const completadas = [...checklist].filter((item) => item.checked).length;
    const porcentaje = Math.round((completadas / total) * 100);

    if (progressBar) progressBar.style.width = `${porcentaje}%`;
    if (progressText) progressText.textContent = `Progreso: ${completadas} de ${total} actividades completadas (${porcentaje}%).`;
  };

  checklist.forEach((item) => item.addEventListener('change', actualizarProgreso));
  actualizarProgreso();

  const statNumbers = document.querySelectorAll('.stat-number');
  const animarNumeros = () => {
    statNumbers.forEach((element) => {
      const target = Number(element.dataset.target || 0);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 30));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          element.textContent = target;
          clearInterval(timer);
        } else {
          element.textContent = current;
        }
      }, 40);
    });
  };

  animarNumeros();

  const actualizarSimulador = () => {
    const ingresos = Number(ingresosRange.value);
    const gastos = Number(gastosRange.value);
    const ahorro = ingresos - gastos;
    const porcentaje = ingresos > 0 ? Math.round((ahorro / ingresos) * 100) : 0;

    ingresosValor.textContent = ingresos;
    gastosValor.textContent = gastos;
    ahorroValor.textContent = ahorro;

    const estado = ahorro >= 0
      ? `✅ El presupuesto proyecta un ahorro de ${ahorro} millones, equivalente a ${porcentaje}% de los ingresos.`
      : `⚠️ Los gastos superan los ingresos en ${Math.abs(ahorro)} millones. Se recomienda revisar prioridades fiscales.`;

    resultado.textContent = estado;
  };

  if (ingresosRange && gastosRange) {
    ingresosRange.addEventListener('input', actualizarSimulador);
    gastosRange.addEventListener('input', actualizarSimulador);
    actualizarSimulador();
  }
});
