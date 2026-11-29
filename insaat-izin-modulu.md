# IQPark: Firma inşaatları modülü (öneri, 26.10.2026)

Durum: **Öneri, fabriq'in onayını bekliyor.** Platformda hiçbir değişiklik yapılmadı.
**[Doğrulandı]** = kaynakta var. **[Çıkarım]** = benim yorumum, doğrulanmalı.

## Kısa sonuç

- Resmi izni IQPark vermez. İzin, Qurilish va uy-joy kommunal xo'jaligi vazirligi ve ona bağlı Qurilish nazorati inspeksiyasının elektronik sistemlerinde (Yagona portal my.gov.uz, "Shaffof qurilish", "Qurilishda davlat nazorati") verilir **[Doğrulandı]**.
- IQPark'ın işi: firmanın parsel tahsisinden üretime geçişine kadar olan inşaat yolculuğunu **tek kartta izlemek**, bölgenin kendi onaylarını (teknik ön onay, altyapı şartları, kazı ve çalışma izni, şantiye denetimi) **vermek**, gecikmeyi **hokimliğe göstermek**.
- Önerilen yapı: her yatırım için bir **İnşaat projesi kartı**, 8 adımlı bir **yol haritası**, firmaya portalda "İnşaatım" sayfası, bölgeye proje listesi, hokimliğe takılan projeler panosu.
- Çekirdek iki sürümde ortak. Fark yalnız yetkide: Hokimlik sürümünde bölge müdürlüğü kamu adına onay verir; Operatör sürümünde şirket yalnız "işletmeci ön onayı" verir.

## 1. Özbekistan'da bugünkü izin zinciri

| Adım | Ne | Kim verir | Sistem, süre |
|---|---|---|---|
| 1 | **Arxitektura-rejalashtirish topshirig'i (APZ)** | Viloyat/Toshkent qurilish boshqarmasi; başvuruyu proje firması yapar, e-auksion protokolu ya da Bakanlar Kurulu kararı eklenir | my.gov.uz, yeni inşaatta 10 iş günü **[Doğrulandı: Black Swan 2023]** |
| 1' | 2026 reformu: **APZ ve tasarım izni tek belgede birleşiyor**, ShaffofAI otomatik üretecek; başlangıç için 8 belge yerine daha azı | Bakanlık | 06.05.2026'da Cumhurbaşkanı onayladı, uygulama tarihi açıklanmadı **[Doğrulandı: president.uz, podrobno.uz]** |
| 2 | **Proje ve keşif** (loyiha-smeta), yangın, sanitasyon, çevre (ÇED) görüşleri, şehircilik CBS'ine veri girişi | Lisanslı proje firması; Favqulodda vaziyatlar, SES, Ekologiya | 2024'ten beri yangın görüşü ve CBS girişi zorunlu **[Doğrulandı: Rödl 2026]** |
| 3 | **Ekspertiza** (tehlikeli tesiste zorunlu) | Ekspertiza kurumu | Shaffof qurilish'te 178 bin sonuç kaydı **[Doğrulandı: dgov.uz]** |
| 4 | **Inspeksiyaya kayıt = inşaata başlama** | Hududiy inspeksiya; ekler: laboratuvar, texnik nazorat ve mualliflik nazorati sözleşmesi, ichki nazorat, PPR/POS, olumlu ekspertiza | Ücretsiz; e-imzayla 7 iş günü **[Doğrulandı: Black Swan, Rödl]** |
| 4' | 01.07.2026'dan: paralel tasarım-inşaat bitti; özel yatırımlı projede **fazlara bölünmüş inşaat**, her faz ayrı ekspertiza ve kayıt | Bakanlık + Inspeksiya, 104 sayılı karar (04.06.2026), deneme 2027 sonuna kadar | **[Doğrulandı: kun.uz 06.06.2026]** |
| 5 | **İnşaat dönemi denetimi**: malzeme kaydı ve kalite belgesi, 3 milyar so'm üstü büyük sanayi şantiyelerinde kamera, texnik nazorat firmalarının puanlanması | Inspeksiya | nazorat.mc.uz, Shaffof qurilish **[Doğrulandı: president.uz]** |
| 6 | **Foydalanishga ruxsat** (kabul) | I. kategori: tuman qurilish bo'limi; II-IV: inspeksiya. Kabul akti, müteahhit beyanı, SES ve FVV görüşü | Hedef: 2 aydan 15 güne **[Doğrulandı]** |
| 7 | **Kadastr** kaydı, mülkiyet tescili | Kadastr palatasi | Kabul iznine dayanır **[Doğrulandı]** |

