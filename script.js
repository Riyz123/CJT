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

  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - sectionHeight / 3) {
      current = section.getAttribute('id');
    }
  });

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