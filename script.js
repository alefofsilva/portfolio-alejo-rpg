const nav = document.querySelector('.nav');
const navToggle = document.querySelector('.nav-toggle');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  {
    threshold: 0.14,
  }
);

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const motionReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionBackground = document.querySelector('.motion-background');
const motionWorld = document.querySelector('.motion-world');
const motionAvatar = document.querySelector('.motion-avatar');
const motionHud = document.querySelector('.motion-hud');
const motionCards = document.querySelectorAll('.motion-card');
let motionFrame = 0;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const setMotion = (item, values) => {
  if (!item) return;

  Object.entries(values).forEach(([property, value]) => {
    item.style.setProperty(property, value);
  });
};

const applySelectiveMotion = () => {
  motionFrame = 0;

  if (motionReduced.matches) return;

  const scrollY = window.scrollY;
  const viewportHeight = window.innerHeight;
  const mobile = window.innerWidth <= 640;
  const intensity = mobile ? 0.45 : 1;

  setMotion(motionBackground, {
    transform: `translate3d(0, ${scrollY * 0.035 * intensity}px, 0) scale(1.03)`,
  });

  setMotion(motionWorld, {
    transform: `translate3d(0, ${scrollY * 0.065 * intensity}px, 0) scale(1.06)`,
  });

  if (motionAvatar) {
    const avatarRect = motionAvatar.getBoundingClientRect();
    const avatarProgress = clamp((avatarRect.top + avatarRect.height / 2 - viewportHeight / 2) / viewportHeight, -1, 1);
    setMotion(motionAvatar, {
      transform: `translate3d(0, ${avatarProgress * -12 * intensity}px, 0) rotateX(${avatarProgress * 1.6 * intensity}deg) rotateY(${avatarProgress * -2 * intensity}deg) scale(${1.015 - Math.abs(avatarProgress) * 0.008})`,
    });
  }

  if (motionHud) {
    const hudRect = motionHud.getBoundingClientRect();
    const hudProgress = clamp((hudRect.top + hudRect.height / 2 - viewportHeight / 2) / viewportHeight, -1, 1);
    setMotion(motionHud, {
      transform: `translate3d(0, ${hudProgress * -18 * intensity}px, 0) rotateY(${hudProgress * 2.4 * intensity}deg)`,
    });
  }

  motionCards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    const progress = clamp((rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight, -1, 1);
    const depth = Number(card.dataset.depth || 1);
    const rotate = clamp(progress * -3.2 * depth * intensity, -4, 4);
    const translateY = clamp(progress * 8 * depth * intensity, -9, 9);
    const translateZ = clamp((1 - Math.abs(progress)) * 18 * depth * intensity, 0, 22);
    const scale = 1 + (1 - Math.abs(progress)) * 0.012 * intensity;

    setMotion(card, {
      '--motion-y': `${translateY}px`,
      '--motion-z': `${translateZ}px`,
      '--motion-rotate': `${rotate}deg`,
      '--motion-scale': scale,
    });
  });
};

const requestSelectiveMotion = () => {
  if (!motionFrame) motionFrame = window.requestAnimationFrame(applySelectiveMotion);
};

window.addEventListener('scroll', requestSelectiveMotion, { passive: true });
window.addEventListener('resize', requestSelectiveMotion);
motionReduced.addEventListener?.('change', requestSelectiveMotion);
requestSelectiveMotion();

const cards = document.querySelectorAll('.quest-card, .panel, .skill-branch, .qa-panel, .certificate-card');

cards.forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    if (card.classList.contains('motion-card')) {
      card.style.setProperty('--tilt-x', `${(0.5 - y) * 3}deg`);
      card.style.setProperty('--tilt-y', `${(x - 0.5) * 4}deg`);
      return;
    }

    card.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg) translateY(-3px)`;
  });

  card.addEventListener('pointerleave', () => {
    if (card.classList.contains('motion-card')) {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
      return;
    }

    card.style.transform = '';
  });
});

const form = document.querySelector('.contact-form');
const status = document.querySelector('.form-status');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !message) {
      status.textContent = 'Please complete your name, email, and message before continuing.';
      status.style.color = '#ffb4c0';
      return;
    }

    if (!isValidEmail) {
      status.textContent = 'Please enter a valid email address to continue.';
      status.style.color = '#ffb4c0';
      return;
    }

    const subject = `Contact from portfolio — ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const mailto = `mailto:alejo.silva@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    status.textContent = 'Your email client was opened so you can complete the sending process.';
    status.style.color = '#7ee7ff';
  });
}
