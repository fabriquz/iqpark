# İhracat ve kümelenme: güçlendirme planı (taslak, 24.10.2026)

Amaç: "Ürettiğimiz değerler"in 2. ve 3. başlığını (ihracatı ve kümelenmeyi teşvik eden yapı) demoda gösterilebilir hale getirmek. Bu bir plan; onay gelmeden platformda değişiklik yapılmayacak.

## Bugün demoda ne var (v64–v66, InvestMagnet'ten devralınan "Made in Uzbekistan" sayfası)

- Küme kartları: 6 örnek küme + 9 gerçek, kaynaklı pamuk-tekstil kümesi, harita iğneleri.
- Küme rehberi (10 modül), 5 tedarik zinciri şablonu (tekstil, ilaç, beyaz eşya, otomotiv, gıda).
- Made in Uzbekistan 5 adımı ve ihracat kontrol listesi (menşe kuralları teyit edilmedi).
- Küme bildirimi ve yatırımcıdan gelen küme ilgi talepleri (beyan, statü vermez).

## Zayıf yerler

1. **Firma düzeyinde veri yok.** Hangi firma ne üretiyor, ne ihraç ediyor, kimden alıyor: hiçbiri yok. Zincir şablonlarında her halka "veri yok".
2. **Eşleştirme yok.** "Tedarikçin 12 km ötede" ya da "bölgede iplik var, boyahane yok" önerisi üretilmiyor; devir notundaki `benzer_firma_sayisi`, `yakin_tedarikci_ornekleri`, `yerellestirme_firsati` alanları boş.
3. **Yönetim ekranlarına bağlı değil.** Hokimlik panosu, aylık rapor ve plan-gerçekleşmede ihracat ya da küme satırı yok. Bu sayfa bilgi sayfası olarak kalıyor, "teşvik eden yapı" gibi görünmüyor.
4. **İhracat bir kontrol listesinden ibaret.** Hedef, gerçekleşme, pazar ve ürün takibi yok.
5. **Tanıtım turunda yok.** Satış toplantısında farkın kalbi hiç gösterilmiyor.

## Önerilen işler (öncelik sırasıyla)

### 1. Firma üretim ve ihracat kartı (temel veri)
Her bölge firmasına: ürünler (GTİP/TN VED kodu), kapasite, ihracat pazarları ve yıllık ihracat (USD), "Made in Uzbekistan" durumu, aldığı girdiler. Veri firmanın beyanı ve vergi/gümrük entegrasyonundan (simülasyon) gelir, `veri_durumu` etiketiyle.
**Demo karşılığı:** Demo Viloyat 1'in firmalarına örnek veri; firma kartında yeni "Üretim ve ihracat" sekmesi.

### 2. Bölge ihracat panosu
Bölge müdürü için: bölgenin ihracatı (ay ay, pazar ve ürün kırılımı), ihracat yapan firma oranı, ihracata hazır ama henüz ihraç etmeyen firmalar, ihracat yükümlülüğü olan teşvikli firmaların hedef-gerçekleşme durumu (geride kalanlar kırmızı).
**Neden:** "Teşvik eden yapı" iddiasının ekrandaki karşılığı: kimin desteğe ihtiyacı olduğunu gösterir.

### 3. Zincir haritası ve eşleştirme
Zincir şablonlarının halkaları gerçek firmalarla dolar (örn. tekstil: pamuk → iplik → kumaş → boya → konfeksiyon). Boş halkalar "yerelleştirme fırsatı" olarak işaretlenir ve:
- yatırım vitrinindeki boş parsellere "bu bölgede boyahane eksik" notu düşer,
- firmalara "yakındaki tedarikçi / alıcı" önerisi çıkar (mesafe km ile),
- InvestPark'a devir notundaki özet alanları (`benzer_firma_sayisi`, `yakin_tedarikci_ornekleri`, `yerellestirme_firsati`) akar.

### 4. Hokimlik ve bakanlık görünümü
Hokimlik panosuna ve aylık rapora (A4) iki satır: ilin ihracatı (hedef/gerçekleşme) ve küme durumu (kaç küme, kaç üye, kaç boş halka). Yıllık plan-gerçekleşmeye "ihracat" göstergesi eklenir.
**Neden:** Hokimin karnesinde ihracat var; bunu doğrudan gösteren ekran satışı en çok etkileyecek yer.

### 5. Destek ve teşvik işlemleri (kapalı döngü)
İhracata hazır firmaya hokimlik veya bölge "destek talimatı" verir (fuar, sertifika, ihracat kredisi, EIF/İhracat Destek Ajansı başvurusu); mevcut talimat akışı (v101) kullanılır, sonuç firmanın kartına yazılır.

### 6. Tanıtım turuna adım
Turda hokimlik panosu ve yatırım vitrininden sonra: "İhracat ve kümelenme: ilin üretim zinciri tek ekranda".

## Sürümlere göre
- **Hokimlik sürümü:** 1–6'nın hepsi; vurgu ihracat hedefi ve teşvik takibi.
- **Operatör sürümü:** 1, 3 ve 6; vurgu "bölgeyi doluluk için pazarlamak" (eksik halkaya kiracı bulmak).

## İş büyüklüğü (tahmin)
| İş | Büyüklük |
|---|---|
| 1. Firma üretim ve ihracat kartı + örnek veri | Orta |
| 2. Bölge ihracat panosu | Orta |
| 3. Zincir haritası ve eşleştirme | Büyük |
| 4. Hokimlik panosu ve rapor satırları | Küçük |
| 5. Destek talimatı | Küçük (mevcut akış) |
| 6. Tur adımı | Küçük |

Önerilen sıra: 1 → 2 → 4 → 6 (gösterilebilir ilk paket), sonra 3 ve 5.

## Teyit edilmesi gerekenler
- Özbekistan'da firma ihracat verisinin kaynağı (gümrük komitesi, soliq) ve bölgeye açılıp açılmadığı.
- Menşe ("Made in Uzbekistan") kuralları ve ihracat destek kurumlarının güncel adları.
- 142/134 ulusal küme sayısı çelişkisi (devir notu); "Ürettiğimiz değerler"deki 354 rakamı bölge türleri notundaki klaster sicilinden.
- Tüm firma verileri demoda örnek olacak; ekranda "örnek veri" etiketi korunmalı.
