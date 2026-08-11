import { brands, brandOrder } from "/site-data.mjs";

const app = document.querySelector("#app");
const slug = location.pathname.split("/").filter(Boolean).at(-1) || "";

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[ch]);
}

function external(href, label, className = "") {
  if (!href) return "";
  return `<a class="${className}" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
}

function setTheme(b) {
  document.body.className = `brand-page theme-${b.layout}`;
  const root = document.documentElement;
  ["accent", "accent2", "bg", "surface", "surface2", "ink", "muted"].forEach(key => {
    root.style.setProperty(`--${key}`, b[key]);
  });
}

function gallery() {
  document.title = "NOCO Stüdyo — Website First Look";
  document.body.className = "gallery-page";
  app.innerHTML = `
    <main class="gallery-shell">
      <div class="concept-note gallery-note">
        <strong>NOCO STÜDYO</strong>
        <span>Excel + Google + güncel web + Instagram içerik araştırması</span>
      </div>
      <header class="gallery-head">
        <div>
          <p class="eyebrow">Kazanan 5 işletme • yeniden tasarlandı</p>
          <h1>Her marka için<br><em>gerçek bir ilk bakış.</em></h1>
        </div>
        <p>Şablon metinler kaldırıldı. Her konsept; işletmenin güncel ürünü, güven kanıtı, konumu ve müşterinin gerçek karar yoluna göre yeniden kuruldu.</p>
      </header>
      <section class="gallery-grid">
        ${brandOrder.map((key, index) => {
          const b = brands[key];
          return `<a class="gallery-card theme-${b.layout}" href="/${key}" style="--card-accent:${b.accent};--card-bg:${b.bg};--card-image:url('${b.heroImage}')">
            <span class="gallery-index">0${index + 1}</span>
            <div class="gallery-card-copy">
              <small>${escapeHtml(b.category)}</small>
              <h2>${escapeHtml(b.name)}</h2>
              <p>${escapeHtml(b.hero)}</p>
              <i>Konsepti aç ↗</i>
            </div>
          </a>`;
        }).join("")}
      </section>
      <footer class="gallery-foot"><span>NOCO Stüdyo • Bayrampaşa, İstanbul</span><span>Satış öncesi first-look seçkisi • resmî site değildir</span></footer>
    </main>`;
}

function brandPage(b) {
  setTheme(b);
  document.title = `${b.name} — Website First Look`;
  const contactHref = b.whatsapp || b.phoneHref;
  const galleryMarkup = b.gallery.length
    ? `<div class="social-grid">${b.gallery.map((src, i) => `<figure class="social-tile tile-${i + 1}"><img src="${src}" alt="${escapeHtml(b.name)} Instagram içeriğinden görsel ${i + 1}" loading="lazy"><figcaption>${i === 0 ? "Profil içeriği" : `0${i + 1}`}</figcaption></figure>`).join("")}</div>`
    : `<figure class="clinical-visual"><img src="${b.featureImage}" alt="${escapeHtml(b.name)} için değerlendirme konsept görseli" loading="lazy"><figcaption>Kişiye özel değerlendirme yaklaşımı</figcaption></figure>`;

  app.innerHTML = `
    <div class="concept-note">
      <strong>NOCO FIRST LOOK</strong>
      <span>Satış öncesi konsept • işletmenin resmî sitesi değildir</span>
      <a href="/">5 konsepte dön</a>
    </div>

    <header class="site-nav">
      <a class="brand" href="#top" aria-label="${escapeHtml(b.name)} ana sayfa">
        <span>${escapeHtml(b.monogram)}</span>
        <b>${escapeHtml(b.shortName)}</b>
      </a>
      <nav aria-label="Ana menü">
        <a href="#secenekler">Seçenekler</a>
        <a href="#neden">Neden biz?</a>
        <a href="#surec">Süreç</a>
        <a href="#iletisim">İletişim</a>
      </nav>
      <div class="nav-links">
        ${external(b.instagram, "Instagram", "nav-social")}
        <a class="nav-cta" href="${contactHref}" target="_blank" rel="noopener noreferrer">${escapeHtml(b.ctaLabel)}</a>
      </div>
    </header>

    <main id="top">
      <section class="hero-specific">
        <div class="hero-copy">
          <p class="eyebrow">${escapeHtml(b.eyebrow)}</p>
          <h1>${escapeHtml(b.hero)}</h1>
          <p class="hero-sub">${escapeHtml(b.sub)}</p>
          <div class="hero-actions">
            <a class="button primary" href="${contactHref}" target="_blank" rel="noopener noreferrer">${escapeHtml(b.ctaLabel)} <span>↗</span></a>
            <a class="button ghost" href="#secenekler">${b.layout === "heritage" ? "Menüyü keşfet" : b.layout === "jewel" ? "Koleksiyonu keşfet" : "Neler sunuluyor?"}</a>
          </div>
          <div class="hero-micro">
            <span>${escapeHtml(b.heroLine)}</span>
            <span>${escapeHtml(b.address)}</span>
          </div>
        </div>
        <div class="hero-media">
          <div class="hero-image-wrap"><img src="${b.heroImage}" alt="${escapeHtml(b.name)} marka ve hizmet görseli"></div>
          <div class="hero-rating"><strong>${escapeHtml(b.rating)}</strong><span>Google</span><small>${escapeHtml(b.reviews)} yorum</small></div>
          <div class="hero-stamp"><span>${escapeHtml(b.category)}</span></div>
        </div>
      </section>

      <section class="signal-rail" aria-label="Güven göstergeleri">
        ${b.stats.map(s => `<div><strong>${escapeHtml(s.value)}</strong><span>${escapeHtml(s.label)}</span></div>`).join("")}
      </section>

      <section class="offer-section" id="secenekler">
        <header class="section-head">
          <p class="eyebrow">${escapeHtml(b.category)}</p>
          <h2>${escapeHtml(b.offersTitle)}</h2>
          <p>${escapeHtml(b.offersIntro)}</p>
        </header>
        <div class="highlight-row">${b.highlights.map(h => `<span>${escapeHtml(h)}</span>`).join("")}</div>
        <div class="offer-grid">
          ${b.offers.map((o, i) => `<article>
            <span class="offer-tag">${escapeHtml(o.tag)}</span>
            <h3>${escapeHtml(o.title)}</h3>
            <p>${escapeHtml(o.text)}</p>
            <a href="${contactHref}" target="_blank" rel="noopener noreferrer">Bilgi al <span>→</span></a>
            <i>0${i + 1}</i>
          </article>`).join("")}
        </div>
      </section>

      <section class="evidence" id="neden">
        <div class="evidence-copy">
          <p class="eyebrow">${escapeHtml(b.evidenceKicker)}</p>
          <h2>${escapeHtml(b.evidenceTitle)}</h2>
          <p>${escapeHtml(b.evidenceText)}</p>
          <blockquote>${escapeHtml(b.quote)}</blockquote>
          <div class="source-links">
            ${external(b.instagram, b.instagramLabel, "source-link")}
            ${external(b.website, b.websiteLabel || "Resmî site", "source-link")}
          </div>
        </div>
        ${galleryMarkup}
      </section>

      <section class="process" id="surec">
        <header class="section-head compact">
          <p class="eyebrow">Kolay karar, net sonraki adım</p>
          <h2>${escapeHtml(b.processTitle)}</h2>
        </header>
        <div class="process-grid">
          ${b.process.map(p => `<article><span>${escapeHtml(p[0])}</span><h3>${escapeHtml(p[1])}</h3><p>${escapeHtml(p[2])}</p></article>`).join("")}
        </div>
      </section>

      <section class="contact" id="iletisim">
        <div>
          <p class="eyebrow">${escapeHtml(b.ctaKicker)}</p>
          <h2>${escapeHtml(b.ctaTitle)}</h2>
        </div>
        <div class="contact-info">
          <p><span>Adres</span>${escapeHtml(b.address)}</p>
          <p><span>Telefon</span><a href="${b.phoneHref}">${escapeHtml(b.phone)}</a>${b.altPhone ? `<small>${escapeHtml(b.altPhone)}</small>` : ""}</p>
          <div class="contact-actions">
            <a class="button primary" href="${contactHref}" target="_blank" rel="noopener noreferrer">${escapeHtml(b.ctaLabel)} <span>↗</span></a>
            <a class="button ghost" href="${b.map}" target="_blank" rel="noopener noreferrer">${escapeHtml(b.secondaryCta)}</a>
          </div>
        </div>
      </section>

      <aside class="research-note">
        <span>FIRST LOOK SOURCE NOTE</span>
        <p>${escapeHtml(b.sourceNote)}</p>
        ${b.compliance ? `<small>${escapeHtml(b.compliance)}</small>` : ""}
      </aside>
    </main>

    <footer class="site-foot">
      <div class="brand footer-brand"><span>${escapeHtml(b.monogram)}</span><b>${escapeHtml(b.shortName)}</b></div>
      <div>${external(b.instagram, b.instagramLabel)}${b.website ? external(b.website, "Web sitesi") : ""}</div>
      <p>First-look concept by <strong>NOCO Stüdyo</strong></p>
    </footer>`;
}

if (brands[slug]) brandPage(brands[slug]);
else gallery();
