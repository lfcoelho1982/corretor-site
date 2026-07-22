/* ==========================================================
   Carrossel automático da pasta /empreendimentos
   ----------------------------------------------------------
   COMO ATUALIZAR:
   Basta adicionar arquivos JPG/PNG na pasta "empreendimentos/"
   com nomes sequenciais: banner1.jpg, banner2.jpg, banner3.jpg,
   banner4.jpg, banner5.jpg... etc.
   O script tenta carregar até 30 imagens automaticamente
   e para no primeiro número que não existir.
   Formatos aceitos: .jpg, .jpeg, .png, .webp
   ========================================================== */

(async function initCarousel() {
  const track = document.getElementById('carouselTrack');
  const dotsWrap = document.getElementById('carouselDots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const MAX_TRY = 30;
  const EXTS = ['jpg', 'jpeg', 'png', 'webp'];
  const FOLDER = 'empreendimentos/';

  const found = [];

  const testImage = (src) => new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });

  for (let i = 1; i <= MAX_TRY; i++) {
    let foundThis = null;
    for (const ext of EXTS) {
      const src = `${FOLDER}banner${i}.${ext}`;
      // eslint-disable-next-line no-await-in-loop
      const ok = await testImage(src);
      if (ok) { foundThis = src; break; }
    }
    if (foundThis) {
      found.push(foundThis);
    } else {
      // stop at first missing number
      break;
    }
  }

  if (found.length === 0) {
    track.innerHTML = '<div style="padding:3rem;text-align:center;color:#a8a5a0;">Adicione imagens na pasta <code>empreendimentos/</code></div>';
    return;
  }

  // Render slides
  found.forEach((src, idx) => {
    const slide = document.createElement('div');
    slide.className = 'carousel__slide' + (idx === 0 ? ' is-active' : '');
    slide.innerHTML = `<img src="${src}" alt="Empreendimento ${idx + 1}" loading="${idx === 0 ? 'eager' : 'lazy'}" />`;
    track.appendChild(slide);

    const dot = document.createElement('button');
    dot.className = 'carousel__dot' + (idx === 0 ? ' is-active' : '');
    dot.setAttribute('aria-label', `Slide ${idx + 1}`);
    dot.addEventListener('click', () => go(idx));
    dotsWrap.appendChild(dot);
  });

  const slides = track.querySelectorAll('.carousel__slide');
  const dots = dotsWrap.querySelectorAll('.carousel__dot');
  let current = 0;
  let timer;

  function go(i) {
    slides[current].classList.remove('is-active');
    dots[current].classList.remove('is-active');
    current = (i + slides.length) % slides.length;
    slides[current].classList.add('is-active');
    dots[current].classList.add('is-active');
    resetTimer();
  }

  function next() { go(current + 1); }
  function prev() { go(current - 1); }

  function resetTimer() {
    clearInterval(timer);
    if (slides.length > 1) timer = setInterval(next, 5500);
  }

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  // Swipe support
  let touchStart = 0;
  track.addEventListener('touchstart', (e) => { touchStart = e.changedTouches[0].screenX; }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].screenX - touchStart;
    if (Math.abs(diff) > 50) diff < 0 ? next() : prev();
  });

  resetTimer();
})();

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
