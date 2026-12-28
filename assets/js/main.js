// Navigation mobile et année du pied de page.
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.querySelector("span").textContent = isOpen ? "−" : "＋";
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

/* --- MAKING OF CAROUSEL --- */

document.querySelectorAll('.making-of-carousel').forEach(carousel => {

  // Sélectionne les images ET les vidéos
  const media = carousel.querySelectorAll(
    '.making-of-track img, .making-of-track video'
  );

  const previous = carousel.querySelector('.prev');
  const next = carousel.querySelector('.next');
  const counter = carousel.parentElement.querySelector('.carousel-counter');

  let currentIndex = 0;

  function showMedia(index) {

    // Cache le média actuel
    const currentMedia = media[currentIndex];
    currentMedia.classList.remove('active');

    // Si c'est une vidéo, on la met en pause
    if (currentMedia.tagName === 'VIDEO') {
      currentMedia.pause();
      currentMedia.currentTime = 0;
    }

    // Passe au média suivant
    currentIndex = (index + media.length) % media.length;

    const nextMedia = media[currentIndex];
    nextMedia.classList.add('active');

    // Si c'est une vidéo, on la lance
    if (nextMedia.tagName === 'VIDEO') {
      nextMedia.play().catch(() => {});
    }

    // Actualise le compteur
    counter.textContent = `${currentIndex + 1} / ${media.length}`;
  }

  // Affiche le premier média
  media[0].classList.add('active');

  if (media[0].tagName === 'VIDEO') {
    media[0].play().catch(() => {});
  }

  // Boutons précédent et suivant
  previous.addEventListener('click', () => {
    showMedia(currentIndex - 1);
  });

  next.addEventListener('click', () => {
    showMedia(currentIndex + 1);
  });

});

/* --- PHOTOGRAPHY CAROUSEL --- */

document.querySelectorAll('.photo-carousel').forEach(carousel => {

  const mainImage = carousel.querySelector('.photo-main-image');
  const thumbnails = carousel.querySelectorAll('.photo-thumbnail');
  const previous = carousel.querySelector('.photo-prev');
  const next = carousel.querySelector('.photo-next');
  const counter = carousel.querySelector('.photo-counter');

  let currentIndex = 0;

  function showPhoto(index) {

    currentIndex = (index + thumbnails.length) % thumbnails.length;

    const selectedThumbnail = thumbnails[currentIndex];
    const thumbnailImage = selectedThumbnail.querySelector('img');

    mainImage.src = thumbnailImage.src;
    mainImage.alt = thumbnailImage.alt;

    thumbnails.forEach(thumbnail => {
      thumbnail.classList.remove('active');
    });

    selectedThumbnail.classList.add('active');

    counter.textContent = `${currentIndex + 1} / ${thumbnails.length}`;
  }

  previous.addEventListener('click', () => {
    showPhoto(currentIndex - 1);
  });

  next.addEventListener('click', () => {
    showPhoto(currentIndex + 1);
  });

  thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => {
      showPhoto(index);
    });
  });

});
