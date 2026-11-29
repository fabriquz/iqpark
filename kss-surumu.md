# IQPark: Küçük sanayi siteleri için hafif kip (kurgu, 28.10.2026)

Durum: **Kurgu, fabriq'in onayını bekliyor.** Platformda hiçbir değişiklik yapılmadı.
**[Doğrulandı]** = kaynakta, platformda ya da proje dosyalarında var. **[Çıkarım]** = benim yorumum ya da hesabım.

## 0. fabriq'in kararları

| Tarih | Karar |
|---|---|
| 26.10.2026 | Ayrı üçüncü sürüm yok. Küçük sanayi sitesi mevcut sürümün **hafif kipi** (basit hâli). |
| 28.10.2026 | Site toplamı **3, 5 ya da 7 hektar**; esnaf birimleri **100 m²'den başlıyor**. |
| 28.10.2026 | Siteyi her zaman bir **işletmeci şirket** işletir. Şirket **hokimliğe** ya da **özel bir şirkete** bağlı olabilir. |
| 28.10.2026 | **Dükkan sahibi yok.** Siteler özel mülk değil: **hokimlik açar, işletmeci şirket yönetir**, esnafın hepsi kiracı. |

## 1. Kısa sonuç

- Hafif kip, **Operatör sürümünde bölge kartındaki bir ayar**. Açılınca menü 10 bölüme iner, ağır modüller kapanır.
- Sitenin özü **kiralık dükkan işletmek**: boş dükkanı kiraya vermek, kirayı ve ortak gideri toplamak, arızayı gidermek, siteyi güvenli ve temiz tutmak, hokimliğe rapor vermek.
- Platformda bunun büyük kısmı **zaten var**: v123 Ticari alanlar (ilan, başvuru, puanlama, sözleşme, kira tahakkuku, denetim, yenileme, hizmet rehberi), hizmet talepleri, sayaçlar, Telegram bildirimleri, sıfır atık, giriş ve ziyaretçi. Hafif kip bunları **dükkan ölçeğine indirip tek menüde topluyor**; yeni yazılacak iş az.
- Yeni olanlar: blok ve dükkan planı, toplu kira tahakkuku (yüzlerce dükkan), ortak gider dağıtımı, gece turu, esnafın Telegram ekranı ve hokimliğe giden site raporu.

## 2. Ölçek: bir sitede ne var

Varsayım: alanın ~%55'i dükkanlara gider; kalanı yol, otopark, yeşil alan, ortak bina ve trafo **[Çıkarım]**. Dükkan 100–200 m².

| Site | Dükkanlara kalan alan | Dükkan sayısı (200 m² / 100 m²) | Çalışan (dükkan başı 3–4) | Yönetim ekibi |
|---|---|---|---|---|
| 3 ha | ~16.500 m² | ~80 – 165 | ~250 – 650 | 3–4 kişi |
| 5 ha | ~27.500 m² | ~140 – 275 | ~420 – 1.100 | 4–6 kişi |
| 7 ha | ~38.500 m² | ~190 – 385 | ~570 – 1.500 | 5–8 kişi |

Tipik esnaf **[Çıkarım]**: oto tamir (mekanik, kaporta, boya, oto elektrik, lastik), yedek parça, demir doğrama ve kaynak, torna, marangoz ve mobilya, cam ve alüminyum, matbaa, küçük gıda imalatı.

Üç sonuç:
1. **Bütün dükkanlar kiralık**, tek muhatap kiracı esnaf.
2. **Her gün dışarıdan müşteri geliyor** (araç sahibi, usta arayan). Site rehberi esnafın platformu sahiplenme sebebi.
3. **Yangın ve atık riski yüksek** (boya, kaynak, yağ, akü, talaş). Güvenlik ana bölüm.

## 3. Bir sitenin hayatı

