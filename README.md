# primer-tr

GitHub'ın **Primer CSS** framework'ü için Türkçe a11y yardımcısı ve hazır Türkçe arayüz örnekleri.

> Primer GitHub'ın resmi design system'idir. Sadece İngilizce default'larla gelir. Bu paket eksik `aria-label`'ları Türkçeleştirir + clipboard kopyalama tooltip'ini "Kopyalandı!" yapar.

## Kurulum

```bash
npm install primer-tr
```

```html
<link rel="stylesheet" href="https://unpkg.com/@primer/css@21.5.4/dist/primer.css">
<script src="primer-tr.js"></script>
<script>PrimerTR.autoInit();</script>
```

## Ne yapar?

| Hedef | Yaptığı |
|---|---|
| `.close-button`, `.Button--close`, `[data-close-dialog]` | `aria-label="Kapat"` |
| `[data-clipboard-copy]` | `aria-label="Kopyala"` |
| `[data-copy-feedback="Copied!"]` | `Kopyalandı!` |
| Form HTML5 validation | Türkçe mesajlar |

## Hazır Türkçe Şablonlar

`examples/index.html`:
- Proje ayarları kartı (Box)
- Depo oluşturma formu
- Flash mesajları (başarılı/uyarı/hata)

## Lisans

MIT © İsmail Hakkı Eren

---

# primer-tr (English)

Turkish helper for GitHub's Primer CSS — patches empty `aria-label`s with Turkish text and translates clipboard copy tooltips.
