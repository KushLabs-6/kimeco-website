window.KC_CMS = {
  defaults: {
    heroEyebrow: "Roots Rock Culture · Real Music. Real Vibes.",
    heroTitle: "Kimeco",
    heroSub: "Jamaican roots-rock reggae singer and songwriter Kimberly Sabrina Lewin. Trained at the Edna Manley School of Music and grounded in conscious culture, Kimeco delivers music with a message—honest, soulful, and timeless.",
    stats: [
      { title: "St. Catherine, JA", sub: "Born Nov 25 · Roots & Culture" },
      { title: "Edna Manley", sub: "School of Music trained" },
      { title: "5+ Platforms", sub: "Spotify, Apple, Deezer & more" }
    ],
    dubTitle: "Custom Dubplates & Specials",
    dubDesc: "Book exclusive custom dubplates, sound system specials, jingles, and musical collaborations with Kimeco's unmistakable roots-rock vocal power.",
    dubItems: [
      "Sound System Dubplates & Specials",
      "Live Band & Acoustic Performances",
      "Studio Features & Musical Collaborations"
    ],
    tours: [
      { tag: "Live Band", title: "Stage & Festival Bookings", desc: "Full-band or track-show sets delivering conscious roots-rock reggae, choir-honed harmonies, and commanding stage presence." },
      { tag: "Culture", title: "Roots Rock Showcase", desc: "Authentic Jamaican culture music celebrating heritage, resilience, and uplifting messages for international audiences." },
      { tag: "Collaborations", title: "Live Sessions & Media", desc: "Available for radio live sessions, acoustic showcases, cultural festivals, and international tour dates." }
    ],
    mgmt: {
      bookingName: "Kimeco Official Bookings",
      bookingContact: "+1 (876) 345-8534",
      roadManagerName: "Jermaine Smith",
      roadManagerContact: "+1 (876) 345-8534",
      managerName: "Fill in via /admin",
      managerContact: "Add email or phone in /admin"
    },
    album: [
      { src: "assets/kimeco-2.jpg", cap: "Kimeco — Jamaican Roots" },
      { src: "assets/kimeco-1.jpg", cap: "Rockers International, Kingston" },
      { src: "assets/kimeco-3.jpg", cap: "In the Studio" },
      { src: "assets/kimeco-4.jpg", cap: "Kimeco Portrait" },
      { src: "assets/kimeco-5.jpg", cap: "Roots Rock Culture" },
      { src: "assets/kimeco-6.jpg", cap: "Live & Acoustic" },
      { src: "assets/kimeco-7.jpg", cap: "Music with a Message" },
      { src: "assets/kimeco-press-kit.jpg", cap: "Official Press Kit Graphic" }
    ],
    epkBios: [
      "Kimberly Sabrina Lewin, known in the music world as Kimeco, was born on November 25, 1997, at Spanish Town Hospital, St. Catherine, to Maxine Gayle-Lewin and Arthur Lewin. Growing up with five sisters and one brother, Kimberly's journey into music began early on.",
      "From her days at Wrights Basic School to Point Hill Leased Primary and Junior High, Kimberly's talent for music shone through. She became one of two lead singers in her school choir, captivating audiences with her voice at various events and even at her graduation ceremony.",
      "Her passion for music continued into high school at Tacius Golding High, where she gained recognition for her lyrical prowess. Winning competitions and earning accolades fueled her desire to pursue music further.",
      "Despite facing challenges and distractions, Kimberly's determination never wavered. She juggled her love for singing with her studies, eventually finding her way to the Edna Manley School of Music, where she excelled in her first term, earning an impressive grade.",
      "With the guidance and mentorship from her partner Jermaine Smith, Kimberly embraced her roots in culture music, recording tracks that reflected her journey and experiences as a testament to her growth as an artist."
    ]
  },
  load() {
    try {
      const s = localStorage.getItem("kc_cms_data");
      if (s) return { ...this.defaults, ...JSON.parse(s) };
    } catch (_) {}
    return JSON.parse(JSON.stringify(this.defaults));
  },
  save(data) {
    localStorage.setItem("kc_cms_data", JSON.stringify(data));
  }
};

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const r = await fetch("kimeco-content.json", { cache: "no-store" });
    if (r.ok && !localStorage.getItem("kc_cms_data")) {
      window.KC_CMS.save(await r.json());
    }
  } catch (_) {}

  const cms = window.KC_CMS.load();

  if (document.getElementById("music")) {
    const he = document.querySelector(".hero .eyebrow");
    if (he && cms.heroEyebrow) he.innerHTML = `<span class="rasta-dots"><i></i><i></i><i></i></span> ${cms.heroEyebrow}`;
    const hs = document.querySelector(".hero .hero-sub");
    if (hs && cms.heroSub) hs.textContent = cms.heroSub;
    const stats = document.querySelector(".hero-stats");
    if (stats && cms.stats) {
      stats.innerHTML = cms.stats.map(s => `<div class="stat"><strong>${s.title}</strong><span>${s.sub}</span></div>`).join("");
    }

    const dt = document.getElementById("dubTitle");
    if (dt && cms.dubTitle) dt.textContent = cms.dubTitle;
    const dd = document.getElementById("dubDesc");
    if (dd && cms.dubDesc) dd.textContent = cms.dubDesc;
    const dl = document.getElementById("dubList");
    if (dl && cms.dubItems) {
      dl.innerHTML = cms.dubItems.map(x => `<li>${x}</li>`).join("");
    }

    const tourGrid = document.getElementById("tourGrid");
    if (tourGrid && cms.tours) {
      tourGrid.innerHTML = cms.tours.map((t, i) => `
        <div class="card">
          <span class="tag ${i % 3 === 0 ? "tag-gold" : i % 3 === 1 ? "tag-green" : "tag-red"}">${t.tag}</span>
          <h3 style="margin-top:0.65rem;">${t.title}</h3>
          <p style="color:var(--text-muted);margin-bottom:0;font-size:0.9rem;">${t.desc}</p>
        </div>`).join("");
    }

    const alb = document.getElementById("albumGrid");
    if (alb && cms.album) {
      alb.innerHTML = cms.album.map((g, i) => `
        <div class="gallery-item" data-album-idx="${i}">
          <img src="${g.src}" alt="${g.cap}" loading="lazy" />
          <div class="gallery-cap">${g.cap}</div>
        </div>`).join("");
    }
  }

  // Hydrate Management cards (both index.html and epk.html)
  const mgmtGrid = document.getElementById("mgmtGrid");
  if (mgmtGrid && cms.mgmt) {
    mgmtGrid.innerHTML = `
      <div class="mgmt-card">
        <span>Booking</span>
        <strong>${cms.mgmt.bookingName || "Kimeco Bookings"}</strong>
        <small>${cms.mgmt.bookingContact || ""}</small>
      </div>
      <div class="mgmt-card">
        <span>Road Manager</span>
        <strong>${cms.mgmt.roadManagerName || "Jermaine Smith"}</strong>
        <small>${cms.mgmt.roadManagerContact || "+1 (876) 345-8534"}</small>
      </div>
      <div class="mgmt-card">
        <span>Manager</span>
        <strong>${cms.mgmt.managerName || "Open"}</strong>
        <small>${cms.mgmt.managerContact || ""}</small>
      </div>`;
  }

  // Hydrate EPK Bio
  const bioPaper = document.getElementById("epkBioPaper");
  if (bioPaper && cms.epkBios) {
    const tag = bioPaper.querySelector(".tag");
    bioPaper.innerHTML = "";
    if (tag) bioPaper.appendChild(tag);
    cms.epkBios.forEach(txt => {
      const p = document.createElement("p");
      p.textContent = txt;
      bioPaper.appendChild(p);
    });
  }

  // Mobile nav
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Album Lightbox with Prev / Next
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lbPrev");
  const nextBtn = document.getElementById("lbNext");
  let curIdx = 0;

  function showSlide(i) {
    const items = cms.album || [];
    if (!items.length) return;
    curIdx = (i + items.length) % items.length;
    lightboxImg.src = items[curIdx].src;
    lightbox.classList.add("open");
  }

  if (lightbox && lightboxImg) {
    document.body.addEventListener("click", (e) => {
      const el = e.target.closest("[data-album-idx]");
      if (el) {
        showSlide(parseInt(el.getAttribute("data-album-idx"), 10) || 0);
        return;
      }
      const single = e.target.closest("[data-lightbox]");
      if (single) {
        lightboxImg.src = single.getAttribute("data-lightbox");
        lightbox.classList.add("open");
      }
    });
    if (prevBtn) prevBtn.addEventListener("click", () => showSlide(curIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showSlide(curIdx + 1));
    const closeLb = () => lightbox.classList.remove("open");
    if (lightboxClose) lightboxClose.addEventListener("click", closeLb);
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLb(); });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") showSlide(curIdx - 1);
      if (e.key === "ArrowRight") showSlide(curIdx + 1);
    });
  }
});