| Aşama | Ne olur | Platformda |
|---|---|---|
| 1. Açılış | Hokimlik siteyi açar, işletmeyi bir şirkete verir | Platform ekibi bölge kartını açar: tür "Küçük sanayi sitesi", **hafif kip açık**, işletmeci şirket ve "bağlı olduğu taraf" |
| 2. Kurulum | Plan, bloklar ve dükkanlar girilir | Site planı: blok, dükkan no, m², liste kirası, sayaç no; ortak alanlar |
| 3. Doldurma | Boş dükkanlar ilana çıkar, esnaf başvurur, seçilir, sözleşme yapılır | Dükkanlar ve kiracılar › İlan ve başvurular (v123 akışı) |
| 4. İşletme | Her ay kira ve ortak gider, sayaç, arıza, gece turu, temizlik, atık | Kira ve tahsilat, Sayaçlar, Arıza, Güvenlik, Ortak alan ve atık |
| 5. Yenileme ve çıkış | Süresi biten sözleşme yenilenir ya da dükkan boşalır | Sözleşme yenileme (v123), çıkış akışı (aşağıda) |
| 6. Rapor | Her ay hokimliğe site raporu | Raporlar › Hokimliğe aylık rapor |

## 4. Kim kullanır

| Rol | Kaç kişi (5 ha) | Ne yapar | Nasıl girer |
|---|---|---|---|
| **Site müdürü** | 1 | Her şeyi görür ve onaylar: sözleşme, kira artışı, ortak gider bütçesi, rapor | Bilgisayar ve telefon |
| **Kira ve tahsilat sorumlusu** | 1 | Tahakkuk, tahsilat, borç takibi, makbuz, ilan ve başvurular | Bilgisayar |
| **Teknik görevli** | 1–2 | Arıza, sayaç okuma, bakım takvimi, yangın tüpü | Telefon |
| **Güvenlik** | 2–4 | Kapı, gece turu, olay kaydı | Telefon (QR noktaları) |
| **Kiracı esnaf** | 140–275 | Borcunu görür ve öder, arıza bildirir, duyuru alır, belge ister, rehber bilgisini günceller | Telegram botu, telefon numarasıyla; isterse web portalı |
| **Başvuran esnaf** | – | Boş dükkana başvurur, sonucu öğrenir | Site sayfası, Telegram |
| **Müşteri** | girişsiz | Rehberde usta ya da dükkan arar | Herkese açık site sayfası, kapıdaki QR |
| **İşletmeci şirketin yönetimi** | 1–3 | Birden çok site işletiyorsa hepsini tek ekranda görür | Operatör sürümündeki şirket ekranı |
| **Hokimlik** | – | Aylık site raporunu alır; Hokimlik sürümü kullanıyorsa panosunda siteyi görür | Rapor (PDF + Telegram), Hokimlik panosu |

Küçük sitede bir kişi birden çok rolü taşıyabilir (müdür aynı zamanda tahsilatçı). Rol ataması kişiye birden çok rol verir.

## 5. Hafif kip menüsü (yönetim)

