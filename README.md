<!-- AUTO:START -->
# zekaibayram.com

## Kısa Açıklama

Bu depo, Zekai Bayram'a ait kişisel portföy ve tanıtım web sitesinin kaynak dosyalarını içerir. Ana sayfa, hakkımda, yetenekler ve iletişim sayfalarından oluşan çok sayfalı statik bir web arayüzüdür. Koyu/açık tema geçişi, çoklu dil desteği altyapısı ve arka planda çalışan etkileşimli 3B parçacık animasyonu sunar.

> **Not:** Sağlanan kod örnekleri kısmi olduğu için `script.js` dosyasının devamındaki dil seçenekleri, olay dinleyicileri ve `iletisim.html` içeriğinin tamamı hakkında kesin bilgi bulunmamaktadır.

## Kullanılan Teknolojiler

- **HTML5:** Sayfa yapısı ve anlamsal içerik (`index.html`, `hakkimda.html`, `yetenekler.html`, `iletisim.html`).
- **CSS3:** Özel cam efekti (glassmorphism), tema değişkenleri ve animasyon tanımları (`style.css`).
- **JavaScript & Three.js:** 3B sahne, parçacık/tel kafes animasyonu, fare/kaydırma etkileşimi ve çeviri nesnesi (`script.js`).
- **Tailwind CSS (CDN):** Yardımcı sınıflar ve koyu mod yapılandırması (`tailwind.config`).
- **Font Awesome & Google Fonts (Outfit, CDN):** İkonlar ve tipografi.

*(Three.js kütüphanesinin ve alt bölümlerin tam yüklenme biçimi kısmi HTML örneklerinde görünmemektedir.)*

## Klasör Yapısı

```text
zekaibayram.com/
├── hakkimda.html
├── iletisim.html
├── index.html
├── script.js
├── style.css
└── yetenekler.html
```

## Kurulum ve Çalıştırma

Depoda herhangi bir paket yöneticisi dosyası veya derleme aracı bulunmadığından ek bir bağımlılık kurulumu veya derleme komutu gerekmez:

1. Proje dosyalarını bilgisayarınıza indirin.
2. Tüm dosyaların aynı kök dizinde olduğundan emin olun.
3. `index.html` dosyasını güncel bir web tarayıcısında doğrudan açın veya dizini yerel bir statik HTTP sunucusu üzerinden servis edin.

CDN üzerinden yüklenen Tailwind CSS, Font Awesome ve yazı tipleri için aktif internet bağlantısı gerekir. Özel bir sunucu yapılandırması veya dağıtım betiği projede yer almamaktadır.

## Kullanım Örneği

Site yerel olarak açıldığında `index.html` üzerinden diğer sayfalara geçiş yapılabilir:

- **Sayfa Gezinimi:** Üst menüdeki bağlantılar ile `hakkimda.html`, `yetenekler.html` ve `iletisim.html` sayfaları ziyaret edilir.
- **Tema Değişimi:** `#theme-toggle` (mobilde `#theme-toggle-mobile`) düğmesi ile koyu/açık tema ve `window.updateTheme` aracılığıyla 3B arka plan renkleri güncellenir.
- **Dil Seçimi:** `#lang-toggle` (mobilde `#lang-toggle-mobile`) düğmesi ve `data-i18n` nitelikleri üzerinden çoklu dil desteği hedeflenmiştir; `tr` dışındaki diller kısmi kod nedeniyle doğrulanamamıştır.
- **Mobil Menü:** Küçük ekranlarda `#mobile-menu-btn` düğmesi gezinme menüsünü kontrol eder.

*(İletişim formunun gönderim mekanizması ve `style.css` içindeki sohbet animasyon sınıflarının kullanım yeri kısmi veriden dolayı bilinmemektedir.)*
<!-- AUTO:END -->
