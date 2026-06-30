"use strict";

const body = document.body;
const header = document.querySelector(".header");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav a");
const backToTopButton = document.querySelector(".back-to-top");
const titleElement = document.querySelector("#typing-title");
const revealElements = document.querySelectorAll(".reveal");
const filterButtons = document.querySelectorAll("[data-filter]");
const workCards = document.querySelectorAll(".work-card");
const modal = document.querySelector(".modal");
const modalTitle = document.querySelector("#modal-title");
const modalTech = document.querySelector(".modal__tech");
const modalDescription = document.querySelector(".modal__description");
const modalLinks = document.querySelector(".modal__links");
const modalSiteLink = document.querySelector(".modal__link--site");
const modalGithubLink = document.querySelector(".modal__link--github");
const modalCloseElements = document.querySelectorAll("[data-modal-close]");

function typeHeroTitle() {
  const text = "YUKI WEB PORTFOLIO";
  let index = 0;

  function addCharacter() {
    if (!titleElement || index >= text.length) return;

    titleElement.textContent += text[index];
    index += 1;
    window.setTimeout(addCharacter, 65);
  }

  addCharacter();
}

function closeMenu() {
  menuButton?.classList.remove("is-active");
  nav?.classList.remove("is-open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "メニューを開く");
  body.classList.remove("is-menu-open");
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.classList.toggle("is-active");
  nav?.classList.toggle("is-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
  body.classList.toggle("is-menu-open", isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

function updateScrollState() {
  const scrollY = window.scrollY;
  header?.classList.toggle("is-scrolled", scrollY > 20);
  backToTopButton?.classList.toggle("is-visible", scrollY > 500);
}

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

backToTopButton?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.14 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", isCurrent);
      });
    });
  },
  { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
);

sections.forEach((section) => sectionObserver.observe(section));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    workCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

function openModal(card) {
  if (!modal || !modalTitle || !modalTech || !modalDescription) return;

  const siteUrl = card.dataset.siteUrl;
  const githubUrl = card.dataset.githubUrl;

  modalTitle.textContent = card.dataset.title ?? "制作作品";
  modalTech.textContent = card.dataset.tech ?? "";
  modalDescription.textContent = card.dataset.description ?? "";

  if (modalLinks && modalSiteLink && modalGithubLink) {
    modalSiteLink.toggleAttribute("hidden", !siteUrl);
    modalGithubLink.toggleAttribute("hidden", !githubUrl);
    modalLinks.toggleAttribute("hidden", !siteUrl && !githubUrl);

    if (siteUrl) {
      modalSiteLink.href = siteUrl;
    } else {
      modalSiteLink.removeAttribute("href");
    }

    if (githubUrl) {
      modalGithubLink.href = githubUrl;
    } else {
      modalGithubLink.removeAttribute("href");
    }
  }

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  body.classList.add("is-modal-open");
  document.querySelector(".modal__close")?.focus();
}

function closeModal() {
  if (!modal) return;

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  body.classList.remove("is-modal-open");
}

workCards.forEach((card) => {
  card.querySelector(".work-card__button")?.addEventListener("click", () => {
    openModal(card);
  });
});

modalCloseElements.forEach((element) => {
  element.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
    closeMenu();
  }
});

typeHeroTitle();