| # | Menü | İçerik | Platformda bugün |
|---|---|---|---|
| 1 | **Bugün** | Bugünün işleri: geciken kira, açık arıza, biten sözleşme, gece turu sonucu, onay bekleyen | Masam (sade) |
| 2 | **Site planı** | Blok ve dükkan planı; renkler: kirada, boş, ilanda, borçlu, kapalı; ortak alanlar (yol, otopark, mescit, WC, çay ocağı, trafo, çöp alanı) | Harita ve parseller; **dükkan ve blok yeni** |
| 3 | **Dükkanlar ve kiracılar** | Dükkan kartı ve kiracı sicili; ilan ve başvurular; sözleşmeler; yenileme; denetim | **v123 Ticari alanlar** yeni tür "Esnaf dükkanı" ile |
| 4 | **Kira ve tahsilat** | Aylık toplu tahakkuk, ortak gider dağıtımı, tahsilat, borç listesi, ihtar | v123 kira tahakkuku; **toplu tahakkuk ve ortak gider yeni** |
| 5 | **Sayaçlar** | Dükkan alt sayaçları, aylık okuma (fotoğraflı), ana sayaç ve kayıp payı, kesinti duyurusu | Sayaçlar, Enerji müdürlüğü kesintileri (sade) |
| 6 | **Arıza ve bakım** | Esnaftan gelen arıza, teknik görevliye atama, kapatma; yıllık bakım takvimi | Hizmet talepleri, bakım takvimi (sade, iş emri modülü yok) |
| 7 | **Güvenlik** | Gece turu (QR), olay defteri, yangın tüpü ve hidrant takvimi, riskli dükkan işareti, acil durum mesajı | Giriş ve ziyaretçi, İSG (sade); **gece turu yeni** |
| 8 | **Ortak alan ve atık** | Temizlik ve çöp takvimi, ortak alan ihlali (yola taşan malzeme, yanlış park), atık teslimleri | Sıfır atık (sade) |
| 9 | **Duyurular** | Telegram ve SMS: hepsine, bloğa, iş koluna göre | Telegram bildirimleri (v104) |
| 10 | **Raporlar** | Hokimliğe aylık rapor, doluluk, tahsilat, arıza süreleri, olaylar | Aylık rapor (v102) sade hâli |
| – | **Ayarlar** | Kullanıcılar ve roller, kira ve ortak gider kuralları, vade günü, QR noktaları | Ayarlar |

## 6. Bölüm bölüm

### 6.1 Site planı
- Blok (A, B, C…), sıra, dükkan no, m², kat (zemin / asma kat), cephe (yol / iç), liste kirası, elektrik ve su sayaç no.
- Dükkan durumu: **kirada, boş, ilanda, onayda, kapalı (tadilat ya da mühürlü)**. Plan üzerinde renkle; tıklayınca dükkan kartı.
- Ortak alanlar ayrı kayıt: otopark, mescit, WC, çay ocağı, trafo, su deposu, çöp ve atık alanı, kapı.

### 6.2 Dükkanlar ve kiracılar
v123 Ticari alanlar akışı, "Esnaf dükkanı" türüyle:
- **Dükkan kartı:** bilgiler, kiracı, sözleşme, tahakkuklar, arızalar, denetimler, olaylar, geçmiş.
- **Kiracı esnaf sicili:** işletme adı, sorumlu kişi, telefon (Telegram), vergi no (STIR), iş kolu, çalışan sayısı, çalışma saati, riskli faaliyet (boya, kaynak, LPG, yağ).
- **İlan ve başvuru:** boş dükkan ilana çıkar (aranan iş kolu, en az kira, son tarih); site sayfasında "Başvur". Puanlama v123'teki gibi (kira teklifi, deneyim, sitede eksik iş kolu).
- **Sözleşme:** başlangıç, süre, aylık kira, depozito, ortak gider payı, elektrik alt sayaçtan, çalışma saati, faaliyet. Müdür onayı. Onayda kiracıya Telegram, diğer başvuranlara SMS.
- **Denetim:** v123 K2 (yangın ve elektrik güvenliği, faaliyet uyumu, ortak alan); eksikte süre ve Telegram, "Giderildi". Anket yok.
- **Yenileme:** 90 günde biten sözleşmeler, kiracının ödeme ve denetim geçmişiyle; "Yenile" ya da "İlana çıkar".

### 6.3 Kira ve tahsilat
- **Toplu tahakkuk:** her ayın 1'inde bütün kirada dükkanlar için tek tuşla: kira + ortak gider payı + elektrik + su.
- **Ortak gider dağıtımı:** aylık ortak gider (güvenlik, temizlik, aydınlatma, çöp, ortak alan bakımı) m²'ye göre dükkanlara bölünür. Yıllık ortak gider bütçesi ve gerçekleşen.
- **Tahsilat:** Click, Payme, banka, kasa; makbuz Telegram'dan.
- **Gecikme:** vade ayın 10'u; 11'inde Telegram hatırlatma, 30 günde ikinci hatırlatma ve müdüre liste, 60 günde ihtar yazısı. Gün sayıları ayardan değişir.
- **Muhasebe:** tahakkuk ve tahsilat Şirket › Muhasebe'ye 9010 Kira gelirleri olarak kendiliğinden düşer (v123'teki gibi); ayrıca 1C'ye dışa aktarma.

