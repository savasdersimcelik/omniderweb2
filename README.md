# Omnider — Web (Pazarlama Sitesi)

Omnider, işletmelerin müşteri iletişimini tek panelden yönetmesini sağlayan çok kanallı bir müşteri deneyimi platformudur. Bu depo, Omnider’ın genel web sitesi / pazarlama arayüzüdür: ürün tanıtımı, çok dilli içerik ve kayıt / iletişim yüzeyleri.

## Omnider nedir?

Omnider; mesajlaşma, e-posta, sosyal yorumlar, içerik yayını, AI destekli yanıtlar, kampanyalar, abonelik/ödeme ve pazaryeri siparişlerini tek tenant altında birleştirir. Potansiyel müşteriler önce bu site üzerinden ürüne ulaşır; mevcut müşteriler tenant paneline yönlendirilir.

## Bu uygulamanın rolü

omniderweb2; Omnider markasının kamuya açık vitrinidir. Landing ve pazarlama sayfaları, çok dilli (`next-intl`) içerik, tema desteği ve iletişim formları sunar. Tenant uygulama paneli burada değil `tenantfront` içindedir; bu repo ürünü anlatır ve dönüşüm sağlar.

### Öne çıkanlar

- Pazarlama / landing sayfaları
- Çok dil desteği
- Açık / koyu tema
- İletişim / kayıt yüzeyleri
- Marka odaklı animasyon ve görsel bileşenler

## Teknolojiler

| Alan | Teknoloji |
|------|-----------|
| Framework | Next.js |
| UI | React, Radix UI, Tailwind |
| Animasyon | Framer Motion / Motion, Lottie |
| i18n | next-intl |
| Tema | next-themes |
| Veri / form | MongoDB, Nodemailer (iletişim vb.) |
| Dağıtım | Node / Coolify |

Ürün paneli: `tenantfront`. API: `tenantback`. Mobil: `omnidermobil`.
