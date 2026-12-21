document.addEventListener('DOMContentLoaded', () => {
  const heroSection = document.querySelector('.hero');
  if (!heroSection) return;

  const heroTitle = heroSection.querySelector('.hero__title');
  const heroDescription = heroSection.querySelector('.hero__description');
  const [prevBtn, nextBtn] = heroSection.querySelectorAll('.hero__controls .hero__arrow');

  if (!heroTitle || !heroDescription || !prevBtn || !nextBtn) return;

  const slides = [
    {
      image: 'IMAGES/bfp.yellow.jpg.webp',
      title: 'DANCING BEYOND CONTROL',
      description: 'In the world of free parties, music becomes more than entertainment: it is a declaration of freedom, community, and self-expression. Hidden from commercial circuits and rigid regulations, these gatherings create temporary spaces where people connect through sound, creativity, and collective energy.'
    },
    {
      image: 'IMAGES/israel.webp',
      title: 'WHAT IS GOING ON IN EUROPE?',
      description: 'An exploration of shifting political landscapes, grassroots movements, and independent journalism analyzing the rise of new political forces across Europe.'
    },
    {
      image: 'IMAGES/hero-renaissancia.webp',
      title: 'ARTISTIC RENAISSANCE',
      description: 'Discover how emerging visual artists, independent zines, and underground collectives are reshaping contemporary culture away from mainstream circuits.'
    }
  ];

  let currentSlide = 0;

  function updateHero(index) {
    heroSection.classList.add('is-changing');

    setTimeout(() => {
      const slide = slides[index];
      heroSection.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.75)), url('${slide.image}')`;
      heroTitle.textContent = slide.title;
      heroDescription.textContent = slide.description;

      heroSection.classList.remove('is-changing');
    }, 200);
  }

  nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateHero(currentSlide);
  });

  prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateHero(currentSlide);
  });
});
