# Dilek Demir — Psikolojik Danışmanlık Web Sitesi

Çocuk, ergen ve aile danışmanlığı için üretilmiş, dönüşüm odaklı kurumsal web
sitesi. Next.js 16 (App Router), TypeScript, Tailwind CSS v4 ve Framer Motion.

## Hızlı başlangıç

```bash
npm install
npm run dev
```

`http://localhost:3000` adresinde açılır.

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Üretim derlemesi (tüm sayfalar statik üretilir) |
| `npm start` | Üretim sunucusu |
| `npm run lint` | ESLint |

## Yayına almadan önce doldurulması gerekenler

Tüm kimlik ve iletişim bilgileri **tek dosyadan** yönetilir:
[`lib/site.ts`](lib/site.ts). İçindeki `// TODO` işaretli alanları güncelleyin:

- `social.instagram` — henüz boş; boş bırakıldığında ilgili ikon gizlenir
- `contact.geo` ve `contact.mapsEmbedUrl` — şu an Gebze merkezli genel konum
- `contact.phone` / `phoneHref` — **şu an boş.** Boş kaldığı sürece telefonla
  ilgili tüm arayüz öğeleri (header bağlantısı, footer satırı, mobil çubuk
  butonu, iletişim kartı) gizlenir ve yerlerini e-posta alır; numara eklendiğinde
  hepsi kendiliğinden görünür olur.
- `url` — canlı alan adı (metadata, sitemap ve JSON-LD bu değeri kullanır)

Ayrıca:

- **Yasal metinler** (`app/kvkk`, `app/gizlilik-politikasi`,
  `app/cerez-politikasi`) şablondur; yayına almadan önce bir hukuk danışmanı
  tarafından gözden geçirilmelidir.
- `lib/content/about.ts` içindeki `trainings` listesi örnek verilerle doludur;
  gerçek sertifika/eğitim bilgileriyle güncelleyin.

## İçerik yönetimi

### Blog yazısı ekleme

`content/blog/` altına bir `.md` dosyası ekleyin. Dosya adı URL olur
(`ornek-yazi.md` → `/blog/ornek-yazi`).

```markdown
---
title: "Yazı Başlığı"
description: "Arama sonuçlarında görünecek 150-160 karakterlik özet."
date: "2026-09-01"
category: "Ebeveynlik"   # Çocuk | Ergen | Ebeveynlik | Aile | Okul | Sınav Kaygısı
tags: ["ebeveynlik", "sınırlar"]
draft: false             # true ise yayınlanmaz
---

Markdown içerik...
```

Okuma süresi otomatik hesaplanır; `readingTime` alanıyla elle de verilebilir.
Yeni yazı sitemap'e, kategori filtresine ve "ilgili yazılar" bölümüne kendiliğinden eklenir.

### Hizmet ekleme / düzenleme

[`lib/content/services.ts`](lib/content/services.ts) içindeki `services` dizisi.
Her kayıt otomatik olarak; ana sayfa kartlarına (`featured: true` ise), hizmetler
sayfasına, `/hizmetler/[slug]` detay sayfasına, sitemap'e ve `Service` şemasına yansır.
İkonlar [`components/graphics/Icons.tsx`](components/graphics/Icons.tsx) içinde tanımlıdır.

### Diğer içerikler

- Süreç adımları: `lib/content/process.ts`
- S.S.S.: `lib/content/faq.ts` (`featured: true` olanlar ana sayfada görünür)
- Hakkımda: `lib/content/about.ts`

## Danışman fotoğrafı ekleme

Tasarım fotoğrafsız çalışacak şekilde kurulmuştur (soyut illüstrasyon). Fotoğraf
hazır olduğunda görseli `public/` altına koyup `HeroVisual` bileşenine iletin —
çerçeve, gölge ve güven rozeti aynı kalır:

```tsx
<HeroVisual photo={{ src: "/dilek-demir.jpg", alt: "Dilek Demir" }} />
```

Kullanıldığı yerler: `components/sections/Hero.tsx` ve `app/hakkimda/page.tsx`.

## CMS'e geçiş

Blog içerikleri bir repository arayüzünün arkasındadır:
[`lib/content/blog.ts`](lib/content/blog.ts) içindeki `BlogRepository`. Sayfalar
yalnızca bu arayüze bağımlıdır. Sanity / Contentful / Supabase'e geçerken tek
yapılması gereken, aynı arayüzü uygulayan yeni bir repository yazıp şu satırı
değiştirmektir:

```ts
export const blog: BlogRepository = fileSystemBlogRepository;
```

İstemci tarafında da kullanılan tipler (`Post`, `PostMeta`) ayrı bir dosyadadır:
`lib/content/post.ts`.

