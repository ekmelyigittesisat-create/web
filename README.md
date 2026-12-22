# Ekmel Yiğit Tesisat

Mobil öncelikli kurumsal web sitesi.

## Geliştirme

Node.js 24 ile `npm ci`, ardından `npm run dev`.

## Yayın

`npm run deploy` siteyi derler ve yalnızca `dist/` çıktısını `gh-pages` dalına gönderir. Bu yöntem ek workflow yetkisi gerektirmez. Kaynak kod için `git push origin main` kullanılır.

GitHub Pages kaynağı: `gh-pages` dalı, `/` klasörü. Geçici site adresi: https://ekmelyigittesisat-create.github.io/web/

## Ana alan adı ve Vercel

Ana site adresi: https://www.alanyasutesisati.com/

Canonical URL, paylaşım etiketleri, kuruluş bilgileri, robots.txt ve sitemap.xml bu alan adını kullanır. Marka adı Ekmel Yiğit Tesisat, iletişim e-postası ekmelyigittesisat@gmail.com olarak korunur.

Vercel, `main` dalından Vite projesini derler; çıktı klasörü `dist` olarak vercel.json içinde tanımlıdır. Vercel Domains bölümünde `alanyasutesisati.com` ve `www.alanyasutesisati.com` eklenmeli; `alanyasutesisati.com` adresi `www` adresine yönlenir. DNS hedefleri Vercel panelinde bu alan adı için gösterilen değerlerden alınmalıdır. DNS ve SSL ayarları kaynak kodundan ayrı yönetilir.

GitHub Pages geçici adresi çalışmaya devam eder. Vercel ile çakışmaması için GitHub Pages'e özel alan adı atanmaz. Göreli dosya yolları hem `/web/` hem kök alan adını destekler.

## Hizmet sayfaları ve SEO

Hizmet sayfalarının başlık, açıklama ve metinleri `scripts/service-pages.mjs` dosyasındadır. `npm run dev` ve `npm run build` bu dosyadan `alanya-*/index.html` sayfalarını ve `public/sitemap.xml` dosyasını üretir; üretilen sayfalar elle düzenlenmez. Üst menü ve alt bölüm `index.html` dosyasından alınır.