### 6.4 Sayaçlar
- Teknik görevli ayda bir dükkan sayaçlarını telefonla okur (fotoğraf + değer); okunmayan dükkan listesi.
- Ana sayaç ile dükkanların toplamı arasındaki fark **kayıp payı** olarak gösterilir; ayara göre ortak gidere eklenir ya da m²'ye bölünür.
- Planlı kesinti duyurusu (blok ya da bütün site).

### 6.5 Arıza ve bakım
- Esnaf Telegram'dan fotoğraflı açar (elektrik, su, kanalizasyon, yol, aydınlatma, kapı, diğer). Teknik görevli alır, kapatır, fotoğraf ekler. Hedef süre ve gecikme.
- Kiracının kendi dükkanının içi mi, sitenin ortak tesisatı mı: kartta seçilir; dükkan içi iş ücretliyse tutar kiracının sonraki tahakkukuna eklenir.
- Bakım takvimi: trafo, su deposu, yangın tüpleri, çatı ve oluklar, yol çizgileri.

### 6.6 Güvenlik
- **Gece turu:** blok başlarında ve kapılarda QR noktaları; bekçi okutur; atlanan nokta sabah müdürün Bugün ekranında.
- **Olay defteri:** hırsızlık, yangın başlangıcı, kaza, kavga, izinsiz giriş; fotoğraf, ilgili dükkan.
- **Yangın:** tüp ve hidrant takvimi; riskli dükkanlar planda işaretli; denetimde yangın maddesi.
- **Acil durum:** tek tuşla bütün esnafa ya da bir bloğa Telegram ve SMS.
- Kapıda araç ve misafir kaydı **kapalı** (küçük sitede gereksiz) **[Çıkarım]**; istenirse açılır.

### 6.7 Ortak alan ve atık
- Temizlik ve çöp toplama takvimi, yapıldı işareti.
- Ortak alan ihlali: yola taşan malzeme, yanlış park, ortak alana çıkan iş; fotoğraf, kiracıya Telegram, tekrarında denetime düşer.
- Atık: atık yağ, akü, lastik, hurda, talaş; toplama günü, dükkan bazında teslim (kg/litre), lisanslı alıcı. Sıfır atık karnesi ve borsa **kapalı**.

### 6.8 Duyurular
- Hepsine, bloğa ya da iş koluna; Telegram, gerekirse SMS. Okundu bilgisi.
- Esnaf toplantısı: tarih, gündem, katılım, alınan kararlar (oylama yok).