## SEO

- Sayfa bazlı metadata: `lib/seo.ts` → `buildMetadata()`
- Schema.org (`@graph`): `lib/schema.ts` — `ProfessionalService` + `LocalBusiness`,
  `Person`, `WebSite`, `Service`, `BlogPosting`, `FAQPage`, `BreadcrumbList`
- `app/sitemap.ts` ve `app/robots.ts` otomatik üretilir
- Open Graph görseli `app/opengraph-image.tsx` içinde dinamik olarak çizilir
- Her sayfada canonical URL ve Türkçe `lang="tr"`

## Erişilebilirlik ve performans

Üretim derlemesinde ölçülen Lighthouse (mobil) skorları:

| Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- |
| 96 | 100 | 100 | 100 |

Bunu koruyan başlıca kararlar:

- Tüm sayfalar statik üretilir (SSG); görseller SVG, ikonlar satır içi
- Tek bir değişken font ailesi (Inter, `latin` + `latin-ext`)
- Ekranın üst kısmındaki giriş animasyonu CSS ile yapılır; başlık ve giriş
  paragrafı hiç animasyonlu değildir (LCP'yi geciktirmemek için)
- Framer Motion `LazyMotion` + `m` bileşenleriyle tembel yüklenir
- Harita `loading="lazy"` ile yüklenir; sitede üçüncü taraf betiği yoktur
- `prefers-reduced-motion` tüm animasyonları devre dışı bırakır
- JavaScript kapalıyken içeriğin görünür kalması için `<noscript>` yedeği vardır

## Yayınlama (Cloudflare)

Site **statik olarak dışa aktarılır** (`output: "export"`): `next build` komutu
`out/` klasörüne saf HTML/CSS/JS yazar ve Cloudflare bunu doğrudan servis eder.
Sunucu çalışma zamanı (OpenNext/Workers) gerekmez.

Depodaki [`wrangler.jsonc`](wrangler.jsonc) bu kurulumu tanımlar; Worker adı
Cloudflare'deki proje adıyla **birebir aynı olmalıdır**. Cloudflare projesinin
ayarları:

| Ayar | Değer |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

Yerelde Cloudflare'in gerçek davranışını (temiz URL'ler, 404 sayfası, `_headers`)
denemek için:

```bash
npm run build
npx wrangler dev
```

Alan adı bağlandığında yapılacaklar:

Alan adı: **dilekdemir.net** (Hostinger'de kayıtlı, DNS yönetimi Cloudflare'de).
Workers'a özel alan adı bağlanabilmesi için alan adının nameserver'ları
Cloudflare'i göstermek zorundadır.

1. Cloudflare'de **Add a site** ile alan adını ekleyin ve Hostinger panelinden
   nameserver'ları Cloudflare'inkilerle değiştirin. Mevcut MX (e-posta)
   kayıtlarının taşındığını doğrulayın.
2. Worker ayarlarında **Domains & Routes → Add → Custom domain** ile
   `dilekdemir.net` ve `www.dilekdemir.net` adreslerini bağlayın; SSL otomatik
   oluşturulur.
3. Tek bir ana adres bırakın: `www` alt alan adını bir **Redirect Rule** ile
   apex adrese **301** yönlendirin ve `workers.dev` adresini kapatın. Aynı
   sitenin birden fazla adresten yayınlanması SEO'yu böler.
4. Google Search Console'a `sitemap.xml` adresini gönderin.

`lib/site.ts` içindeki `url` alanı canlı alan adını tutar; yeni bir alan adına
geçilirse yalnızca bu satır değişir.

### Statik dışa aktarmanın getirdiği iki kısıt

- **Görsel optimizasyonu kapalıdır** (`images.unoptimized`). Danışman fotoğrafı
  eklenirken görsel, yüklenmeden önce uygun boyuta getirilmelidir.
- Sunucu tarafı özellik (form gönderimi, üyelik, API) gerekirse statik dışa
  aktarma yetmez; o noktada `@opennextjs/cloudflare` adaptörüne geçilir.

## Dizin yapısı

```
app/                 sayfalar, sitemap/robots, OG görseli
components/
  layout/            header, footer, logo, sticky CTA
  sections/          sayfa bölümleri (hero, hizmetler, süreç, SSS, randevu…)
  blog/              blog kartı, gövde, filtreli liste
  graphics/          ikon seti ve hero illüstrasyonu
  ui/                Button, Card, Section, Reveal, JsonLd…
content/blog/        markdown yazılar
lib/                 site yapılandırması, içerik katmanı, SEO ve şema yardımcıları
```
