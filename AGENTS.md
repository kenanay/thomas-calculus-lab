# AI Repository Contract — Kenan AY / Thomas’ Calculus Lab

**Geliştirici:** Kenan AY | **Ürün dili:** tr (varsayılan), en (destekli) | **Ana plan:** `docs/MASTER_PLAN.md` v1.2.

## Başlamadan önce (her görevde)
1. `docs/PROJECT_STATUS.md` ve `tasks/<ID>.md` iş kartını oku; gerekiyorsa yalnız `docs/PLAN_INDEX.md` üzerinden ilgili ana plan bölümünü bul. **129 KB+ ana planı varsayılan olarak baştan sona okuma.**
2. Sadece göreve uyan **tek** `.agents/skills/*/SKILL.md` yükle; başka uzmanlık gerçekten gerekiyorsa ekle.
3. Kapsamı, değişecek dosyaları ve kabul testini 3–6 maddede tanımla. Kullanıcı bir görevi açıkça verdiyse gereksiz onay soruları çıkarma.
4. İlgisiz dosyayı değiştirme; mevcut kararları `docs/DECISIONS.md` ile çelişkiye sokma. Eksik bilgi için tahmin yürütme; yerel, geri alınabilir varsayımları açıkça işaretle.

## Değişmez ürün kararları
- Kitap: Thomas’ Calculus 13e, 16 basılı bölüm / 116 alt bölüm. Kaynak dışı Matrix ve AI konuları `EK`/`KÖPRÜ` olarak işaretlenir.
- Türkçe (`tr`) **her zaman ilk açılışın varsayılan dili**; İngilizce (`en`) tam içerik eşdeğerliği. UI, öğretici metin, matematik, hata mesajları ve erişilebilirlik Türkçede doğru çalışır.
- İngilizce matematik/AI terimlerini koru; Türkçeyi ayrıca açıkla. Sembolleri ve LaTeX'i dil değişiminde değiştirme.
- **Hesap, profil, izleme, puan, analitik, ilerleme kaydı, tarayıcı depolamasıyla öğrenme geçmişi, zorunlu backend ve kullanıcı veritabanı YOK.** Etkileşim durumu sayfa belleğinde kalır.
- Next.js static export + TypeScript; React; next-intl statik yollar; KaTeX/MathLive; math.js + saf TS; SVG/Canvas; Three.js/R3F; Blender→GLB; seçmeli Pyodide/Worker.
- Matematik motoru görselleştirmeden ayrı; aynı hesaplanmış durum formül, tablo, simülasyon ve kod örneklerine kaynak olur.
- Matematiksel ispat: varsayımlar, doğru kapsam, kaynak etiketi, sayısal/grafik sınama; simülasyon tek başına ispat DEĞİLDİR.
- **Geliştirici atfı:** `Kenan AY`; uygulama Hakkında/altbilgi ve ilgili proje üstverisinde. Kitap yazarlığını değiştirme.

## Kod disiplini
- TypeScript strict; `any`/`@ts-ignore`/`eslint-disable` yalnız gerekçeli istisnalarla. Küçük, test edilebilir, saf matematik fonksiyonları tercih et.
- UI için `tr-TR` karakterler (`İ ı Ş ş Ğ ğ Ç ç Ö ö Ü ü`), `1,5` ondalık girdisi, Türkçe arama/sıralama ve klavye kullanımı test edilir.
- Kullanıcıdan gelen matematiksel ifadeleri `eval`/`Function` ile çalıştırma; doğrulanmış AST/parser ve kontrollü hesap motoru kullan.
- Önce en küçük çalışan değişiklik → test → kısa rapor. Bağımlılıkları ve mimariyi gereksiz yere genişletme.
- Kod örnekleri Python, C, C++, Rust arasında aynı örneği hesaplar; derlenebilirlik/çıktı kanıtını belirt.
- **Yalnızca gerçekten çalıştırılan testlere 'geçti' de.** Test edilemeyenleri açıkça yaz.

## Değişiklik sınırı ve bitiş
- `docs/CHANGE_CONTROL.md` gereği scope/teknoloji/müfredat değişikliği değişiklik kaydı olmadan yapılmaz.
- `docs/NEGATIVE_RULES.md` ve `docs/QUALITY_GATES.md` geçerlidir; kritik denetimleri atlama.
- Bitişte `docs/PROJECT_STATUS.md` içinde görev kimliği, değişen dosyalar, doğrulama ve sıradaki küçük görevi güncelle.
- Yanıt: **Ne değişti | Test sonucu | Varsa kalan risk | Sonraki iş**; uzun sohbet özetleri üretme.
