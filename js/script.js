// Menu Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  const icon = menuToggle.querySelector("i");
  if (navLinks.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
  } else {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  }
});

document.querySelectorAll(".nav-links a:not(#openModalBtn)").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    if (menuToggle.querySelector("i").classList.contains("fa-xmark")) {
      menuToggle.querySelector("i").classList.replace("fa-xmark", "fa-bars");
    }
  });
});

// Intersection Observer for Animations
const observerOptions = {
  root: null,
  rootMargin: "0px",
  threshold: 0.15,
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

const hiddenElements = document.querySelectorAll(".hidden");
hiddenElements.forEach((el) => observer.observe(el));

// Booking Modal Logic
const bookingModal = document.getElementById("bookingModal");
const openBookingBtn = document.getElementById("openModalBtn");
const closeBookingBtn = document.getElementById("closeBookingBtn");

openBookingBtn.onclick = function (e) {
  e.preventDefault();
  bookingModal.classList.add("show-modal");
  navLinks.classList.remove("active");
  if (menuToggle.querySelector("i").classList.contains("fa-xmark")) {
    menuToggle.querySelector("i").classList.replace("fa-xmark", "fa-bars");
  }
};

closeBookingBtn.onclick = function () {
  bookingModal.classList.remove("show-modal");
};

// Gallery Transform Slider Logic
const sliderTrack = document.getElementById("sliderTrack");
const slides = document.querySelectorAll(".carousel-slide");
const sliderPrev = document.getElementById("sliderPrev");
const sliderNext = document.getElementById("sliderNext");

let currentSlideIndex = 0;
let autoSlideInterval;

function updateSlider() {
  sliderTrack.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
}

function nextSlide() {
  currentSlideIndex++;
  if (currentSlideIndex >= slides.length) {
    currentSlideIndex = 0;
  }
  updateSlider();
}

function prevSlide() {
  currentSlideIndex--;
  if (currentSlideIndex < 0) {
    currentSlideIndex = slides.length - 1;
  }
  updateSlider();
}

function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 3500);
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

// Start scrolling automatically
startAutoSlide();

// Pause on hover
sliderTrack.addEventListener("mouseenter", stopAutoSlide);
sliderTrack.addEventListener("mouseleave", startAutoSlide);

// Manual controls
sliderNext.addEventListener("click", () => {
  stopAutoSlide();
  nextSlide();
  startAutoSlide();
});

sliderPrev.addEventListener("click", () => {
  stopAutoSlide();
  prevSlide();
  startAutoSlide();
});

// Gallery Lightbox Logic
const galleryImgs = document.querySelectorAll(".gallery-img");
const lightbox = document.getElementById("galleryLightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightboxBtn = document.getElementById("closeLightboxBtn");
const lbPrevBtn = document.getElementById("lbPrevBtn");
const lbNextBtn = document.getElementById("lbNextBtn");

// Open Lightbox
galleryImgs.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentSlideIndex = index;
    updateLightboxImage();
    lightbox.classList.add("show-modal");
    stopAutoSlide();
  });
});

function updateLightboxImage() {
  lightboxImg.src = galleryImgs[currentSlideIndex].src;
  updateSlider();
}

// Lightbox Navigation
lbPrevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  currentSlideIndex =
    (currentSlideIndex - 1 + galleryImgs.length) % galleryImgs.length;
  updateLightboxImage();
});

lbNextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  currentSlideIndex = (currentSlideIndex + 1) % galleryImgs.length;
  updateLightboxImage();
});

// Close Lightbox
closeLightboxBtn.onclick = function () {
  lightbox.classList.remove("show-modal");
  startAutoSlide();
};

// Global Window Click to close modals
window.onclick = function (event) {
  if (event.target == bookingModal) {
    bookingModal.classList.remove("show-modal");
  }
  if (event.target == lightbox) {
    lightbox.classList.remove("show-modal");
    startAutoSlide();
  }
};
