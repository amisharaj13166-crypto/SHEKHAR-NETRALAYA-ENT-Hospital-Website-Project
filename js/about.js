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
