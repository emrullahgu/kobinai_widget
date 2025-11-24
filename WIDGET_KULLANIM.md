# 🔌 KobinAI Widget - Herhangi Bir Siteye Ekleyin

## 📋 Kullanım

### 1. Widget URL'si
```
https://your-domain.com/widget
```

### 2. Herhangi Bir Siteye Ekleme (iframe)

Sitenizin HTML koduna bu iframe'i ekleyin:

```html
<iframe 
  src="https://your-domain.com/widget" 
  style="position: fixed; bottom: 20px; right: 20px; width: 400px; height: 650px; border: none; border-radius: 20px; box-shadow: 0 10px 40px rgba(0,0,0,0.3); z-index: 9999;"
  title="KobinAI Chatbot"
></iframe>
```

### 3. WordPress'e Ekleme

**Tema düzenleyiciye ekleyin:**

1. WordPress Admin → Görünüm → Tema Dosyası Düzenleyicisi
2. `footer.php` dosyasını açın
3. `</body>` etiketinden önce yukarıdaki iframe kodunu ekleyin
4. Kaydet

**VEYA Özel HTML Widget:**

1. WordPress Admin → Görünüm → Widget'lar
2. "Özel HTML" widget'ı ekleyin
3. iframe kodunu yapıştırın
4. Kaydet

### 4. Wix'e Ekleme

1. Wix Editor'ü açın
2. Sol menüden **"Ekle" (+)** tıklayın
3. **"Yerleştir"** → **"Özel Yerleştirmeler"** → **"iframe"** seçin
4. Widget URL'sini yapıştırın: `https://your-domain.com/widget`
5. Boyut ayarlayın: **400px genişlik x 650px yükseklik**
6. **Sağ alt köşeye** sürükleyin
7. Yayınla

### 5. Shopify'a Ekleme

1. Shopify Admin → Online Store → Themes
2. **"Actions"** → **"Edit code"**
3. `theme.liquid` dosyasını açın
4. `</body>` etiketinden önce iframe kodunu ekleyin
5. Save

### 6. HTML Sitelerine Ekleme

Tüm sayfalarınızın `</body>` etiketinden önce:

```html
<script>
  // KobinAI Widget Loader
  (function() {
    const iframe = document.createElement('iframe');
    iframe.src = 'https://your-domain.com/widget';
    iframe.style.cssText = 'position:fixed;bottom:20px;right:20px;width:400px;height:650px;border:none;border-radius:20px;box-shadow:0 10px 40px rgba(0,0,0,0.3);z-index:9999;';
    iframe.title = 'KobinAI Chatbot';
    document.body.appendChild(iframe);
  })();
</script>
```

## 🎨 Özelleştirme

### Widget Pozisyonu Değiştirme

**Sol alt köşe:**
```css
position: fixed;
bottom: 20px;
left: 20px;  /* right yerine left */
```

**Üst sağ köşe:**
```css
position: fixed;
top: 20px;
right: 20px;  /* bottom yerine top */
```

### Boyut Değiştirme

```css
width: 350px;   /* Varsayılan: 400px */
height: 500px;  /* Varsayılan: 650px */
```

### Mobil Responsive

```html
<style>
  @media (max-width: 768px) {
    #kobinai-widget {
      width: 100vw !important;
      height: 100vh !important;
      bottom: 0 !important;
      right: 0 !important;
      border-radius: 0 !important;
    }
  }
</style>

<iframe 
  id="kobinai-widget"
  src="https://your-domain.com/widget" 
  style="..."
></iframe>
```

## 🚀 Demo

Widget'ı test etmek için:
```
http://localhost:3000/widget
```

## 📞 Destek

Widget ile ilgili sorularınız için:
- 📧 info@kobinerji.com
- 📞 +90 535 714 52 88
- 🌐 www.kobinerji.com

## 📝 Notlar

- Widget CORS izinleri yapılandırılmıştır
- SSL/HTTPS gerektirir (production)
- Otomatik minimize/maximize özelliği
- Mobil uyumlu
- Fallback AI sistemi (her zaman çalışır)

---

**Geliştirici:** Emrullah Günay
**Şirket:** Kobinerji
