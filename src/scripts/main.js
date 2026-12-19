import works from '../data/works.js';

const translations = {
  en: {
    portfolio: 'Portfolio', work: 'Work', contact: 'Contact', title: 'Graphic Designer',
    tagline: 'Crafting visual stories that captivate and inspire.', selectedWork: 'Selected Work', selectedWorkNote: 'This is only a selection of my work.', sensitiveNote: 'Parts of the images containing sensitive information are blurred.',
    toolsTitle: 'Tools I use', toolsIntro: 'My core platforms and applications for design and research.',
    all: 'All', visitCards: 'Visit Cards', logos: 'Logos', posters: 'Posters', packaging: 'Packaging',
    getInTouch: 'Get in Touch', contactPrompt: "Have a project in mind? Let's collaborate.", email: 'Email',
    reverse: 'See the other side', front: 'See the front', close: 'Close',
    footerTitle: "Let's create something extraordinary.", copyrightPrefix: '©', footerSuffix: '— All rights reserved.',
  },
  sr: {
    portfolio: 'Portfolio', work: 'Radovi', contact: 'Kontakt', title: 'Grafički dizajner',
    tagline: 'Kreiram vizuelne priče koje osvajaju i inspirišu.', selectedWork: 'Izabrani radovi', selectedWorkNote: 'Ovo je samo neki od mojih radova.', sensitiveNote: 'Delovi na slikama koji sadrže osetljive informacije su zamućeni.',
    toolsTitle: 'Alati koje koristim', toolsIntro: 'Moje osnovne platforme i aplikacije za dizajn i istraživanje.',
    all: 'Sve', visitCards: 'Vizit karte', logos: 'Logotipi', posters: 'Posteri', packaging: 'Ambalaža',
    getInTouch: 'Kontakt', contactPrompt: 'Imate projekat na umu? Hajde da sarađujemo.', email: 'Imejl',
    reverse: 'Pogledaj drugu stranu', front: 'Pogledaj prednju stranu', close: 'Zatvori',
    footerTitle: 'Hajde da napravimo nešto izvanredno.', copyrightPrefix: '©', footerSuffix: '— Sva prava zadržana.',
  },
};

const categoryTranslations = {
  en: { 'Visit Card': 'Visit Card', Logo: 'Logo', Poster: 'Poster', Packaging: 'Packaging' },
  sr: { 'Visit Card': 'Vizit karta', Logo: 'Logotip', Poster: 'Poster', Packaging: 'Ambalaža' },
};

let currentLanguage = localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'sr';

