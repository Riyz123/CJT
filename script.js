// Toggle menu for mobile
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('show');
}

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.remove('show');
  });
});

// Highlight active nav link on scroll
function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const atPageEnd = window.innerHeight + window.scrollY >= document.body.offsetHeight - 50;

  let current = atPageEnd ? 'contact' : '';

  if (!atPageEnd) {
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - sectionHeight / 3) {
        current = section.getAttribute('id');
      }
    });
  }

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
window.addEventListener('load', updateActiveLink);

// Simple fade-in animation on scroll
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.service-card, .project-card, .about-text, .contact-form, .contact-info').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s, transform 0.6s';
  observer.observe(el);
});

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map(ch => ch + ch).join('')
    : clean;

  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

function mixColors(colorA, colorB, amount) {
  const a = hexToRgb(colorA);
  const b = hexToRgb(colorB);
  const mix = (start, end) => Math.round(start + (end - start) * amount);

  const r = mix(a.r, b.r);
  const g = mix(a.g, b.g);
  const bValue = mix(a.b, b.b);

  return `rgb(${r}, ${g}, ${bValue})`;
}

function updateFeaturedProductScroll() {
  const section = document.getElementById('featured-product');
  if (!section) return;

  const rect = section.getBoundingClientRect();
  const header = document.querySelector('header');
  const ecologicalSection = document.getElementById('ecological');
  const ecologicalHasStarted = ecologicalSection && window.scrollY >= ecologicalSection.offsetTop;
  const productIsVisible = rect.top < window.innerHeight && rect.bottom > 0;
  if (productIsVisible && !ecologicalHasStarted) {
    header?.classList.add('product-active');
  } else {
    header?.classList.remove('product-active');
  }
  const viewport = window.innerHeight;
  const start = viewport * 0.12;
  const end = viewport * 0.72;

  const fixedReveal = Number(section.dataset.reveal || 0);
  const nextReveal = Math.min(Math.max((end - rect.top) / (end - start), 0), 1);
  const reveal = Math.max(fixedReveal, nextReveal);

  section.dataset.reveal = String(reveal >= 0.98 ? 1 : reveal);
  section.style.setProperty('--reveal', (reveal >= 0.98 ? 1 : reveal).toFixed(3));
  section.style.setProperty('--tone-1', mixColors('#4b0d19', '#1a1a1a', reveal >= 0.98 ? 1 : reveal));
  section.style.setProperty('--tone-2', mixColors('#1a1a1a', '#0d0d0d', reveal >= 0.98 ? 1 : reveal));
  section.style.setProperty('--tone-3', mixColors('#090909', '#050505', reveal >= 0.98 ? 1 : reveal));
}

window.addEventListener('scroll', updateFeaturedProductScroll, { passive: true });
window.addEventListener('load', updateFeaturedProductScroll);
window.addEventListener('resize', updateFeaturedProductScroll);

const featuredSlides = [
  {
    image: 'img/USAFE.jpg',
    imageAlt: 'Sistema de rescate acuático USAFE',
    category: 'COMPROMISO CON LA INNOVACIÓN Y LA SEGURIDAD',
    title: 'Incorporación de USAFE en Perú',
    description: 'Primer producto incorporado en Perú. Tecnología de rescate acuático autopropulsada de última generación que refuerza la capacidad de respuesta ante emergencias.',
    features: ['Sistema Autopropulsado', 'Control a Distancia', 'Asistencia Inmediata', 'Para Condiciones Extremas'],
    stats: []
  },
  {
    image: 'img/USAFE1.jpg',
    imageAlt: 'USAFE autopropulsado para rescates acuáticos',
    category: 'RESPUESTA INMEDIATA',
    title: '¿Cómo Funciona?',
    description: 'Un proceso de 5 pasos diseñado para no perder ni un segundo vital.',
    steps: ['Detección de emergencia', 'Lanzamiento del dispositivo', 'Navegación remota', 'Asistencia a la víctima', 'Traslado seguro'],
    features: [],
    stats: []
  },
  {
    image: 'img/USAFE2.jpg',
    imageAlt: 'USAFE de alto rendimiento',
    category: 'ALTO RENDIMIENTO',
    title: 'Preparado para Cada Misión',
    description: 'Equipado con motores de alto empuje, asas de transporte, reflectivos de alta visibilidad y un control remoto impermeable IP67.',
    features: ['Velocidad: 15 km/h | Autonomía: 40 min', 'Alcance: 870 m | Altura de lanzamiento: 30m', 'Flotabilidad: Hasta 4 personas', 'Transporte simultáneo: 2 víctimas'],
    stats: []
  },
  {
    image: 'img/USAFE3.jpg',
    imageAlt: 'USAFE con reconocimiento internacional',
    category: 'SEGURIDAD ACUÁTICA',
    title: 'Tecnología Preparada para Todo',
    description: 'Un diseño robusto pensado para evitar exponer innecesariamente a los rescatistas durante operaciones críticas.',
    features: ['Autoenderezable: Funciona sin importar el impacto', 'Listo para operar en segundos', 'Mayor prevención y seguridad', 'Protección total del personal'],
    stats: []
  },
  {
    image: 'img/USAFE4.jpg',
    imageAlt: 'USAFE para respuesta inmediata',
    category: 'RESPALDO INTERNACIONAL',
    title: 'Response Time Matters',
    description: 'Invertir en tecnología es invertir en prevención y en las personas. Porque cuando una vida está en riesgo, cada segundo cuenta.',
    features: ['DAME Design Award', 'CES Innovation Awards 2024', 'Operando en más de 73 países', 'Mayor innovación tecnológica'],
    stats: []
  }
];

