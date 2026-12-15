# Ekmel Yiğit Tesisat

Mobil öncelikli kurumsal web sitesi.

## Geliştirme

Node.js 24 ile `npm ci`, ardından `npm run dev`.

## Yayın

`npm run deploy` siteyi derler ve yalnızca `dist/` çıktısını `gh-pages` dalına gönderir. Bu yöntem ek workflow yetkisi gerektirmez. Kaynak kod için `git push origin main` kullanılır.

GitHub Pages kaynağı: `gh-pages` dalı, `/` klasörü. Geçici site adresi: https://ekmelyigittesisat-create.github.io/web/

Göreli dosya yolları sayesinde site `/web/` altında ve ileride bağlanacak özel alan adında çalışır. Alan adı henüz satın alınmamış veya yapılandırılmamıştır.
