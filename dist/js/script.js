// Navbar Fixed
window.onscroll = function () {
  const header = document.querySelector("header");
  const fixedNav = header.offsetTop;

  if (window.pageYOffset > fixedNav) {
    header.classList.add("navbar-fixed");
  } else {
    header.classList.remove("navbar-fixed");
  }
};

// Hamburger
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");

function closeMobileMenu() {
  hamburger.classList.remove("hamburger-active");
  navMenu.classList.add("hidden");
}

function openMobileMenu() {
  hamburger.classList.add("hamburger-active");
  navMenu.classList.remove("hidden");
}

hamburger.addEventListener("click", function () {
  const isOpen = !navMenu.classList.contains("hidden");
  if (isOpen) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
});

navMenu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    if (window.innerWidth < 1024) {
      closeMobileMenu();
    }
  });
});

document.addEventListener("click", function (event) {
  const isMobile = window.innerWidth < 1024;
  const menuIsOpen = !navMenu.classList.contains("hidden");
  const clickedInsideNav = navMenu.contains(event.target) || hamburger.contains(event.target);

  if (isMobile && menuIsOpen && !clickedInsideNav) {
    closeMobileMenu();
  }
});

window.addEventListener("resize", function () {
  if (window.innerWidth >= 1024) {
    hamburger.classList.remove("hamburger-active");
    navMenu.classList.remove("hidden");
  } else if (!hamburger.classList.contains("hamburger-active")) {
    navMenu.classList.add("hidden");
  }
});

// Product Modal
const productData = {
  ikan: {
    title: "Ikan Segar",
    image: "dist/img/product-ikan.jpg",
    desc: "Dengan proses budidaya ikan yang berkelanjutan, Desa Panamping mampu menghasilkan ikan segar yang berlimpah dan dapat diperjualbelikan.",
    whatsapp: "https://wa.me/6285771532337?text=Halo%2C%20saya%20ingin%20memesan%20Ikan%20Segar%20dari%20Desa%20Panamping",
  },
  mentimun: {
    title: "Mentimun",
    image: "dist/img/product-timun.jpg",
    desc: "Ditanam di lahan subur Desa Panamping, mentimun segar hasil panen warga siap dipasok untuk kebutuhan rumah tangga maupun pasar.",
    whatsapp: "https://wa.me/6285218539073?text=Halo%2C%20saya%20ingin%20memesan%20Mentimun%20dari%20Desa%20Panamping",
  },
};

const productModal = document.querySelector("#product-modal");
const productModalImage = document.querySelector("#product-modal-image");
const productModalTitle = document.querySelector("#product-modal-title");
const productModalDesc = document.querySelector("#product-modal-desc");
const productModalOrder = document.querySelector("#product-modal-order");
const productModalClose = document.querySelector("#product-modal-close");
const productCards = document.querySelectorAll(".product-card");

function openProductModal(key) {
  const data = productData[key];
  if (!data || !productModal) return;

  productModalImage.src = data.image;
  productModalImage.alt = data.title;
  productModalTitle.textContent = data.title;
  productModalDesc.textContent = data.desc;
  productModalOrder.href = data.whatsapp;

  productModal.classList.remove("hidden");
  productModal.classList.add("flex");
  document.body.classList.add("overflow-hidden");
}

function closeProductModal() {
  if (!productModal) return;
  productModal.classList.add("hidden");
  productModal.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
}

productCards.forEach(function (card) {
  card.addEventListener("click", function () {
    openProductModal(card.dataset.product);
  });
});

if (productModalClose) {
  productModalClose.addEventListener("click", closeProductModal);
}

if (productModal) {
  productModal.addEventListener("click", function (event) {
    if (event.target === productModal) {
      closeProductModal();
    }
  });
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeProductModal();
  }
});

// Contact Form
const contactForm = document.querySelector("#contact-form");
const contactFormStatus = document.querySelector("#contact-form-status");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    contactFormStatus.classList.remove("hidden");
    contactForm.reset();
  });
}

// --- TAMBAHAN FITUR BARU ---

// 1. Hero Image Slider (Fading Effect)
const heroSlides = document.querySelectorAll('.hero-slide');
let currentHeroSlide = 0;
if (heroSlides.length > 0) {
  setInterval(() => {
    heroSlides[currentHeroSlide].classList.remove('active');
    currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
    heroSlides[currentHeroSlide].classList.add('active');
  }, 5000); // Ganti view setiap 5 detik
}

// 2. Gallery Slider (Geser per 4 foto)
const galleryTrack = document.getElementById('gallery-track');
const btnPrevGallery = document.getElementById('prev-gallery');
const btnNextGallery = document.getElementById('next-gallery');
let currentGallerySlide = 0;

if (galleryTrack && btnPrevGallery && btnNextGallery) {
  const totalSlides = document.querySelectorAll('.gallery-slide').length;

  btnNextGallery.addEventListener('click', () => {
    if (currentGallerySlide < totalSlides - 1) {
      currentGallerySlide++;
      updateGalleryPosition();
    }
  });

  btnPrevGallery.addEventListener('click', () => {
    if (currentGallerySlide > 0) {
      currentGallerySlide--;
      updateGalleryPosition();
    }
  });

  function updateGalleryPosition() {
    galleryTrack.style.transform = `translateX(-${currentGallerySlide * 100}%)`;
  }
}