(function initFeaturedCarousel() {
  const track = document.querySelector('.featured-product-track');
  const dots = document.querySelector('.carousel-dots');
  const previous = document.querySelector('.carousel-control-prev');
  const next = document.querySelector('.carousel-control-next');
  if (!track || !dots || !previous || !next) return;

  let currentSlide = 0;

  track.innerHTML = featuredSlides.map(slide => `
    <article class="featured-product-card${slide.steps ? ' featured-product-card-steps' : ''}" role="group" aria-roledescription="diapositiva">
      <div class="featured-product-image">
        <img src="${slide.image}" alt="${slide.imageAlt}" class="previewable">
      </div>
      <div class="featured-product-content">
        <p class="featured-product-label">${slide.category}</p>
        <h3>${slide.title}</h3>
        <p>${slide.description}</p>
        ${slide.steps ? `<ol class="product-steps">
          ${slide.steps.map((step, stepIndex) => `<li><span>${stepIndex + 1}</span><strong>${step}</strong></li>`).join('')}
        </ol>` : `<ul class="product-highlights">
          ${slide.features.map(feature => `<li><span>✓</span> ${feature}</li>`).join('')}
        </ul>`}
        ${slide.stats.length ? `<div class="product-stats">
          ${slide.stats.map(stat => `<div class="stat-box"><strong>${stat[0]}</strong><span>${stat[1]}</span></div>`).join('')}
        </div>` : ''}
      </div>
    </article>
  `).join('');

  dots.innerHTML = featuredSlides.map((_, index) => `<button type="button" aria-label="Ir a la presentación ${index + 1}" data-slide="${index}"></button>`).join('');

  function renderSlide(index) {
    currentSlide = (index + featuredSlides.length) % featuredSlides.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.querySelectorAll('button').forEach((dot, dotIndex) => {
      dot.classList.toggle('active', dotIndex === currentSlide);
      dot.setAttribute('aria-current', dotIndex === currentSlide ? 'true' : 'false');
    });
  }

  previous.addEventListener('click', () => renderSlide(currentSlide - 1));
  next.addEventListener('click', () => renderSlide(currentSlide + 1));
  dots.addEventListener('click', event => {
    const dot = event.target.closest('[data-slide]');
    if (dot) renderSlide(Number(dot.dataset.slide));
  });
  renderSlide(0);
})();

// Image preview modal (click on service images)
(function () {
  const modal = document.getElementById('image-modal');
  const modalImage = document.getElementById('modal-image');
  const modalCaption = document.getElementById('modal-caption');
  const closeElements = modal?.querySelectorAll('[data-modal-close]');

  function openModal(src, alt) {
    if (!modal || !modalImage) return;
    modalImage.src = src;
    modalImage.alt = alt || 'Vista previa';
    modalCaption.textContent = alt || '';
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    modalImage.src = '';
    modalCaption.textContent = '';
  }

  document.addEventListener('click', event => {
    const target = event.target;
    if (!target) return;

    if (target.matches('.previewable')) {
      event.preventDefault();
      const img = target;
      openModal(img.src, img.alt);
      return;
    }

    if (target.matches('.tab-current')) {
      const tabsNav = target.closest('.tabs-nav');
      if (!tabsNav) return;
      tabsNav.classList.toggle('open');
      target.setAttribute('aria-expanded', String(tabsNav.classList.contains('open')));
      return;
    }

    if (target.matches('.tab-btn')) {
      const tab = target.getAttribute('data-tab');
      if (!tab) return;

      const tabsNav = target.closest('.tabs-nav');
      const currentButton = tabsNav?.querySelector('.tab-current');

      document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn === target);
      });

      if (currentButton) {
        currentButton.textContent = target.textContent.trim();
        currentButton.setAttribute('aria-expanded', 'false');
      }

      if (tabsNav) {
        tabsNav.classList.remove('open');
      }

      document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.toggle('active', panel.getAttribute('data-tab') === tab);
      });
    }
  });

  closeElements?.forEach(el => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeModal();
    }
  });
})();