const applyLanguage = language => {
  currentLanguage = language;
  localStorage.setItem('portfolio-language', language);
  document.documentElement.lang = language === 'sr' ? 'sr' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });
  document.querySelectorAll('[data-language]').forEach(button => {
    const active = button.dataset.language === language;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  cards.forEach(card => {
    const category = card.dataset.category;
    const work = works.find(work => work.id === card.dataset.id);
    const year = work?.year;
    const label = card.querySelector('.card-info p');
    const title = card.querySelector('.card-info h3');
    if (title && work) title.textContent = language === 'sr' ? (work.titleSr || work.title) : work.title;
    if (label && year) label.textContent = `${categoryTranslations[language][category] || category} — ${year}`;
  });
  document.querySelectorAll('.modal-close').forEach(button => {
    button.setAttribute('aria-label', translations[language].close);
  });
  const activeWork = activeCard
    ? works.find(work => work.id === activeCard.dataset.id)
    : null;
  if (activeWork) {
    modalTitle.textContent = language === 'sr' ? (activeWork.titleSr || activeWork.title) : activeWork.title;
    modalMeta.textContent = `${categoryTranslations[language][activeWork.category] || activeWork.category} — ${activeWork.year} — ${activeWork.client}`;
    modalDesc.textContent = language === 'sr'
      ? (activeWork.descriptionSr || activeWork.description)
      : activeWork.description;
  }
  if (flipButton && !flipButton.hidden) {
    flipButton.textContent = modalFlipper?.classList.contains('is-flipped')
      ? translations[language].front
      : translations[language].reverse;
  }
};

document.querySelectorAll('[data-language]').forEach(button => {
  button.addEventListener('click', () => applyLanguage(button.dataset.language));
});

const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.work-card');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const cardAnimations = new Map();
let filterRevision = 0;

const animateCard = (card, keyframes, options, onFinish) => {
  const animation = card.animate(keyframes, options);
  cardAnimations.set(card, animation);
  const finish = event => {
    if (cardAnimations.get(card) === animation) cardAnimations.delete(card);
    if (event.type === 'finish') onFinish?.();
  };
  animation.addEventListener('finish', finish, { once: true });
  animation.addEventListener('cancel', finish, { once: true });
  return animation;
};

const revealElements = Array.from(document.querySelectorAll('[data-reveal]'));
const revealGroups = new Map();
revealElements.forEach(element => {
  const group = element.dataset.revealGroup;
  if (!group) return;
  if (!revealGroups.has(group)) revealGroups.set(group, []);
  revealGroups.get(group).push(element);
});

revealGroups.forEach(elements => {
  const rows = new Map();
  elements.forEach(element => {
    const top = element.offsetTop;
    let matchedRow;
    rows.forEach((count, rowTop) => {
      if (matchedRow === undefined && Math.abs(rowTop - top) < 8) matchedRow = rowTop;
    });
    if (matchedRow === undefined) matchedRow = top;
    const index = rows.get(matchedRow) || 0;
    element.style.setProperty('--reveal-delay', `${index * 200}ms`);
    rows.set(matchedRow, index + 1);
  });
});

if (reduceMotion.matches) {
  revealElements.forEach(element => element.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible', 'is-revealing');
      entry.target.addEventListener('animationend', () => entry.target.classList.remove('is-revealing'), { once: true });
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
  revealElements.forEach(element => revealObserver.observe(element));
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    if (button.classList.contains('active')) return;
    filterButtons.forEach(item => item.classList.toggle('active', item === button));
    const revision = ++filterRevision;
    cardAnimations.forEach(animation => animation.cancel());
    cardAnimations.clear();

    const matches = card => button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter;
    const outgoing = Array.from(cards).filter(card => !matches(card) && !card.classList.contains('hidden'));
    const incoming = Array.from(cards).filter(card => matches(card) && card.classList.contains('hidden'));

    const finishFilter = () => {
      if (revision !== filterRevision) return;
      outgoing.forEach(card => card.classList.add('hidden'));
      incoming.forEach(card => card.classList.remove('hidden'));
      if (reduceMotion.matches) return;
      incoming.forEach((card, index) => {
        animateCard(card, [
          { opacity: 0, transform: 'translateY(14px) scale(0.88)' },
          { opacity: 1, transform: 'translateY(-2px) scale(1.03)', offset: 0.78 },
          { opacity: 1, transform: 'translateY(0) scale(1)' },
        ], { duration: 480, delay: index * 35, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' });
      });
    };

    if (reduceMotion.matches || outgoing.length === 0) {
      finishFilter();
      return;
    }

    let exitsRemaining = outgoing.length;
    outgoing.forEach(card => {
      animateCard(card, [
        { opacity: 1, transform: 'scale(1)' },
        { opacity: 0, transform: 'scale(0.84)' },
      ], { duration: 260, easing: 'ease-in' }, () => {
        if (revision === filterRevision && --exitsRemaining === 0) finishFilter();
      });
    });
  });
});

const modal = document.getElementById('modal');
const modalContent = modal.querySelector('.modal-content');
const modalFlipper = document.getElementById('modal-flipper');
const modalImg = document.getElementById('modal-img');
const modalBackImg = document.getElementById('modal-back-img');
const modalTitle = document.getElementById('modal-title');
const modalMeta = document.getElementById('modal-meta');
const modalDesc = document.getElementById('modal-desc');
const closeButtons = document.querySelectorAll('.modal-close');
const closeButton = document.querySelector('.modal-close:not(.modal-close-mobile)');
let originalBodyPaddingRight = '';

const lockPageScroll = () => {
  originalBodyPaddingRight = document.body.style.paddingRight;

  if (!CSS.supports('scrollbar-gutter: stable')) {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      const currentPadding = Number.parseFloat(getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
    }
  }

  document.body.style.overflow = 'hidden';
};

const unlockPageScroll = () => {
  document.body.style.overflow = '';
  document.body.style.paddingRight = originalBodyPaddingRight;
};
const flipButton = document.getElementById('modal-flip');
let activeCard;
let flightImage;
let flightAnimation;
let flightVersion = 0;

const animateFlight = (image, from, to) => {
  flightAnimation?.cancel();
  const version = ++flightVersion;
  Object.assign(image.style, {
    top: `${from.top}px`,
    left: `${from.left}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
  });
  if (reduceMotion.matches) {
    Object.assign(image.style, {
      top: `${to.top}px`,
      left: `${to.left}px`,
      width: `${to.width}px`,
      height: `${to.height}px`,
    });
    return Promise.resolve({ completed: true, version });
  }
  const animation = image.animate([
    { top: `${from.top}px`, left: `${from.left}px`, width: `${from.width}px`, height: `${from.height}px` },
    { top: `${to.top}px`, left: `${to.left}px`, width: `${to.width}px`, height: `${to.height}px` },
  ], { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });
  flightAnimation = animation;
  return new Promise(resolve => {
    const finish = event => {
      if (flightAnimation === animation) flightAnimation = null;
      resolve({ completed: event.type === 'finish', version });
    };
    animation.addEventListener('finish', finish, { once: true });
    animation.addEventListener('cancel', finish, { once: true });
  });
};

const createFlightImage = source => {
  const image = source.cloneNode();
  image.className = 'flight-image';
  image.alt = '';
  image.setAttribute('aria-hidden', 'true');
  document.body.append(image);
  flightImage = image;
  return image;
};

const revealModalContent = () => {
  if (reduceMotion.matches) {
    modal.classList.add('content-visible');
    return Promise.resolve();
  }
  return new Promise(resolve => {
    const finish = event => {
      if (event.target !== modalContent || event.propertyName !== 'opacity') return;
      modalContent.removeEventListener('transitionend', finish);
      modalContent.removeEventListener('transitioncancel', finish);
      resolve();
    };
    modalContent.addEventListener('transitionend', finish);
    modalContent.addEventListener('transitioncancel', finish);
    modal.classList.add('content-visible');
  });
};

const openModal = async card => {
  if (modal.classList.contains('active')) return;
  const work = works.find(item => item.id === card.dataset.id);
  if (!work) return;
  activeCard = card;
  document.documentElement.style.setProperty('--accent', work.color);
  const setModalOrientation = image => {
    if (!image.naturalWidth || !image.naturalHeight) return;
    modalContent.dataset.orientation =
      image.naturalHeight > image.naturalWidth ? 'portrait' : 'landscape';
  };
  modalImg.addEventListener('load', () => {
    if (!modalFlipper.classList.contains('is-flipped')) setModalOrientation(modalImg);
  }, { once: true });
  modalBackImg.addEventListener('load', () => {
    if (modalFlipper.classList.contains('is-flipped')) setModalOrientation(modalBackImg);
  }, { once: true });
  modalImg.src = work.image;
  modalImg.alt = work.title;
  modalBackImg.src = work.backImage || work.image;
  modalBackImg.alt = work.backImage ? `${work.title} reverse side` : `${work.title} alternate view`;
  modalTitle.textContent = currentLanguage === 'sr' ? (work.titleSr || work.title) : work.title;
  modalMeta.textContent = `${categoryTranslations[currentLanguage][work.category] || work.category} — ${work.year} — ${work.client}`;
  modalDesc.textContent = currentLanguage === 'sr'
    ? (work.descriptionSr || work.description)
    : work.description;
  modalFlipper.classList.remove('is-flipped');
  flipButton.hidden = true;
  flipButton.classList.remove('is-entered');
  flipButton.setAttribute('aria-pressed', 'false');
  flipButton.textContent = translations[currentLanguage].reverse;
  modal.setAttribute('aria-hidden', 'false');
  modal.classList.add('active');
  lockPageScroll();
  modalImg.style.opacity = '1';
  modalBackImg.style.opacity = '1';
  const visibleCloseButton = window.matchMedia('(max-width: 768px)').matches
    ? document.querySelector('.modal-close-mobile')
    : closeButton;
  visibleCloseButton?.focus();
  await revealModalContent();
  if (work.backImage) {
    flipButton.hidden = false;
    flipButton.classList.remove('is-entered');
    void flipButton.offsetWidth;
    flipButton.classList.add('is-entered');
  }
};

const closeModal = async () => {
  if (!modal.classList.contains('active') || !activeCard) return;
  flipButton.classList.remove('is-entered');
  flipButton.hidden = true;
  modal.classList.remove('content-visible');
  await new Promise(resolve => setTimeout(resolve, reduceMotion.matches ? 0 : 250));
  modalFlipper.classList.remove('is-flipped');
  modalImg.style.opacity = '';
  modalBackImg.style.opacity = '';
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  unlockPageScroll();
  activeCard.focus();
  activeCard = null;
};

flipButton.addEventListener('click', () => {
  const flipped = modalFlipper.classList.toggle('is-flipped');
  flipButton.setAttribute('aria-pressed', String(flipped));
  flipButton.textContent = flipped ? translations[currentLanguage].front : translations[currentLanguage].reverse;
  const visibleImage = flipped ? modalBackImg : modalImg;
  if (visibleImage.naturalWidth && visibleImage.naturalHeight) {
    modalContent.dataset.orientation =
      visibleImage.naturalHeight > visibleImage.naturalWidth ? 'portrait' : 'landscape';
  }
});

cards.forEach(card => {
  card.addEventListener('click', () => openModal(card));
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openModal(card);
    }
  });
});

closeButtons.forEach(button => button.addEventListener('click', closeModal));
modal.addEventListener('click', event => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', event => {
  if (!modal.classList.contains('active')) return;

  if (event.key === 'Escape') {
    event.preventDefault();
    closeModal();
    return;
  }

  if (event.key !== 'Tab') return;

  const focusableElements = Array.from(modalContent.querySelectorAll(
    'button:not([disabled]):not([hidden]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter(element => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden');

  if (focusableElements.length === 0) {
    event.preventDefault();
    modalContent.setAttribute('tabindex', '-1');
    modalContent.focus();
    return;
  }

  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];
  const activeElement = document.activeElement;

  if (event.shiftKey && (activeElement === firstFocusable || !modalContent.contains(activeElement))) {
    event.preventDefault();
    lastFocusable.focus();
  } else if (!event.shiftKey && (activeElement === lastFocusable || !modalContent.contains(activeElement))) {
    event.preventDefault();
    firstFocusable.focus();
  }
});

document.addEventListener('focusin', event => {
  if (modal.classList.contains('active') && !modalContent.contains(event.target)) {
    const visibleCloseButton = window.matchMedia('(max-width: 768px)').matches
      ? document.querySelector('.modal-close-mobile')
      : closeButton;
    visibleCloseButton?.focus();
  }
});

const parallaxScene = document.querySelector('.parallax-bg');
const shapeTypes = [
  ...Array(11).fill('rectangle'),
  ...Array(11).fill('triangle'),
  ...Array(10).fill('circle'),
];
for (let index = shapeTypes.length - 1; index > 0; index--) {
  const swapIndex = Math.floor(Math.random() * (index + 1));
  [shapeTypes[index], shapeTypes[swapIndex]] = [shapeTypes[swapIndex], shapeTypes[index]];
}

const shapeCounts = { circle: 0, triangle: 0, rectangle: 0 };
const shapeColors = ['#ff6699', '#70d9ff', '#33cc99', '#e6b800'];
const shapeEntranceAnimations = [];
const mobile = window.matchMedia('(max-width: 768px)');
const shapeCount = mobile.matches ? 26 : 32;
const shapes = Array.from({ length: shapeCount }, (_, index) => {
  const shape = document.createElement('span');
  const art = document.createElement('span');
  const isForeground = index < 3;
  const size = isForeground ? 96 + Math.random() * 20 : 28 + Math.random() * 58;
  const depth = isForeground ? 70 + Math.random() * 50 : -120 + Math.random() * 210;
  const speedX = (Math.random() < 0.5 ? -1 : 1) * (0.06 + Math.random() * 0.2);
  const speedY = (Math.random() < 0.5 ? -1 : 1) * (0.08 + Math.random() * 0.3);
  const type = shapeTypes[index];
  const typeIndex = shapeCounts[type]++;
  const isFilled = type === 'triangle' ? typeIndex >= 3 : typeIndex < 2;
  const duration = 2.2 + Math.random() * 2.6;
  const baseRotation = Math.random() * 360;
  const rotationSpeed = type !== 'circle' && Math.random() < 0.45
    ? (Math.random() < 0.5 ? -1 : 1) * (0.045 + Math.random() * 0.04)
    : 0;

  shape.className = 'parallax-shape';
  art.className = `parallax-art ${type} ${isFilled ? 'filled' : 'outlined'}`;
  shape.style.setProperty('--size', `${size}px`);
  shape.style.setProperty('--shape-color', shapeColors[Math.floor(Math.random() * shapeColors.length)]);
  if (isForeground) art.style.opacity = '0.5';
  art.style.setProperty('--drift-x', `${(Math.random() * 2 - 1) * 12}px`);
  art.style.setProperty('--drift-y', `${(Math.random() * 2 - 1) * 12}px`);
  art.style.setProperty('--drift-rotation', `${(Math.random() * 2 - 1) * 8}deg`);
  art.style.setProperty('--drift-duration', `${duration}s`);
  art.style.setProperty('--drift-delay', `${-Math.random() * duration}s`);

  let startY = Math.random() * window.innerHeight;
  if (mobile.matches && startY > window.innerHeight * 0.35 && startY < window.innerHeight * 0.65) {
    startY = Math.random() < 0.5 ? Math.random() * window.innerHeight * 0.35 : window.innerHeight * (0.65 + Math.random() * 0.35);
  }
  const startX = Math.random() * window.innerWidth;
  shape.dataset.startX = String(startX);
  shape.dataset.startY = String(startY);
  shape.dataset.size = String(size);
  shape.dataset.speedX = String(speedX);
  shape.dataset.speedY = String(speedY);
  shape.dataset.depth = `${depth}px`;
  shape.dataset.rotation = String(baseRotation);
  shape.dataset.rotationSpeed = String(rotationSpeed);
  shape.style.transform = `translate3d(${startX}px, ${startY}px, ${depth}px) rotate(${baseRotation}deg)`;
  if (!reduceMotion.matches) {
    shape.style.opacity = '0';
    shape.style.filter = 'blur(10px)';
  }
  shape.append(art);
  parallaxScene.append(shape);
  if (!reduceMotion.matches) {
    const animation = shape.animate([
      { opacity: 0, filter: 'blur(10px)' },
      { opacity: 1, filter: 'blur(0px)' },
    ], { duration: 850, delay: index * 28, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });
    animation.addEventListener('finish', () => {
      shape.style.opacity = '';
      shape.style.filter = '';
    }, { once: true });
    shapeEntranceAnimations.push(animation);
  }
  return shape;
});

let parallaxFrame = 0;
const updateParallax = () => {
  parallaxFrame = 0;
  if (reduceMotion.matches) return;
  const scrollY = window.scrollY;
  const width = window.innerWidth;
  const height = window.innerHeight;
  const wrap = (position, range) => ((position % range) + range) % range;
  shapes.forEach(shape => {
    const size = Number(shape.dataset.size);
    const x = wrap(Number(shape.dataset.startX) + scrollY * Number(shape.dataset.speedX), width + size);
    const y = wrap(Number(shape.dataset.startY) + scrollY * Number(shape.dataset.speedY), height + size);
    const rotation = Number(shape.dataset.rotation) + scrollY * Number(shape.dataset.rotationSpeed);
    shape.style.transform = `translate3d(${x}px, ${y}px, ${shape.dataset.depth}) rotate(${rotation}deg)`;
  });
};
const requestParallaxUpdate = () => {
  if (!parallaxFrame) parallaxFrame = requestAnimationFrame(updateParallax);
};
window.addEventListener('scroll', requestParallaxUpdate, { passive: true });
window.addEventListener('resize', requestParallaxUpdate);
updateParallax();
reduceMotion.addEventListener('change', event => {
  if (event.matches) {
    shapeEntranceAnimations.forEach(animation => animation.cancel());
    shapes.forEach(shape => {
      shape.style.opacity = '1';
      shape.style.filter = 'none';
    });
  }
  requestParallaxUpdate();
});

document.getElementById('current-year').textContent = String(new Date().getFullYear());
const footer = document.getElementById('footer-reveal');
new IntersectionObserver(entries => {
  entries.forEach(entry => footer.classList.toggle('visible', entry.isIntersecting));
}, { threshold: 0.1 }).observe(footer);

applyLanguage(currentLanguage);
