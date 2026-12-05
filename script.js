document.documentElement.classList.add("js");

// 版本号：演示站点更新时只改这一行，推送后在服务器拉取即可看到变化
const SITE_VERSION = "v1.0";

const versionTag = document.getElementById("version-tag");
if (versionTag) versionTag.textContent = SITE_VERSION;

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

/* ---------- 主题切换 ---------- */
const themeToggle = document.getElementById("themeToggle");
const themeLabel = themeToggle ? themeToggle.querySelector(".theme-label") : null;

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  if (themeLabel) themeLabel.textContent = theme === "dark" ? "浅色" : "深色";
  try { localStorage.setItem("portfolio-theme", theme); } catch (e) {}
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("portfolio-theme"); } catch (e) {}
applyTheme(savedTheme === "dark" ? "dark" : "light");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

/* ---------- 滚动进度条 ---------- */
const progress = document.getElementById("progress");
function updateProgress() {
  if (!progress) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  progress.style.width = pct + "%";
}

/* ---------- 入场动画 + 计数 + 技能条 ---------- */
function runCounters(root) {
  root.querySelectorAll("[data-count]").forEach((el) => {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const target = Number(el.getAttribute("data-count")) || 0;
    const started = performance.now();
    const duration = 1000;
    const step = (now) => {
      const t = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        runCounters(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => {
    item.classList.add("is-visible");
    runCounters(item);
  });
}

/* ---------- 导航高亮（IntersectionObserver） ---------- */
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");
if ("IntersectionObserver" in window && sections.length && navLinks.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-20% 0px -70% 0px" }
  );
  sections.forEach((section) => navObserver.observe(section));
}

/* ---------- 手机导航 ---------- */
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- 复制命令 ---------- */
const copyBtn = document.getElementById("copyBtn");
const terminalText = document.getElementById("terminalText");
if (copyBtn && terminalText) {
  copyBtn.addEventListener("click", async () => {
    const text = terminalText.innerText;
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = "已复制";
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); copyBtn.textContent = "已复制"; } catch (err) {}
      document.body.removeChild(ta);
    }
    setTimeout(() => { copyBtn.textContent = "复制"; }, 1800);
  });
}

window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();
