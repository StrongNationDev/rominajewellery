"use strict";

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNav.classList.toggle("is-open", !isExpanded);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
      menuToggle.focus();
    }
  });
}

const contactForm = document.querySelector("#contact-form");
const evidenceInput = document.querySelector("#evidence");
const formStatus = document.querySelector("#form-status");
const formError = document.querySelector("#form-error");
const maxFileSize = 10 * 1024 * 1024;

if (contactForm && evidenceInput && formStatus && formError) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";
    formError.hidden = true;

    const file = evidenceInput.files && evidenceInput.files[0];
    if (file && file.size > maxFileSize) {
      formError.textContent = "The selected file is larger than 10 MB. Please choose a smaller file.";
      formError.hidden = false;
      evidenceInput.focus();
      return;
    }

    formStatus.textContent = "This demo form is not connected to a submission service. Please email legal@rominajewellery.com.";
  });

  evidenceInput.addEventListener("change", () => {
    formError.hidden = true;
    formError.textContent = "";
  });
}

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("video[autoplay]").forEach((video) => {
    video.pause();
    video.removeAttribute("autoplay");
  });
}