Özel ekonomik bölgeye özgü kural kaynaklarda bulunmadı. Bazı EIZ direksiyonlarının "tek pencere" ile APZ ve bağlantı şartlarını kendisinin topladığını düşünüyorum **[Çıkarım, hedef bölgelere sorulmalı]**.

## 2. Modülün kapsamı: 8 adımlı yol haritası

Her adımın sahibi, belgesi, hedef süresi ve durumu (bekliyor / başvuruldu / onaylandı / reddedildi / gecikti) var.

| # | Adım | IQPark'ta kim | IQPark ne yapar |
|---|---|---|---|
| 0 | Parsel tahsisi ve sözleşme | Bölge (var) | Mevcut tahsis kaydı projeyi açar. |
| 1 | **Bölge teknik ön onayı** | Bölge imar ve ruhsat birimi | Bölge planına uygunluk (kullanım, emsal, kat, çekme mesafesi, yangın yolu), vaziyet planı kontrolü. Bölgenin kendi onayı, e-imzalı. |
| 2 | **Altyapı bağlantı şartları** (texnik shartlar) | Bölge mühendisi + entegre kurumlar (elektrik, su, gaz, telekom) | Talep edilen güç ve debi, bölge şebeke kapasitesine karşı kontrol edilir; şartlar belge olarak Evraklara düşer. |
| 3 | APZ / tasarım izni | Firma veya proje firması my.gov.uz'da | IQPark başvuru paketini (tahsis kararı, ön onay, şartlar) hazır verir; firma izin numarasını ve PDF'i girer. |
| 4 | Proje, görüşler, ekspertiza | Proje firması | Belge listesi ve son tarihleri izlenir; ekspertiza sonucu yüklenir. |
| 5 | Inspeksiyaya kayıt (faz faz) | Firma + texnik nazoratchi | Kayıt numarası girilir; fazlar ayrı satır. Kayıt yoksa bölge şantiyeyi açmaz. |
| 6 | **Şantiye** | Müteahhit, bölge saha ekibi | Kazı izni ve çalışma izinleri (v118'de var) projeye bağlanır; malzeme girişi TIR randevusuyla; haftalık ilerleme %'si ve fotoğraf; bölge ve inspeksiya denetim tutanakları. |
| 7 | Kabul ve foydalanishga ruxsat | Firma; resmi izin dışarıda | Bölge kendi kabulünü yapar (yol, çevre düzeni, bağlantılar). Resmi izin no. girilir. |
| 8 | Kadastr, abonelik, üretime geçiş | Firma, bölge abonelik | Sayaçlar açılır, firma "üretimde" olur; yatırım planı ve teşvik yükümlülüğü (var) güncellenir. |

İzinsiz iş: bölge saha ekibi kayıtsız şantiye görürse tutanak açar; Hokimlik sürümünde inspeksiyaya iletilir.

## 3. Roller

| Rol | Hokimlik sürümü | Operatör sürümü |
|---|---|---|
| **Firma** (buyurtmachi) | Projeyi görür, belge yükler, izin numaralarını girer, gecikme nedenini yazar | Aynı |
| **Proje firması** (loyihachi) | Yeni dış rol ya da müteahhit alt türü: yalnız atandığı projenin belgeleri | Aynı |
| **Müteahhit** (pudratchi) | Şantiye günlüğü, çalışma izni talebi, malzeme girişi (rol var) | Aynı |
| **Texnik nazoratchi** | Denetim kaydı, haftalık onay | Aynı |
| **Bölge imar ve ruhsat birimi** | Teknik ön onay, kabul; kamu yetkisiyle | Şirketin teknik ön onayı; resmi değeri yok, kira sözleşmesinin şartı |
| **Bölge mühendisi, saha ekibi** | Altyapı şartları, kazı izni, şantiye denetimi | Aynı |
| **Bölge müdürü** | Takılan projeler, onay | Saha müdürü: aynı, kiracının işe başlama tarihi gelire etkisiyle |
| **Hokimlik** | Viloyattaki tüm projeler, aşamaya göre; 30 günden uzun takılana talimat (v101 döngüsü) | Yok |
| **Bakanlık / inspeksiya** | Entegre kurum hesabı: salt okunur, denetim tutanağı ekleyebilir | Entegre kurum hesabı (isteğe bağlı) |

## 4. Entegrasyon noktaları

| Aşama | Ne | Gerçekçilik |
|---|---|---|
| **A. Elle (ilk sürüm)** | Firma izin no., tarih, PDF girer; bölge doğrular. E-IMZO ile imza, OneID ile giriş. | Hemen yapılabilir |
| **B. Doğrulama bağlantısı** | İzin no. ya da QR ile my.gov.uz / Shaffof qurilish kamu sorgusuna link; bölge tek tıkla kontrol eder | Kamu sorgu sayfası varsa kolay **[Çıkarım]** |
| **C. API** | Shaffof qurilish ve Qurilishda davlat nazorati'ndan durum çekme (APZ, kayıt, kabul); IQPark'tan bölge ön onayının bakanlığa gitmesi | Bakanlık ve Uzinfocom/Raqamli hukumat ile anlaşma ister; API varlığı bilinmiyor **[Çıkarım]** |
| Diğer | Kadastr (parsel kodu var), bölge haritası (parselde şantiye katmanı), nazorat.mc.uz kamera bağlantısı | C ile birlikte |

## 5. Ekranlar

1. **Firma portalı › İnşaatım**: 8 adımlı yol haritası, sıradaki iş, eksik belge, hedef tarih.
2. **Bölge › İnşaat projeleri**: liste ve aşama sütunlu görünüm; gecikenler kırmızı; filtre: aşama, müteahhit, sektör.
3. **İnşaat projesi kartı**: parsel ve harita, katılımcılar, izin numaraları, fazlar, belgeler, şantiye günlüğü, denetimler, foto zaman çizelgesi.
4. **Teknik ön onay formu** (bölge): kontrol listesi, vaziyet planı, e-imza.
5. **Şantiye günlüğü** (müteahhit, telefonda): günlük/haftalık ilerleme, foto, olay.
6. **Hokimlik panosu satırı**: viloyatta inşaattaki proje sayısı, aşamaya göre dağılım, takılanlar, yatırım planına etkisi; aylık rapora bölüm.
7. **Inspeksiya görünümü**: bölgedeki aktif şantiyeler, kayıtsız şantiye uyarıları.

## 6. Paketler (her biri ayrı onay)

| Paket | İçerik | Bağımlılık |
|---|---|---|
| **İ1** | Proje kartı, 8 adımlı yol haritası, firma portalında İnşaatım, bölge proje listesi (elle giriş) | Yok |
| **İ2** | Teknik ön onay ve altyapı şartları; kazı/çalışma izni ve TIR randevusunu projeye bağlama; şantiye günlüğü | İ1 |
| **İ3** | Hokimlik panosu, talimat, aylık rapor bölümü; inspeksiya hesabı | İ1 |
| **İ4** | Doğrulama bağlantısı ve API (Shaffof qurilish) | Bakanlıkla görüşme |

Önerim İ1 → İ2 → İ3 sırası; İ4 için satış tarafında bakanlıkla konuşmak gerekiyor. Üye ve tesis türleri önerisi (P1) onaylanırsa proje kartı "Tesis" kaydını üretir; okul, otel gibi tesislerin inşaatı da aynı akışla izlenir.

## Kaynaklar

- [president.uz, inşaatta bürokrasinin azaltılması (05.2026)](https://president.uz/en/lists/view/9181)
- [podrobno.uz, 06.05.2026](https://podrobno.uz/cat/obchestvo/v-uzbekistane-sokratyat-byurokratiyu-v-stroitelstve-i-perevedut-kontrol-v-tsifru/)
- [kun.uz, paralel inşaatın sona ermesi (06.06.2026)](https://kun.uz/news/2026/06/06/ozbekistonda-loyihalash-va-qurilishni-parallel-olib-borish-amaliyoti-ozgaradi-d0df51)
- [Black Swan, Guide on construction in Uzbekistan 2023](https://blackswan.law/insights/guide-on-construction-in-uzbekistan-2023/)
- [Rödl & Partner, Legal regulation of construction activities (01.2026)](https://www.roedl.com/wp-content/uploads/2026/01/Roedl-Brochuere-legal-construction-activities-Uzbekistan-eng.pdf)
- [dgov.uz, Shaffof qurilish platformu](https://dgov.uz/en/solution/detail/108/)
- [Şehircilik Kanunu (lex.uz)](https://lex.uz/docs/5437769)
