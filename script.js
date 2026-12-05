document.documentElement.classList.add("js");

const SITE_VERSION = "v1.0";

const versionTag = document.getElementById("version-tag");
if (versionTag) {
  versionTag.textContent = SITE_VERSION;
}

const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");
if (sections.length && navLinks.length) {
  window.addEventListener("scroll", () => {
    let activeId = "";
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom > 120) {
        activeId = section.id;
      }
    });
    navLinks.forEach((link) => {
      link.style.color = link.getAttribute("href") === `#${activeId}` ? "#C96F4A" : "";
    });
  });
}
