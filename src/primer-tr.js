/*!
 * primer-tr
 * Primer CSS (GitHub) için Türkçe a11y + form yardımcısı
 * (c) 2026 İsmail Hakkı Eren — MIT
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PrimerTR = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var strings = {
    close: 'Kapat',
    expand: 'Genişlet',
    collapse: 'Daralt',
    showMore: 'Daha fazla göster',
    showLess: 'Daha az göster',
    edit: 'Düzenle',
    delete: 'Sil',
    cancel: 'İptal',
    save: 'Kaydet',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    search: 'Ara',
    filter: 'Filtrele',
    sort: 'Sırala',
    requiredField: 'Bu alan zorunludur',
    invalidEmail: 'Geçerli bir e-posta giriniz',
    tooShort: 'Çok kısa',
    tooLong: 'Çok uzun'
  };

  function apply(rootEl) {
    rootEl = rootEl || document;
    var ariaMap = {
      '.close-button, .Button--close, [data-close-dialog]': 'close',
      '[data-clipboard-copy], .js-clipboard-copy': 'copy',
      '.btn-octicon[aria-label=""], .octicon-x[aria-label=""]': 'close'
    };
    Object.keys(ariaMap).forEach(function (sel) {
      var key = ariaMap[sel];
      rootEl.querySelectorAll(sel).forEach(function (el) {
        if (!el.hasAttribute('aria-label') || !el.getAttribute('aria-label').trim()) {
          el.setAttribute('aria-label', strings[key]);
        }
      });
    });

    // Clipboard kopyalama sonrası "Copied" tooltip Türkçeleştir
    rootEl.querySelectorAll('[data-copy-feedback="Copied!"]').forEach(function (el) {
      el.setAttribute('data-copy-feedback', strings.copied + '!');
    });
  }

  function setupValidationMessages(form) {
    if (!form) return;
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('invalid', function () {
        var v = field.validity;
        if (v.valueMissing) field.setCustomValidity(strings.requiredField);
        else if (v.typeMismatch && field.type === 'email') field.setCustomValidity(strings.invalidEmail);
        else if (v.tooShort) field.setCustomValidity(strings.tooShort);
        else if (v.tooLong) field.setCustomValidity(strings.tooLong);
        else field.setCustomValidity('');
      });
      field.addEventListener('input', function () { field.setCustomValidity(''); });
    });
  }

  function autoInit() {
    function run() {
      apply(document);
      document.querySelectorAll('form').forEach(setupValidationMessages);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
    else run();
  }

  return { strings: strings, apply: apply, setupValidationMessages: setupValidationMessages, autoInit: autoInit };
});
