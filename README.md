# Galip Abay — Kişisel Portföy

Bilgisayar Mühendisi & .NET Geliştirici olarak projelerimi, teknik yaklaşımımı ve iletişim bilgilerimi sergilediğim kişisel web sitem.

🔗 **Canlı Site:** [galipabay.github.io/Galip_Abay](https://galipabay.github.io/Galip_Abay/)

## Öne Çıkan Özellikler
- Modern, karanlık temalı ve mobil uyumlu (responsive) arayüz
- Kategori filtrelemeli (`Tümü`, `Web`, `Yapay Zekâ`, `Araçlar`) ve detay pencereli (modal) proje vitrini
- Etkileşimli **Karar Anları** modülü
- `projects.json` ve `site-config.json` ile kolay içerik yönetimi
- Tek tıkla e-posta kopyalama ve doğrudan `cv.pdf` indirme

## Kullanılan Teknolojiler
- **HTML5 / CSS3 / Vanilla JavaScript**
- **GitHub Pages** (Barındırma)

## İçerik Yönetimi (Geliştirici Notları)

### Yeni Proje Eklemek
`projects.json` dosyasına aşağıdaki formatta yeni bir nesne eklemen yeterlidir:

```json
{
  "id": "proje-adi",
  "number": "06",
  "category": "web",
  "categoryLabel": "Web / Ürün",
  "title": "Proje Adı",
  "description": "Kartta görünen kısa açıklama.",
  "detail": "Detay penceresinde görünen açıklama.",
  "tags": ["C#", ".NET", "PostgreSQL"],
  "live": "https://...",
  "github": "[https://github.com/kullanici/proje](https://github.com/kullanici/proje)"
}
