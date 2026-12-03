document.addEventListener('DOMContentLoaded', () => {
  // 1. Inicializar iconos Lucide
  if (window.lucide) {
    lucide.createIcons();
  }

  // 2. Configurar GSAP + ScrollTrigger
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // Entrada escalonada en el Hero
    gsap.from('.hero-reveal', {
      y: 22,
      opacity: 0,
      duration: 0.75,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'all'
    });

    gsap.from('.hero-card', {
      scale: 0.96,
      y: 24,
      opacity: 0,
      duration: 0.85,
      delay: 0.2,
      ease: 'power3.out',
      clearProps: 'all'
    });

    // Secciones con ScrollTrigger (once: true para garantizar visibilidad incluso con scroll rápido)
    gsap.utils.toArray('.reveal-section').forEach((section) => {
      gsap.from(section, {
        y: 26,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: section,
          start: 'top 88%',
          once: true
        }
      });
    });

    // Barras de habilidades animadas con ScrollTrigger
    gsap.utils.toArray('.skill-bar').forEach((bar) => {
      const targetWidth = bar.getAttribute('data-width') || '90%';
      gsap.fromTo(
        bar,
        { width: '0%' },
        {
          width: targetWidth,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bar,
            start: 'top 92%',
            once: true
          }
        }
      );
    });
  }

  // 3. Sistema Toast elegante (sin alert)
  const toastEl = document.getElementById('toastNotification');
  const toastText = document.getElementById('toastText');
  let toastTimer;

  function showToast(message) {
    toastText.textContent = message;
    toastEl.classList.remove('hidden');
    toastEl.classList.add('flex');
    if (window.gsap) {
      gsap.fromTo(toastEl, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28 });
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add('hidden');
      toastEl.classList.remove('flex');
    }, 3500);
  }

  // 4. Menú móvil
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });

  // 5. Panel Interactivo del Hero (3 Áreas Clave del CV de Virginia)
  const focusPresets = {
    marketing: {
      m1Label: 'Enfoque Estratégico',
      m1Val: 'Alto Impacto',
      m1Sub: 'Campañas de bajo costo',
      m2Label: 'Proyecto Clave',
      m2Val: '360° UTH',
      m2Sub: 'Fidelización estudiantil',
      deliverables: [
        { text: 'Propuesta integral "Escuchando al futuro profesional"', accent: false },
        { text: 'Protocolos de atención y seguimiento de prospectos', accent: false },
        { text: 'Edición gráfica promocional en Canva e InShot', accent: true }
      ]
    },
    consultoria: {
      m1Label: 'Redacción Técnica',
      m1Val: '3 Niveles',
      m1Sub: 'Básico, intermedio y avanzado',
      m2Label: 'Especialización',
      m2Val: 'CVs & Planes',
      m2Sub: 'Perfiles IT, Psicología y más',
      deliverables: [
        { text: 'Estructuración de currículums especializados en Word', accent: false },
        { text: 'Propuestas comerciales y documentación de consultoría', accent: false },
        { text: 'Informes técnicos y multidisciplinarios ejecutivos', accent: true }
      ]
    },
    datos: {
      m1Label: 'Herramienta Base',
      m1Val: 'MS Excel',
      m1Sub: 'Tabulación y procesamiento',
      m2Label: 'Enfoque Analítico',
      m2Val: 'Estadística',
      m2Sub: 'Visualización y reportes',
      deliverables: [
        { text: 'Sistematización de datos comercial e institucional', accent: false },
        { text: 'Investigación de factibilidad para negocios locales', accent: false },
        { text: 'Reportes claros para la toma de decisiones', accent: true }
      ]
    }
  };

  const focusPanelContent = document.getElementById('focusPanelContent');
  document.querySelectorAll('.focus-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const area = tab.getAttribute('data-focus-area');
      const preset = focusPresets[area];
      if (!preset) return;

      // Actualizar estado activo de las pestañas
      document.querySelectorAll('.focus-tab').forEach((t) => {
        t.classList.remove('bg-turquoise', 'text-petrol');
        t.classList.add('text-ice/80');
      });
      tab.classList.add('bg-turquoise', 'text-petrol');
      tab.classList.remove('text-ice/80');

      const applyData = () => {
        document.getElementById('focusMetric1Label').textContent = preset.m1Label;
        document.getElementById('focusMetric1Value').textContent = preset.m1Val;
        document.getElementById('focusMetric1Sub').textContent = preset.m1Sub;
        document.getElementById('focusMetric2Label').textContent = preset.m2Label;
        document.getElementById('focusMetric2Value').textContent = preset.m2Val;
        document.getElementById('focusMetric2Sub').textContent = preset.m2Sub;

        const listEl = document.getElementById('focusDeliverables');
        listEl.innerHTML = preset.deliverables
          .map(
            (item) => `
            <li class="flex items-start gap-2">
              <span class="w-1.5 h-1.5 rounded-full ${item.accent ? 'bg-coral' : 'bg-turquoise'} mt-1.5 shrink-0"></span>
              <span>${item.text}</span>
            </li>
          `
          )
          .join('');
      };

      if (window.gsap) {
        gsap.to(focusPanelContent, {
          opacity: 0,
          y: 8,
          duration: 0.18,
          onComplete: () => {
            applyData();
            gsap.to(focusPanelContent, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' });
          }
        });
      } else {
        applyData();
      }
    });
  });

  // 6. Filtros de Portafolio
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter');

      filterBtns.forEach((b) => {
        b.classList.remove('bg-turquoise', 'text-petrol');
        b.classList.add('bg-petrolCard', 'text-ice', 'border', 'border-turquoise/25');
      });
      btn.classList.add('bg-turquoise', 'text-petrol');
      btn.classList.remove('bg-petrolCard', 'text-ice', 'border', 'border-turquoise/25');

      portfolioCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const matches = selected === 'all' || category === selected;
        if (matches) {
          card.classList.remove('hidden');
          if (window.gsap) {
            gsap.fromTo(card, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, clearProps: 'all' });
          }
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 7. Datos del Modal de Detalle de Proyectos
  const projectsData = [
    {
      category: 'Marketing Académico',
      title: 'Estrategia de Fidelización y Captación Académica: "Escuchando al futuro profesional"',
      context:
        'Propuesta integral de marketing desarrollada para el ámbito universitario, orientada a fortalecer el vínculo entre la institución y los estudiantes aspirantes o activos mediante una comunicación cercana y resolutiva.',
      actions:
        'Diseño de protocolos estandarizados de atención al estudiante, estructuración de rutas de orientación académica y creación de un sistema de seguimiento continuo de prospectos desde el primer contacto hasta su matrícula.',
      impacts: [
        { title: 'Atención Integral', desc: 'Protocolos claros de servicio al estudiante' },
        { title: 'Captación Activa', desc: 'Seguimiento estructurado de prospectos' },
        { title: 'Bajo Costo', desc: 'Estrategia promocional de alto impacto' }
      ]
    },
    {
      category: 'Modelos de Negocio',
      title: 'Modelos de Negocio Local & Factibilidad Comercial',
      context:
        'Evaluación y desarrollo de oportunidades comerciales en el mercado local, analizando la viabilidad operativa, demanda del público objetivo y diferenciación competitiva.',
      actions:
        'Formulación completa de proyectos comerciales e investigación de factibilidad para tres rubros clave: iniciativas gastronómicas móviles, centros de atención infantil y espacios destinados a eventos.',
      impacts: [
        { title: '3 Rubros Locales', desc: 'Gastronomía, atención infantil y eventos' },
        { title: 'Estudio de Mercado', desc: 'Análisis de viabilidad y público meta' },
        { title: 'Estructura Comercial', desc: 'Propuesta de valor y plan operativo' }
      ]
    },
    {
      category: 'Consultoría & Documentación',
      title: 'Optimización y Diseño de Hojas de Vida Especializadas',
      context:
        'Servicio independiente de consultoría documental dirigido a profesionales y egresados que requieren proyectar su perfil técnico con claridad, jerarquía visual y enfoque en competencias.',
      actions:
        'Redacción estratégica, síntesis de logros y maquetación profesional de currículums en Microsoft Word adaptados a perfiles técnicos y especializados en sectores como Tecnologías de la Información (IT) y Psicología.',
      impacts: [
        { title: 'Perfiles Técnicos', desc: 'Adaptación a sectores IT, Psicología y más' },
        { title: 'Formato Ejecutivo', desc: 'Diseño estructurado en Microsoft Word' },
        { title: 'Claridad Verbal', desc: 'Redacción orientada a logros y metas' }
      ]
    },
    {
      category: 'Consultoría & Documentación',
      title: 'Sistematización de Datos Comercial e Institucional',
      context:
        'Necesidad de transformar registros operativos, comerciales e institucionales dispersos en información ordenada, verificable y lista para la presentación de informes.',
      actions:
        'Organización, depuración, tabulación y procesamiento claro de información mediante Microsoft Excel, aplicando herramientas estadísticas para la visualización de datos y redacción de reportes.',
      impacts: [
        { title: 'Microsoft Excel', desc: 'Tabulación y ordenamiento preciso' },
        { title: 'Estadística Aplicada', desc: 'Análisis y visualización de indicadores' },
        { title: 'Reportes Claros', desc: 'Documentación lista para decisión' }
      ]
    }
  ];

  const modal = document.getElementById('projectModal');
  const modalCard = document.getElementById('modalCard');

  function openProjectModal(index) {
    const item = projectsData[index];
    if (!item) return;

    document.getElementById('modalCategory').textContent = item.category;
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalContext').textContent = item.context;
    document.getElementById('modalActions').textContent = item.actions;

    const impactGrid = document.getElementById('modalImpactGrid');
    impactGrid.innerHTML = item.impacts
      .map(
        (imp) => `
        <div class="p-3.5 rounded-2xl bg-petrolCard border border-turquoise/25 text-center">
          <p class="font-display font-bold text-sm text-coral">${imp.title}</p>
          <p class="text-xs text-ice/80 mt-1">${imp.desc}</p>
        </div>
      `
      )
      .join('');

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (window.gsap) {
      gsap.fromTo(modalCard, { scale: 0.94, opacity: 0, y: 16 }, { scale: 1, opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
    }
  }

  function closeProjectModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-project-id'), 10);
      openProjectModal(id);
    });
  });

  document.getElementById('closeModalBtn').addEventListener('click', closeProjectModal);
  document.getElementById('closeModalFooterBtn').addEventListener('click', closeProjectModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
  });

  document.getElementById('modalContactBtn').addEventListener('click', () => {
    closeProjectModal();
    document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
    showToast('Completa el formulario para solicitar más información.');
  });

  // 8. Copiar correo al portapapeles (compatible con iFrame)
  document.getElementById('copyEmailBtn').addEventListener('click', () => {
    const email = document.getElementById('emailText').textContent;
    const tempInput = document.createElement('input');
    tempInput.value = email;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast('Correo vjrm1008@gmail.com copiado al portapapeles');
  });

  // 9. Validación y envío de formulario con confirmación animada
  const contactForm = document.getElementById('contactForm');
  const formSuccessBox = document.getElementById('formSuccessBox');
  const formSuccessDetail = document.getElementById('formSuccessDetail');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const message = document.getElementById('messageInput').value.trim();
    const service = document.getElementById('serviceInput').value;

    if (!name || !email || !message) {
      showToast('Por favor completa todos los campos obligatorios.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Por favor ingresa un correo electrónico válido.');
      return;
    }

    formSuccessDetail.textContent = `¡Gracias, ${name}! Tu mensaje sobre "${service}" ha sido registrado. Virginia se pondrá en contacto contigo al correo ${email}.`;
    contactForm.classList.add('hidden');
    formSuccessBox.classList.remove('hidden');

    if (window.gsap) {
      gsap.fromTo(formSuccessBox, { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.4)' });
    }
  });

  document.getElementById('resetFormBtn').addEventListener('click', () => {
    contactForm.reset();
    formSuccessBox.classList.add('hidden');
    contactForm.classList.remove('hidden');
  });

  // 7. Cargar y renderizar videos desde data/videos.json
  const videosGrid = document.getElementById('videosGrid');
  if (videosGrid) {
    fetch('data/videos.json')
      .then((res) => {
        if (!res.ok) throw new Error('No se pudo cargar videos.json');
        return res.json();
      })
      .then((videos) => {
        if (!Array.isArray(videos) || videos.length === 0) {
          videosGrid.innerHTML = '<p class="text-ice/70 text-sm col-span-full">No hay videos disponibles por el momento.</p>';
          return;
        }

        videosGrid.innerHTML = videos.map((video) => `
          <article class="bg-petrolCard border border-turquoise/25 hover:border-turquoise/60 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 shadow-lg hover:-translate-y-1">
            <div>
              <div class="flex items-center justify-between gap-2 mb-4">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-turquoise/15 text-turquoise font-display font-bold text-xs">
                  <i data-lucide="play-circle" class="w-3.5 h-3.5"></i>
                  ${video.platform || 'Video'}
                </span>
                ${video.duration ? `<span class="text-xs text-ice/60 font-medium">${video.duration}</span>` : ''}
              </div>
              <h3 class="font-display font-bold text-lg text-ice mb-2">${video.title}</h3>
              <p class="text-sm text-ice/80 leading-relaxed mb-5">${video.description || ''}</p>
            </div>
            <div class="pt-4 border-t border-turquoise/15 flex items-center justify-between gap-3">
              <span class="text-xs text-ice/60">${video.category || ''}${video.date ? ` · ${video.date}` : ''}</span>
              <a href="${video.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-coral hover:bg-coral/90 text-ice font-display font-bold text-xs transition-colors shrink-0">
                <span>Ver video</span>
                <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
              </a>
            </div>
          </article>
        `).join('');

        if (window.lucide) {
          lucide.createIcons();
        }
      })
      .catch(() => {
        videosGrid.innerHTML = '<p class="text-ice/70 text-sm col-span-full">No se pudieron cargar los videos.</p>';
      });
  }
});
