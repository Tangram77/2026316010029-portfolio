document.documentElement.classList.add("js");

/* 站点版本号：演示更新时只改这一行 */
const SITE_VERSION = "v2.1";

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
  try { localStorage.setItem("blog-theme", theme); } catch (e) {}
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("blog-theme"); } catch (e) {}
applyTheme(savedTheme === "dark" ? "dark" : "light");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

/* ---------- 入场动画 ---------- */
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

/* ---------- 首页：分类筛选 + 关键词搜索 ---------- */
const filters = document.querySelectorAll(".filter");
const postCards = document.querySelectorAll(".post-card");
const searchInput = document.getElementById("searchInput");
const searchCount = document.getElementById("searchCount");
const emptyNote = document.getElementById("emptyNote");

if (postCards.length) {
  let activeFilter = "all";

  const applyListState = () => {
    const q = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let shown = 0;

    postCards.forEach((card) => {
      const inCat = activeFilter === "all" || card.getAttribute("data-cat") === activeFilter;
      const text = card.textContent.replace(/\s+/g, " ").toLowerCase();
      const hit = !q || text.indexOf(q) >= 0;
      const visible = inCat && hit;
      card.style.display = visible ? "" : "none";
      if (visible) shown += 1;
    });

    if (searchCount) {
      searchCount.textContent = q ? shown + " / " + postCards.length + " 篇" : "";
    }
    if (emptyNote) emptyNote.hidden = shown !== 0;
  };

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter");
      applyListState();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyListState);
    searchInput.addEventListener("search", applyListState);
  }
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

/* ---------- 文章页：目录 / 阅读进度 / 同类文章 / 上一篇下一篇 ---------- */
/* 文章清单按时间从新到旧排列，新增文章时只需在这里补一行 */
const POSTS = [
  { file: "git-commits.html", title: "Git 分次提交：为什么我不用一次提交搞定", date: "2026.12.06", cat: "tech" },
  { file: "nginx-deploy.html", title: "Linux + Nginx 部署静态站：完整命令流程", date: "2026.12.06", cat: "tech" },
  { file: "ai-writing.html", title: "用 AI 写页面，哪些能信、哪些要自己改", date: "2026.11.30", cat: "tech" },
  { file: "final-week.html", title: "期末周：一边写作业一边改网站", date: "2026.11.28", cat: "life" },
  { file: "junior-year.html", title: "大三这学期，我学会的几件事", date: "2026.11.24", cat: "life" },
  { file: "game-design.html", title: "最近在玩的游戏，它给我的设计启发", date: "2026.11.20", cat: "interest" },
  { file: "anime-movie.html", title: "一部让我反复看的番，和它讲的事", date: "2026.11.16", cat: "interest" },
  { file: "why-blog.html", title: "为什么我想做一个自己的网站", date: "2026.11.12", cat: "essay" }
];

const CAT_NAME = { tech: "技术", life: "生活", interest: "兴趣", essay: "随笔" };

const articleBody = document.querySelector(".article-body");
if (articleBody) {
  /* 自动目录 */
  const heads = Array.prototype.slice.call(articleBody.querySelectorAll("h2"));
  if (heads.length >= 2) {
    const toc = document.createElement("nav");
    toc.className = "toc";
    const list = heads
      .map((h, i) => {
        h.id = "sec-" + (i + 1);
        return '<li><a href="#sec-' + (i + 1) + '">' + h.textContent.trim() + "</a></li>";
      })
      .join("");
    toc.innerHTML = '<div class="toc-title">本文目录</div><ol>' + list + "</ol>";
    articleBody.parentNode.insertBefore(toc, articleBody);
  }

  /* 阅读进度条 */
  const progress = document.createElement("div");
  progress.className = "read-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);

  const updateProgress = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const rate = max > 0 ? (doc.scrollTop || document.body.scrollTop) / max : 0;
    progress.style.width = Math.min(100, Math.max(0, rate * 100)) + "%";
  };
  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);

  /* 同类文章 + 上一篇 / 下一篇 */
  const current = location.pathname.split("/").pop();
  const index = POSTS.map((p) => p.file).indexOf(current);

  if (index >= 0) {
    const here = POSTS[index];
    const anchor = articleBody.nextElementSibling;

    const relatedPosts = POSTS.filter((p, i) => i !== index && p.cat === here.cat).slice(0, 2);
    if (relatedPosts.length) {
      const related = document.createElement("section");
      related.className = "related";
      related.innerHTML =
        '<h2 class="related-title">同类文章</h2><div class="related-list">' +
        relatedPosts
          .map(
            (p) =>
              '<a href="' + p.file + '"><span class="lab">' +
              CAT_NAME[p.cat] + " · " + p.date +
              '</span><span class="ttl">' + p.title + "</span></a>"
          )
          .join("") +
        "</div>";
      articleBody.parentNode.insertBefore(related, anchor);
    }

    const older = POSTS[index + 1];
    const newer = POSTS[index - 1];
    const pager = document.createElement("div");
    pager.className = "pager";
    pager.innerHTML =
      (older
        ? '<a href="' + older.file + '"><span class="lab">← 上一篇</span><span class="ttl">' + older.title + "</span></a>"
        : '<span class="empty"></span>') +
      (newer
        ? '<a class="next" href="' + newer.file + '"><span class="lab">下一篇 →</span><span class="ttl">' + newer.title + "</span></a>"
        : '<span class="empty"></span>');
    articleBody.parentNode.insertBefore(pager, anchor);
  }
}

/* ---------- 代码块一键复制 ---------- */
function fallbackCopy(text, done) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.top = "-1000px";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); done(); } catch (e) {}
  document.body.removeChild(ta);
}

document.querySelectorAll(".article-body pre").forEach((pre) => {
  const wrap = document.createElement("div");
  wrap.className = "pre-wrap";
  pre.parentNode.insertBefore(wrap, pre);
  wrap.appendChild(pre);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "copy-btn";
  btn.textContent = "复制";
  btn.setAttribute("aria-label", "复制这段代码");

  btn.addEventListener("click", () => {
    const text = pre.innerText.replace(/\s+$/, "");
    const done = () => {
      btn.textContent = "已复制";
      setTimeout(() => { btn.textContent = "复制"; }, 1600);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  });

  wrap.appendChild(btn);
});
