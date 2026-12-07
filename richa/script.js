/* =====================================================
   DR. RICHA'S DENTAL STUDIO — INTERACTIONS
===================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Loader ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('is-hidden'), 900);
  });
  // fallback in case load already fired
  setTimeout(() => loader && loader.classList.add('is-hidden'), 2500);

  /* ---------- Custom cursor ---------- */
  const dot = document.getElementById('cursorDot');
  const glow = document.getElementById('cursorGlow');
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (hasFinePointer && dot && glow) {
    let mx = 0, my = 0, gx = 0, gy = 0;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    });
    const animateGlow = () => {
      gx += (mx - gx) * 0.12;
      gy += (my - gy) * 0.12;
      glow.style.left = gx + 'px';
      glow.style.top = gy + 'px';
      requestAnimationFrame(animateGlow);
    };
    animateGlow();

    document.querySelectorAll('a, button, .field input, .field textarea, .field select, .ba-slider__handle').forEach(el => {
      el.addEventListener('mouseenter', () => dot.classList.add('is-active'));
      el.addEventListener('mouseleave', () => dot.classList.remove('is-active'));
    });
  }

  /* ---------- Navbar ---------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const navBurger = document.getElementById('navBurger');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 40);
    backToTop.classList.toggle('is-visible', window.scrollY > 700);
  });

  navBurger.addEventListener('click', () => {
    navLinks.classList.toggle('is-open');
    navBurger.classList.toggle('is-open');
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navBurger.classList.remove('is-open');
  }));

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const isDecimal = target % 1 !== 0;
      const duration = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = isDecimal ? val.toFixed(1) : Math.round(val).toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------- Before / After slider ---------- */
  const baSlider = document.querySelector('.ba-slider');
  const baHandle = document.getElementById('baHandle');
  const baAfter = document.querySelector('.ba-slider__after');
  if (baSlider) {
    let dragging = false;
    const setSlide = (clientX) => {
      const rect = baSlider.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(2, Math.min(98, pct));
      baAfter.style.clipPath = `inset(0 0 0 ${pct}%)`;
      baHandle.style.left = pct + '%';
    };
    const start = () => dragging = true;
    const end = () => dragging = false;
    const move = (e) => {
      if (!dragging) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      setSlide(x);
    };
    baHandle.addEventListener('mousedown', start);
    baHandle.addEventListener('touchstart', start, { passive: true });
    window.addEventListener('mouseup', end);
    window.addEventListener('touchend', end);
    window.addEventListener('mousemove', move);
    window.addEventListener('touchmove', move, { passive: true });
    baSlider.addEventListener('click', (e) => setSlide(e.clientX));
  }

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxArt = document.getElementById('lightboxArt');
  const lightboxClose = document.getElementById('lightboxClose');
  document.querySelectorAll('.mini-gallery__item').forEach(item => {
    item.addEventListener('click', () => {
      const artClass = item.querySelector('.mini-gallery__art').className.split(' ').find(c => c.startsWith('mg-'));
      lightboxArt.className = 'lightbox__art ' + artClass;
      lightbox.classList.add('is-open');
    });
  });
  const closeLightbox = () => lightbox.classList.remove('is-open');
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  /* ---------- Timeline fill ---------- */
  const timeline = document.querySelector('.timeline');
  const timelineFill = document.getElementById('timelineFill');
  if (timeline) {
    const timelineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => timelineFill.style.width = '100%', 200);
          timelineObserver.unobserve(timeline);
        }
      });
    }, { threshold: 0.35 });
    timelineObserver.observe(timeline);
  }

  /* ---------- Testimonial carousel ---------- */
  const track = document.getElementById('reviewTrack');
  const dotsWrap = document.getElementById('reviewDots');
  if (track) {
    const cards = track.children.length;
    let index = 0;
    let cardWidth = () => track.children[0].getBoundingClientRect().width + 26;
    let visible = () => Math.max(1, Math.floor(track.parentElement.getBoundingClientRect().width / cardWidth()));
    let maxIndex = () => Math.max(0, cards - visible());

    for (let i = 0; i < cards; i++) {
      const b = document.createElement('button');
      if (i === 0) b.classList.add('is-active');
      b.addEventListener('click', () => goTo(Math.min(i, maxIndex())));
      dotsWrap.appendChild(b);
    }
    const dots = dotsWrap.querySelectorAll('button');

    function goTo(i) {
      index = Math.max(0, Math.min(i, maxIndex()));
      track.style.transform = `translateX(-${index * cardWidth()}px)`;
      dots.forEach((d, di) => d.classList.toggle('is-active', di === index));
    }

    let autoplay = setInterval(() => {
      goTo(index + 1 > maxIndex() ? 0 : index + 1);
    }, 4200);

    track.parentElement.addEventListener('mouseenter', () => clearInterval(autoplay));
    track.parentElement.addEventListener('mouseleave', () => {
      autoplay = setInterval(() => goTo(index + 1 > maxIndex() ? 0 : index + 1), 4200);
    });
    window.addEventListener('resize', () => goTo(index));
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.accordion__item').forEach(item => {
    const q = item.querySelector('.accordion__q');
    const a = item.querySelector('.accordion__a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.accordion__item').forEach(other => {
        other.classList.remove('is-open');
        other.querySelector('.accordion__a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('is-open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Booking form ---------- */
  const form = document.getElementById('bookingForm');
  const success = document.getElementById('bookingSuccess');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      success.classList.add('is-visible');
      form.reset();
      setTimeout(() => success.classList.remove('is-visible'), 6000);
    });
  }

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById('backToTop');
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

});
