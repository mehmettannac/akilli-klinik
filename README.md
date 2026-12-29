# Avlu Akıllı Klinik

Kurgusal bir akıllı klinik için Türkçe ve İngilizce, mobile first web sitesi. Akdeniz Üniversitesi, Web Tasarımının Temelleri dersi final projesi.

**Canlı site:** https://mehmettannac.github.io/akilli-klinik/

Ana sayfadaki kat planı sitenin merkezidir: saati değiştirince odaların doluluğu değişir, bir odaya dokununca ayrıntısı görünür. Tüm klinik verileri örnektir.

## Teknolojiler

- HTML, CSS ve JavaScript (framework yok)
- Bileşenleri HTML'e çeviren küçük bir Node.js derleyicisi (`scripts/build.mjs`)
- SVG çizimleri WebP'ye çeviren `sharp`
- Yayın: GitHub Pages (`docs/` klasörü)

## Kurulum

Node.js 20 veya üstü gerekir.

```bash
git clone https://github.com/mehmettannac/akilli-klinik.git
cd akilli-klinik
npm install
npm run dev      # derler ve http://localhost:4173/akilli-klinik/ adresinde açar
npm run images   # çizimleri yeniden üretir (yalnızca çizim değişirse)
```

## Klasörler

| Klasör | İçerik |
| --- | --- |
| `src/css/tokens.css` | Stil rehberi: renk, font, boşluk, köşe yarıçapı |
| `src/components` | Header, footer, buton, form alanı, kat planı, kaydırıcı |
| `src/pages` | Sayfa içerikleri, Türkçe ve İngilizce bir arada |
| `src/js` | Menü, kat planı, kaydırıcı, EKG çizgisi, kaydırma animasyonu, form |
| `docs` | Yayınlanan çıktı (elle düzenlenmez) |

Klavyede **G** tuşu 12 kolonlu gridi gösterir.

## Sayfalar

| Türkçe | English |
| --- | --- |
| [Ana sayfa](https://mehmettannac.github.io/akilli-klinik/) | [Home](https://mehmettannac.github.io/akilli-klinik/en/) |
| [Akıllı sistemler](https://mehmettannac.github.io/akilli-klinik/akilli-sistemler.html) | [Smart systems](https://mehmettannac.github.io/akilli-klinik/en/smart-systems.html) |
| [Kardiyoloji](https://mehmettannac.github.io/akilli-klinik/kardiyoloji.html) | [Cardiology](https://mehmettannac.github.io/akilli-klinik/en/cardiology.html) |
| [İletişim](https://mehmettannac.github.io/akilli-klinik/iletisim.html) | [Contact](https://mehmettannac.github.io/akilli-klinik/en/contact.html) |

Bulunamayan adreslerde iki dilde özel 404 sayfası açılır.

## Kaynaklar

- Fontlar: Familjen Grotesk ve Onest (SIL Open Font License), Fontsource paketlerinden
- Görseller: Tamamı bu proje için kodla çizildi, stok görsel yok
- Site yapay zekâ desteğiyle (Claude) geliştirildi
