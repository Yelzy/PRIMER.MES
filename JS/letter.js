document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('heartsOverlay');
  const envelope = document.getElementById('envelope');
  const letter = document.getElementById('letter');
  const openBtn = document.getElementById('openBtn');

  // Inicializa cursor customizado (solo si existe en la página)
  const cursor = document.querySelector('.cursor');
  const trail  = document.querySelector('.cursor-trail');
  if (cursor && trail) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top  = e.clientY + 'px';
      setTimeout(() => {
        trail.style.left = e.clientX + 'px';
        trail.style.top  = e.clientY + 'px';
      }, 80);
    });

    document.addEventListener('mousedown', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
      cursor.style.background = 'var(--pink-deep)';
    });
    document.addEventListener('mouseup', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.background = '';
    });
  }

  // crea corazones blancos animados por unos segundos
  function spawnHearts(count = 12) {
    const symbols = ['🤍'];
    for (let i = 0; i < count; i++) {
      const h = document.createElement('div');
      h.className = 'h-heart';
      h.textContent = symbols[Math.floor(Math.random()*symbols.length)];
      h.style.left = Math.random() * 100 + 'vw';
      h.style.top = (80 + Math.random() * 20) + 'vh';
      h.style.fontSize = (Math.random() * 1.6 + 0.8) + 'rem';
      h.style.animationDuration = (4 + Math.random() * 3) + 's';
      h.style.opacity = 0;
      overlay.appendChild(h);
      // limpiar cuando termine
      setTimeout(() => h.remove(), 7000);
    }
  }

  function openSequence() {
    // spawn hearts briefly
    spawnHearts(18);
    // abrir sobre tras 1s
    setTimeout(() => {
      envelope.classList.add('open');
    }, 900);
    // mostrar carta tras apertura
    setTimeout(() => {
      letter.classList.add('visible');
      letter.removeAttribute('aria-hidden');
      // quitar overlay pasados unos segundos
      setTimeout(() => { overlay.innerHTML = ''; }, 2500);
    }, 1600);
  }

  // Asegurar estado inicial: sobre cerrado, carta oculta, overlay vacío
  if (envelope) envelope.classList.remove('open');
  if (letter) { letter.classList.remove('visible'); letter.setAttribute('aria-hidden', 'true'); }
  if (overlay) overlay.innerHTML = '';

  // Abrir con el botón (y con teclado: Enter / Space)
  if (openBtn) {
    openBtn.addEventListener('click', () => {
      openBtn.disabled = true;
      openSequence();
    });
    openBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openBtn.click();
      }
    });
  }
});
