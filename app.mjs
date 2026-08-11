import { brands, brandOrder } from "/site-data.mjs";

const app = document.querySelector("#app");
const slug = location.pathname.split("/").filter(Boolean).at(-1) || "";

function escapeHtml(value) {
  return String(value).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
}

function gallery() {
  document.title = "NOCO Stüdyo — Website First Look";
  app.innerHTML = `
    <main class="gallery-shell">
      <div class="concept-note"><strong>NOCO STÜDYO</strong><span>Website first-look seçkisi • satış öncesi konsept</span></div>
      <header class="gallery-head">
        <p class="eyebrow">5 marka • 5 ayrı yön</p>
        <h1>Her işletme için<br><em>aynı site değil.</em></h1>
        <p>İşletmenin gerçek Google/Instagram sinyallerinden çıkarılmış, mobil ve dönüşüm odaklı ilk bakış tasarımları.</p>
      </header>
      <section class="gallery-grid">
        ${brandOrder.map((key, index) => {
          const b = brands[key];
          return `<a class="gallery-card" href="/${key}" style="--card-accent:${b.accent};--card-bg:${b.bg};background-image:linear-gradient(180deg,transparent 15%,${b.bg} 92%),url('${b.image}')">
            <span>0${index + 1}</span><div><small>${escapeHtml(b.sector)}</small><h2>${escapeHtml(b.name)}</h2><p>${escapeHtml(b.hero)}</p></div>
          </a>`;
        }).join("")}
      </section>
      <footer class="gallery-foot">NOCO Stüdyo • Bayrampaşa, İstanbul</footer>
    </main>`;
}

function brandPage(b) {
  document.title = `${b.name} — Website First Look`;
  document.documentElement.style.setProperty("--accent", b.accent);
  document.documentElement.style.setProperty("--bg", b.bg);
  document.documentElement.style.setProperty("--surface", b.surface);
  document.documentElement.style.setProperty("--ink", b.ink);
  document.documentElement.style.setProperty("--muted", b.muted);
  const contactHref = b.whatsapp || b.phoneHref;
  const contactLabel = b.whatsapp ? "WhatsApp’tan sor" : "Hemen ara";
  app.innerHTML = `
    <div class="concept-note"><strong>NOCO FIRST LOOK</strong><span>Bu sayfa satış öncesi konsepttir; işletmenin resmî sitesi değildir.</span><a href="/">Tüm konseptler</a></div>
    <header class="site-nav">
      <a class="brand" href="#top"><span>${escapeHtml(b.monogram)}</span><b>${escapeHtml(b.name)}</b></a>
      <nav><a href="#hizmetler">Hizmetler</a><a href="#yaklasim">Yaklaşım</a><a href="#iletisim">İletişim</a></nav>
      <a class="nav-cta" href="${contactHref}">${contactLabel}</a>
    </header>
    <main id="top">
      <section class="hero" style="--hero:url('${b.image}')">
        <div class="hero-copy">
          <p class="eyebrow">${escapeHtml(b.eyebrow)}</p>
          <h1>${escapeHtml(b.hero)}</h1>
          <p class="hero-sub">${escapeHtml(b.sub)}</p>
          <div class="hero-actions"><a class="button primary" href="${contactHref}">${contactLabel}</a><a class="button ghost" href="#hizmetler">Neler sunuyoruz?</a></div>
        </div>
        <div class="hero-proof"><strong>${b.rating}</strong><span>Google puanı</span><i></i><strong>${escapeHtml(b.reviews.split(" ")[0])}</strong><span>${escapeHtml(b.reviews.split(" ").slice(1).join(" "))}</span></div>
      </section>
      <section class="proof-strip">${b.proof.map(p => `<span>${escapeHtml(p)}</span>`).join("")}</section>
      <section class="services" id="hizmetler">
        <div class="section-intro"><p class="eyebrow">Net seçim, kolay aksiyon</p><h2>Aradığınızı hızla bulun.</h2></div>
        <div class="service-grid">${b.services.map(s => `<article><span>${s.n}</span><h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.text)}</p><a href="${contactHref}">Bilgi al →</a></article>`).join("")}</div>
      </section>
      <section class="story" id="yaklasim">
        <figure style="background-image:url('${b.image2}')"><figcaption>${escapeHtml(b.sector)}</figcaption></figure>
        <div><p class="eyebrow">Yeni dijital deneyim</p><h2>${escapeHtml(b.storyTitle)}</h2><p>${escapeHtml(b.story)}</p><div class="micro-proof">${b.proof.map(p => `<span>✓ ${escapeHtml(p)}</span>`).join("")}</div></div>
      </section>
      <section class="contact" id="iletisim">
        <p class="eyebrow">Bir sonraki adım</p><h2>Doğru bilgiyi alın,<br>kararınızı kolay verin.</h2><p>${escapeHtml(b.address)}</p>
        ${b.healthNote ? `<small class="health-note">${escapeHtml(b.healthNote)}</small>` : ""}
        <div class="contact-actions"><a class="button primary" href="${contactHref}">${contactLabel}</a><a class="button ghost" href="${b.phoneHref}">${escapeHtml(b.phone)}</a></div>
      </section>
    </main>
    <footer class="site-foot"><span>${escapeHtml(b.name)}</span><span>First-look concept by NOCO Stüdyo</span></footer>`;
}

if (brands[slug]) brandPage(brands[slug]); else gallery();
