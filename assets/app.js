/* Naura Semenit — blog dari file Markdown.
   Tambah postingan: buat posts/<slug>.md lalu daftarkan di posts/index.json. */
(function () {
  "use strict";

  var listEl = document.getElementById("post-list");
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var reader = document.getElementById("reader");
  var readerTitle = document.getElementById("reader-title");
  var readerDate = document.getElementById("reader-date");
  var readerTag = document.getElementById("reader-tag");
  var readerBody = document.getElementById("reader-body");
  var readerReelWrap = document.getElementById("reader-reel-wrap");
  var readerReel = document.getElementById("reader-reel");
  var posts = [];
  var activeFilter = "Semua";

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Markdown subset aman: HTML di-escape dulu, baru format sederhana.
     Mendukung ## heading, **bold**, *italic*, [teks](https://…), daftar "- ". */
  function renderInline(text) {
    var out = escapeHtml(text);
    out = out.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener">$1</a>');
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
    return out;
  }

  function renderMarkdown(md) {
    var lines = md.replace(/\r\n/g, "\n").split("\n");
    var html = [];
    var para = [];
    var list = null;

    function flushPara() {
      if (para.length) {
        html.push("<p>" + renderInline(para.join(" ")) + "</p>");
        para = [];
      }
    }
    function flushList() {
      if (list) {
        html.push("<ul>" + list.map(function (item) {
          return "<li>" + renderInline(item) + "</li>";
        }).join("") + "</ul>");
        list = null;
      }
    }

    lines.forEach(function (line) {
      var t = line.trim();
      if (!t) { flushPara(); flushList(); return; }
      var h = t.match(/^#{1,3}\s+(.*)$/);
      if (h) { flushPara(); flushList(); html.push("<h3>" + renderInline(h[1]) + "</h3>"); return; }
      var li = t.match(/^[-*]\s+(.*)$/);
      if (li) { flushPara(); if (!list) list = []; list.push(li[1]); return; }
      flushList();
      para.push(t);
    });
    flushPara();
    flushList();
    return html.join("\n");
  }

  /* Frontmatter sederhana:
     ---
     title: …
     date: 2026-12-31
     tag: Horor
     reel: https://…
     excerpt: …
     --- */
  function parsePost(raw, slug) {
    var meta = { slug: slug, title: slug, date: "", tag: "Cerita", reel: "", excerpt: "" };
    var body = raw;
    var m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (m) {
      body = m[2];
      m[1].split("\n").forEach(function (line) {
        var kv = line.match(/^([a-zA-Z]+):\s*(.*)$/);
        if (kv && Object.prototype.hasOwnProperty.call(meta, kv[1])) {
          meta[kv[1]] = kv[2].trim();
        }
      });
    }
    meta.body = body.trim();
    if (!meta.excerpt) {
      meta.excerpt = meta.body.replace(/[#*_>\[\]()]/g, "").slice(0, 140).trim() + "…";
    }
    return meta;
  }

  function formatTanggal(iso) {
    var parts = String(iso).split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return iso || "";
    var d = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    try {
      return d.toLocaleDateString("id-ID", {
        day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
      });
    } catch (e) {
      return iso;
    }
  }

  function renderList() {
    var visible = posts.filter(function (p) {
      return activeFilter === "Semua" || p.tag === activeFilter;
    });
    listEl.innerHTML = "";
    if (!visible.length) {
      var empty = document.createElement("p");
      empty.className = "blog-status";
      empty.textContent = "Belum ada catatan di kategori ini. Nanti aku tulis ya!";
      listEl.appendChild(empty);
      return;
    }
    visible.forEach(function (post, idx) {
      var card = document.createElement("button");
      card.type = "button";
      var featured = activeFilter === "Semua" && idx === 0;
      card.className = "post-card" + (featured ? " is-featured" : "");
      card.dataset.tag = post.tag;
      card.style.animationDelay = (idx * 70) + "ms";
      var dayNum = document.createElement("span");
      dayNum.className = "post-date-big";
      dayNum.setAttribute("aria-hidden", "true");
      dayNum.textContent = String(post.date || "").slice(8, 10).replace(/^0/, "");
      card.appendChild(dayNum);
      card.setAttribute("aria-label", "Baca postingan: " + post.title);
      if (featured) {
        var flag = document.createElement("span");
        flag.className = "featured-flag";
        flag.textContent = "Terbaru";
        card.appendChild(flag);
      }

      var meta = document.createElement("span");
      meta.className = "post-meta";
      var date = document.createElement("span");
      date.textContent = formatTanggal(post.date);
      var tag = document.createElement("span");
      tag.className = "tag";
      tag.dataset.tag = post.tag;
      tag.textContent = post.tag;
      meta.appendChild(date);
      meta.appendChild(tag);

      var h = document.createElement("h3");
      h.textContent = post.title;

      var ex = document.createElement("span");
      ex.className = "excerpt";
      ex.textContent = post.excerpt;

      var read = document.createElement("span");
      read.className = "post-read";
      read.textContent = "Baca catatannya ";
      var arrow = document.createElement("span");
      arrow.className = "arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";
      read.appendChild(arrow);

      card.appendChild(meta);
      card.appendChild(h);
      card.appendChild(ex);
      card.appendChild(read);
      card.addEventListener("click", function () { openReader(post); });
      listEl.appendChild(card);
    });
  }

  function openReader(post) {
    readerTitle.textContent = post.title;
    readerDate.textContent = formatTanggal(post.date);
    readerTag.textContent = post.tag;
    readerTag.dataset.tag = post.tag;
    readerBody.innerHTML = renderMarkdown(post.body);
    if (post.reel) {
      readerReel.href = post.reel;
      readerReelWrap.hidden = false;
    } else {
      readerReelWrap.hidden = true;
    }
    if (typeof reader.showModal === "function") {
      reader.showModal();
    } else {
      reader.setAttribute("open", "");
    }
    document.getElementById("reader-close").focus();
  }

  function closeReader() {
    if (reader.open && typeof reader.close === "function") reader.close();
    else reader.removeAttribute("open");
  }

  document.getElementById("reader-close").addEventListener("click", closeReader);
  reader.addEventListener("click", function (ev) {
    if (ev.target === reader) closeReader();
  });

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeFilter = chip.dataset.filter;
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-pressed", on ? "true" : "false");
      });
      renderList();
    });
  });

  function showError() {
    listEl.innerHTML = "";
    var p = document.createElement("p");
    p.className = "blog-status";
    p.textContent = "Ups, buku catatanku lagi tidak bisa dibuka dari sini. " +
      "Episode-episodenya tetap ada di bawah, dan cerita terbaruku selalu tayang di Instagram @naurasemenit.";
    listEl.appendChild(p);
  }

  fetch("posts/index.json")
    .then(function (r) {
      if (!r.ok) throw new Error("index " + r.status);
      return r.json();
    })
    .then(function (files) {
      return Promise.all(files.map(function (file) {
        return fetch("posts/" + file)
          .then(function (r) {
            if (!r.ok) throw new Error(file + " " + r.status);
            return r.text();
          })
          .then(function (raw) { return parsePost(raw, file.replace(/\.md$/, "")); })
          .catch(function () { return null; });
      }));
    })
    .then(function (loaded) {
      /* Terbaru di atas; tanggal sama mengikuti urutan posts/index.json. */
      posts = loaded.filter(Boolean).sort(function (a, b) {
        return String(b.date).localeCompare(String(a.date));
      });
      if (!posts.length) { showError(); return; }
      renderList();
    })
    .catch(showError);

  /* Tandai elemen untuk reveal; tanpa JS semua tetap terlihat. */
  document.querySelectorAll(
    ".chapter, .section-title, .section-desc, .filter-tabs, .journal-note"
  ).forEach(function (el) { el.classList.add("reveal"); });

  /* Reveal halus saat section masuk layar. */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          revealIO.unobserve(e.target);
        }
      });
    }, { threshold: 0, rootMargin: "0px 0px 120px 0px" });
    revealEls.forEach(function (el) { revealIO.observe(el); });
    setTimeout(function () {
      revealEls.forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-in");
      });
    }, 900);
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Active state navigasi mengikuti section yang sedang dibaca. */
  var navLinks = {};
  document.querySelectorAll("[data-nav]").forEach(function (a) {
    navLinks[a.dataset.nav] = a;
  });
  if ("IntersectionObserver" in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && navLinks[e.target.id]) {
          Object.keys(navLinks).forEach(function (k) {
            navLinks[k].classList.toggle("is-active", k === e.target.id);
          });
        }
      });
    }, { rootMargin: "-38% 0px -55% 0px" });
    ["blog", "episode", "tentang"].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) navIO.observe(s);
    });
  }
})();
