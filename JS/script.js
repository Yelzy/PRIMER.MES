/* =============================================
   CURSOR PERSONALIZADO
   ============================================= */
const cursor = document.querySelector('.cursor');
const trail  = document.querySelector('.cursor-trail');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  setTimeout(() => {
    trail.style.left = e.clientX + 'px';
    trail.style.top  = e.clientY + 'px';
  }, 80);
});

document.addEventListener('mousedown', () => {
  cursor.style.transform = 'translate(-50%, -50%) scale(0.7)';
  cursor.style.background = '#e91e63';
});
document.addEventListener('mouseup', () => {
  cursor.style.transform = 'translate(-50%, -50%) scale(1)';
  cursor.style.background = '';
});

/* =============================================
   CORAZONES FLOTANTES BACKGROUND
   ============================================= */
const heartsContainer = document.getElementById('heartsBg');
const heartSymbols = ['🤍'];

function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart-float';
  heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
  heart.style.left       = Math.random() * 100 + 'vw';
  heart.style.fontSize   = (Math.random() * 1.4 + 0.6) + 'rem';
  const duration = Math.random() * 8 + 7;
  const delay    = Math.random() * 5;
  heart.style.animationDuration = duration + 's';
  heart.style.animationDelay   = delay + 's';
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), (duration + delay) * 1000);
}

setInterval(createHeart, 700);
for (let i = 0; i < 8; i++) createHeart();

/* =============================================
   CONTADOR ANIMADO (1 MES)
   ============================================= */
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = Math.floor(start);
  }, 16);
}

window.addEventListener('load', () => {
  const counter = document.getElementById('counter');
  if (counter) animateCounter(counter, 1);
});

/* =============================================
   REVEAL ON SCROLL
   ============================================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* =============================================
   GALERÍA: AGREGA TUS FOTOS AQUÍ
   ============================================= */
// Para agregar fotos reales, descomenta y edita este array:

const fotos = [
  { src: 'RECURSOS/primera foto.jpeg', caption: '🤍 Nuestra primera foto' },
  { src: 'RECURSOS/juntos.jpeg', caption: '✨ Juntos siempre' },
  { src: 'RECURSOS/momentos.jpeg', caption: '🌸 Momentos únicos' },
  { src: 'RECURSOS/teamo.jpeg', caption: '🤍 Te amo' },
  { src: 'RECURSOS/loveeee.jpeg', caption: '🎉 Que nuestro amor dure toda la vida' },
  { src: 'RECURSOS/tu y yo.jpeg', caption: '🌟 Tú y yo' },
];

const grid = document.getElementById('galleryGrid');
grid.innerHTML = '';
fotos.forEach((foto) => {
  const item = document.createElement('div');
  item.className = 'gallery-item reveal';
  item.innerHTML = `
    <img src="${foto.src}" alt="${foto.caption}" loading="lazy"/>
    <div class="overlay">${foto.caption}</div>
  `;
  item.addEventListener('click', () => {
    document.getElementById('lbImg').src = foto.src;
    document.getElementById('lbCaption').textContent = foto.caption;
    document.getElementById('lightbox').classList.add('active');
  });
  grid.appendChild(item);
  revealObserver.observe(item);
});


/* =============================================
   RECUERDOS: AGREGA TUS CAPTURAS AQUÍ
   ============================================= */
// Para agregar capturas de pantalla, descomenta y edita:

const mensajes = [
  { src: 'RECURSOS/mensaje1.jpeg', label: '🤍 Love Spawned' },
  { src: 'RECURSOS/falling in love.jpeg', label: '🌸 How did we get here?' },
  { src: 'RECURSOS/teamooo.jpeg', label: '✨ True Love' },
  { src: 'RECURSOS/bebe.jpeg', label: '🤍 My sweet treasure' },
];

const msgGrid = document.getElementById('messagesGrid');
msgGrid.innerHTML = '';
mensajes.forEach((msg) => {
  const card = document.createElement('div');
  card.className = 'msg-card reveal';
  card.innerHTML = `
    <div class="msg-screenshot">
      <img src="${msg.src}" alt="${msg.label}" loading="lazy"/>
    </div>
    <div class="msg-label">${msg.label}</div>
  `;
  // Agregar evento de clic para abrir el lightbox
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    if (img) {
      document.getElementById('lbImg').src = img.src;
      document.getElementById('lbCaption').textContent = img.alt || '';
      document.getElementById('lightbox').classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  });
  msgGrid.appendChild(card);
  revealObserver.observe(card);
});


/* =============================================
   LIGHTBOX
   ============================================= */
function openLightbox(el) {
  const img = el.querySelector('img');
  if (!img) return; // placeholder sin imagen
  document.getElementById('lbImg').src      = img.src;
  document.getElementById('lbCaption').textContent = img.alt || '';
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

/* =============================================
   FOOTER: FECHA
   ============================================= */
const meses = ['enero','febrero','marzo','abril','mayo','junio',
                'julio','agosto','septiembre','octubre','noviembre','diciembre'];
const now = new Date();
document.getElementById('footerDate').textContent =
  `${now.getDate()} de ${meses[now.getMonth()]} de ${now.getFullYear()}`;

/* =============================================
   SMOOTH HOVER EN PERSONAJES
   ============================================= */
document.querySelectorAll('.char, .icon-box').forEach(el => {
  el.addEventListener('mouseenter', () => {
    el.style.animationPlayState = 'paused';
  });
  el.addEventListener('mouseleave', () => {
    el.style.animationPlayState = 'running';
  });
});

/* =============================================
   PARALLAX SUAVE EN HERO
   ============================================= */
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroCenter = document.querySelector('.hero-center');
  if (heroCenter && scrollY < window.innerHeight) {
    heroCenter.style.transform = `translateY(${scrollY * 0.12}px)`;
  }
});