### 6.9 Raporlar
- **Hokimliğe aylık rapor** (PDF, Telegram'dan da gider): dükkan sayısı, dolu/boş, açılan ve kapanan işletme, çalışan sayısı, kira tahakkuku ve tahsilat oranı, ortak gider, arıza sayısı ve ortalama süre, olaylar, yangın denetimi sonucu.
- Şirket için: site site doluluk, gelir, borç, gider.

## 7. Esnafın ekranı (Telegram botu)

Esnaf uygulama kurmaz; Telegram botuna telefon numarasıyla girer. Menü:

| Düğme | Ne olur |
|---|---|
| **Borcum** | Bu ayın tahakkuku ve geçmiş borç; "Öde" (Click/Payme); makbuz |
| **Arıza bildir** | Tür seç, fotoğraf at, gönder; durum değişince bildirim |
| **Duyurular** | Son duyurular; acil durum mesajları |
| **Sayacım** | Son okumalar ve tutarlar |
| **Belge iste** | Kira sözleşmesi örneği, borcu yoktur yazısı, faaliyet yazısı; müdür onayıyla PDF |
| **Rehberdeki bilgim** | Çalışma saati, telefon, iş kolu, kısa tanıtım; yönetim onaylar |
| **Sözleşmem** | Bitiş tarihi, yenileme talebi, çıkış bildirimi |

Aynı menü web portalında da var (bugünkü firma portalının sade hâli).

## 8. Herkese açık site sayfası

- Site adı, adres ve harita, çalışma saatleri, iletişim.
- **Usta ve dükkan rehberi:** iş koluna göre arama ("oto elektrik", "torna"), dükkan kartı (blok, dükkan no, telefon, saat), plan üzerinde yer.
- Kapıda ve her blok başında QR: rehbere açılır.
- **Kiralık dükkanlar:** ilandaki dükkanlar ve "Başvur".
- Bugünkü bölge sitesinin sade hâli (v123 "Bölgedeki hizmetler" bölümü). Puan ve yorum yok.

## 9. Ana iş akışları

**A. Boş dükkanın kiralanması**
Dükkan boşalır → "İlana çıkar" → site sayfasında ilan → başvurular (site, Telegram, telefonla gelen) → puanlama → "Seç, sözleşme hazırla" → müdür onayı → kiracıya Telegram, diğerlerine SMS → teslim tutanağı (sayaç ilk okuma, dükkan durumu, fotoğraf) → dükkan "kirada", ilk tahakkuk.

**B. Aylık döngü**
25–30: sayaç okuma → 1: toplu tahakkuk ve Telegram'dan borç bildirimi → 10: vade → 11: hatırlatma → 30 gün: ikinci hatırlatma, müdüre liste → 60 gün: ihtar → ay sonu: hokimliğe aylık rapor.

**C. Arıza**
Esnaf Telegram'dan açar → teknik görevliye düşer → "Aldım" → "Kapattım" + fotoğraf → esnafa bildirim. Hedef süre aşılırsa müdürün Bugün ekranına düşer.

**D. Gece turu ve olay**
Bekçi QR noktalarını okutur → atlanan nokta ya da olay sabah müdürde → olay dükkana bağlanır, gerekirse denetim açılır.

**E. Çıkış**
Kiracı "Çıkış bildirimi" verir (ya da sözleşme yenilenmez) → son sayaç okuma → son tahakkuk → borç kapanmadan çıkış tamamlanmaz → dükkan kontrolü ve fotoğraf → depozito iadesi ya da mahsup → dükkan "boş", istenirse hemen ilana çıkar.

## 10. Veri yapısı

| Kayıt | Ana alanlar | Not |
|---|---|---|
| Site | Ad, il, ilçe, hektar, hafif kip açık, işletmeci şirket | Bugünkü bölge kartı |
| İşletmeci şirket | Ad, STIR, bağlı olduğu taraf (Hokimlik / Özel şirket), rapor gidecek hokimlik | Bir şirketin birden çok sitesi olabilir |
| Blok | Site, ad, dükkan sayısı | Yeni |
| Dükkan | Blok, no, m², kat, cephe, liste kirası, sayaç no'ları, durum | v123 hizmet noktası, tür "Esnaf dükkanı" |
| Kiracı esnaf | İşletme adı, kişi, telefon, STIR, iş kolu, çalışan, saat, riskli faaliyet | Bugünkü firma kaydının sade hâli |
| Sözleşme | Dükkan, kiracı, başlangıç, süre, kira, depozito, ortak gider payı, durum | v123 |
| Tahakkuk ve tahsilat | Dönem, kira, ortak gider, elektrik, su, ek iş, ödenen, kanal | v123 + toplu tahakkuk |
| Ortak gider | Ay, kalem, tutar, dağıtım kuralı | Yeni |
| Sayaç okuma | Sayaç, tarih, değer, fotoğraf, okuyan | Bugünkü sayaçlar |
| Arıza | Dükkan ya da ortak alan, tür, fotoğraf, atanan, süre, ücret | Hizmet talepleri |
| Tur ve olay | QR noktası, bekçi, saat; olay türü, dükkan, fotoğraf | Tur yeni |
| Atık teslimi | Dükkan, tür, miktar, tarih, alıcı | Sıfır atığın sade hâli |
| Duyuru | Hedef (hepsi / blok / iş kolu), kanal, okundu | Telegram bildirimleri |

## 11. Hafif kipte açık ve kapalı olanlar

**Açık (sade):** Masam, harita ve parseller, Ticari alanlar ("Esnaf dükkanı" türü), hizmet talepleri, sayaçlar, bakım takvimi, Telegram bildirimleri, giriş ve ziyaretçi (yalnız gece turu ve olay), İSG (yalnız olay ve yangın), sıfır atık (yalnız atık teslimi), aylık rapor, bölge sitesi, Şirket › Muhasebe.

**Kapalı:** teşvik ve yükümlülük, ihracat ve kümelenme, yatırımcı adayları, inşaat projeleri, satınalma ve tedarik merkezi, tır randevuları, çalışma izinleri, işyeri ruhsatı, enerji kıyası ve yeşil dönüşüm, dijital dönüşüm, basın, istihdam ve aday havuzu, bankamatik ve şarj, gelir noktaları, operasyon merkezi ve IoT, dron, hava kalitesi, şirket İK ve özlük, bütçe ve nakit akışı, hukuk, yapay zekâ kestirimci bakım, saha iş emri modülü, hizmet karnesi ve anket.

Bir site kapalı bir modüle ihtiyaç duyarsa tek tek açılabilir ya da kip kapatılır; veri aynı kalır.

## 12. Sürümlerle ilişkisi ve hokimlik

- Hafif kip **Operatör sürümünün içinde**: kira ve ortak gider işletmeci şirketin defteri.
- Site hokimliğin olduğu için rapor her durumda hokimliğe gider:
  - **Şirket hokimliğe bağlıysa:** hokimlik Hokimlik sürümünü de kullanıyorsa site, panosundaki "Küçük sanayi siteleri" tablosunda görünür (site, işletmeci, dolu/boş, çalışan, tahsilat oranı, olay).
  - **Şirket özel şirkete bağlıysa:** ana şirket bütün sitelerini tek ekranda görür; hokimliğe yine aylık rapor gider.
- Operatör sürümünde hokimlik adı yalnız iki yerde geçer: şirket kartındaki "bağlı olduğu taraf" ve "rapor gidecek hokimlik". İkisi de gerçek dünyaya ait (v125 tutarlılık kuralıyla uyumlu).

## 13. Doğrulanacaklar (sahada sorulacak, acil değil)

- Dükkan kirası nasıl belirleniyor: işletmeci mi, hokimlik onayıyla mı, e-auksionla mı?
- Kira hangi hesaba ödeniyor: işletmeci şirkete mi, hokimliğe mi (gelir paylaşımı var mı)?
- Ortak giderler kiraya dahil mi, ayrı mı?
- Elektrik dükkan dükkan mı faturalanıyor, yoksa ana sayaçtan şirket mi dağıtıyor?

## 14. Fiyat (taslak, sonra konuşulacak)

Hektara göre yıllık: 3 ha $1.800, 5 ha $3.000, 7 ha $4.200; kurulum $500–1.000. Gelir modelindeki eski $600/site (8 firmalı KSZ için) bu ölçekte düşük kalır **[Çıkarım]**.

## 15. Kurulursa sıra (her adım ayrı onay ister)

1. Bölge kartına hafif kip ayarı ve sade menü; örnek site: 5 ha, 6 blok, 180 dükkan (demo verisi).
2. Site planı (blok ve dükkan), "Esnaf dükkanı" türü, kiracı sicili.
3. Toplu tahakkuk, ortak gider dağıtımı, sayaç okuma.
4. Esnafın Telegram ekranı ve herkese açık site sayfası.
5. Güvenlik (gece turu, olay, yangın), ortak alan ve atık.
6. Hokimliğe aylık site raporu ve hokimlik panosunda site tablosu.
