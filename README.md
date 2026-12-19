# Kişisel Portföy

Bu site GitHub Pages üzerinde saf HTML, CSS ve JavaScript ile çalışır.

## Yeni proje eklemek

`projects.json` dosyasında yeni bir nesne ekleyin:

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
  "github": "https://github.com/kullanici/proje"
}
```

Geçerli kategori değerleri: `web`, `ai`, `tool`.

Boş demo veya GitHub bağlantıları modalda gizlenir. Yeni proje ekledikten sonra dosyayı commit/push etmek yeterlidir.

## Profil ve CV

- Profil bilgileri: `site-config.json`
- CV dosyası: `cv.pdf`
- Sosyal medya bağlantıları yoksa `github` ve `linkedin` alanlarını boş bırakın.
- İletişim bilgileri CV'deki gerçek adres üzerinden güncellenmiştir.
