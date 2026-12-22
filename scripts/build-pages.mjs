// index.html'deki üst menü ve alt bölümü kullanarak hizmet sayfalarını ve sitemap.xml'i üretir.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { areas, pages } from './service-pages.mjs';

const SITE = 'https://www.alanyasutesisati.com/';
const root = new URL('../', import.meta.url);
const home = readFileSync(new URL('index.html', root), 'utf8').replace(/\r\n/g, '\n');
const pick = (start, end) => {
  const a = home.indexOf(start), b = home.indexOf(end, a);
  if (a < 0 || b < 0) throw new Error(`index.html içinde bulunamadı: ${start}`);
  return home.slice(a, b + end.length);
};
const toSub = html => html.replace(/href="#/g, 'href="../#').replace(/href="(alanya-[a-z-]+\/)"/g, 'href="../$1"');
const header = toSub(pick('<header class="navbar">', '</header>')).replace('href="../#anasayfa"', 'href="../"');
const tail = toSub(pick('<footer>', '</footer>')) + '\n' + pick('<a class="whatsapp-float"', '</a>') + '\n' + pick('<nav class="mobile-contact-bar"', '</nav>');
const headLinks = pick('<link rel="stylesheet"', 'display=swap" rel="stylesheet" />');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const areaText = `${areas.slice(0, -1).join(', ')} ve ${areas.at(-1)} başta olmak üzere Alanya genelinde çalışıyoruz. Bulunduğunuz yer listede yoksa arayıp sorabilirsiniz.`;
const wa = t => `https://wa.me/905327973664?text=${encodeURIComponent(t)}`;

for (const p of pages) {
  const url = `${SITE}${p.slug}/`;
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', name: p.nav, serviceType: p.service, description: p.description, url, image: `${SITE}hizmet/${p.image}.webp`, provider: { '@id': `${SITE}#isletme` }, areaServed: { '@type': 'City', name: 'Alanya' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: SITE },
      { '@type': 'ListItem', position: 2, name: p.nav, item: url } ] } ] };
  const related = p.related.map(s => pages.find(x => x.slug === s)).map(x => `<a href="../${x.slug}/"><strong>${x.nav}</strong></a>`).join('');
  const html = `<!doctype html>
<!-- Bu dosya otomatik üretilir. Düzenlemek için: scripts/service-pages.mjs -->
<html lang="tr">
<head>
<meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#0a0908" />
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}" />
<link rel="canonical" href="${url}" />
<meta property="og:type" content="website" /><meta property="og:locale" content="tr_TR" /><meta property="og:site_name" content="Ekmel Yiğit Tesisat" />
<meta property="og:title" content="${esc(p.title)}" /><meta property="og:description" content="${esc(p.description)}" />
<meta property="og:url" content="${url}" /><meta property="og:image" content="${SITE}og-image.jpg" /><meta name="twitter:card" content="summary_large_image" />
${headLinks}
<script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>
<body>
<a class="skip-link" href="#icerik">İçeriğe geç</a>
${header}
<main id="icerik">
<section class="page-hero"><div class="container page-hero-grid">
<div><nav class="breadcrumb" aria-label="Sayfa yolu"><a href="../">Ana sayfa</a><span aria-hidden="true">/</span><span>${p.nav}</span></nav>
<h1>${p.h1[0]} <em>${p.h1[1]}</em></h1><p class="hero-desc">${p.intro}</p>
<div class="hero-actions"><a class="button" href="tel:+905419120732">0541 912 07 32</a><a class="text-link" href="${wa(`Merhaba, ${p.service.toLocaleLowerCase('tr')} hakkında bilgi almak istiyorum.`)}" target="_blank" rel="noopener noreferrer">WhatsApp’tan yazın</a></div></div>
<img src="/hizmet/${p.image}.webp" width="${p.size[0]}" height="${p.size[1]}" alt="${esc(p.alt)}" fetchpriority="high" />
</div></section>
<section class="section page-body"><div class="container page-grid">
<div class="prose">${p.sections.map(([h, t]) => `<h2>${h}</h2><p>${t}</p>`).join('\n')}</div>
<aside><h2>Yaptığımız işler</h2><ul>${p.list.map(x => `<li>${x}</li>`).join('')}</ul></aside>
</div></section>
<section class="section faq"><div class="container"><h2>Sık sorulan <em>sorular.</em></h2><div class="faq-list">
${p.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a === '@areas' ? areaText : a}</p></details>`).join('\n')}
</div></div></section>
<section class="section related"><div class="container"><h2>Diğer <em>hizmetlerimiz.</em></h2><nav class="system-legend" aria-label="Diğer hizmetler">${related}</nav></div></section>
</main>
${tail}
<script type="module" src="/main.js"></script>
</body></html>
`;
  mkdirSync(new URL(`${p.slug}/`, root), { recursive: true });
  writeFileSync(new URL(`${p.slug}/index.html`, root), html);
}
writeFileSync(new URL('public/sitemap.xml', root), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['', ...pages.map(p => `${p.slug}/`)].map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`);
