# IQPark: Şarj istasyonları, bankamatikler ve kiralık küçük işletmeler (öneri, 27.10.2026)

Durum: **Bütün paketler platformda.** K1 ve K2 v123'te, B1, B2, Ş1, Ş2 ve G1 v124'te (27.10.2026, fabriq "hepsin yap"). K2'den memnuniyet anketi fabriq'in isteğiyle çıkarıldı.
**[Doğrulandı]** = proje dosyalarında ya da platformda var. **[Çıkarım]** = benim yorumum.

## Kısa sonuç

- Üçü de aynı türden iş: bölge bir **yer** (ve çoğu zaman elektrik) verir, karşılığında **kira ya da gelir payı** alır, çalışanlara ve firmalara bir **hizmet** sunulur. Bu yüzden üçü tek bir çatı altında kurulur: **Hizmet noktaları** (UZ: *xizmat nuqtalari*).
- Her nokta haritada görünür, bir sözleşmeye ve kiracıya bağlanır, arızası hizmet talebi olarak açılır, geliri mevcut gelir yönetimine düşer. Yeni olan, her türün kendine özgü ekranı:
  - **Şarj istasyonu:** soket durumu, şarj oturumları, kWh tarifesi, filo rezervasyonu.
  - **Bankamatik:** banka ile sözleşme, "çalışmıyor / para bitti" bildirimi ve bankanın çözme süresi, maaş günü öncesi nakit uyarısı.
  - **Kiralık küçük işletme:** kantin, büfe, kafe, berber, eczane, kargo vb. alanların ilanı, başvurusu, sözleşmesi, kirası ve denetimi.
- Önerilen sıra: **K1 → B1 → Ş1**, sonra ikinci paketler. Gerekçe: kiralık alanlar her bölgede var ve hemen gelir getirir; bankamatik basit ve çalışanların en sık şikâyeti; şarj istasyonu daha az bölgede var **[Çıkarım]**.

## 1. Ortak çatı: Hizmet noktası

Her nokta bir **Tesis** kaydıdır (bkz. uye-tesis-turleri.md, P1'deki Tesis kavramı) ve şu alanları taşır:

| Alan | Açıklama |
|---|---|
| Tür | Şarj istasyonu · Bankamatik · Küçük işletme alanı (alt türüyle) · bölüm 4b'deki 12 tür · **Diğer** (bölge kendi tanımlar) |
| Konum | Harita üzerinde nokta, bina/parsel bağı, kapı fotoğrafı |
| Sahibi ve işleteni | Bölgenin kendisi / banka / şarj operatörü / kiracı esnaf |
| Sözleşme | Kira, gelir payı ya da ücretsiz yer tahsisi; başlangıç-bitiş; bitişe 60 gün kala uyarı (mevcut "bitecek sözleşmeler" gündemine bağlanır **[Doğrulandı: v98 Hokimlik gündemi]**) |
| Elektrik | Alt sayaç bağı (mevcut Sayaçlar modülü **[Doğrulandı: Enerji müdürlüğü, v122]**) |
| Durum | Çalışıyor · Arızalı · Kapalı · Boş (kiraya verilecek) |
| Gelir | Aylık kira, gelir payı, elektrik yansıtması; mevcut gelir yönetimine tahakkuk |

Haritada yeni bir katman: **Hizmet noktaları** (simgeler: şimşek, kart, dükkan). Arıza ve şikâyetler mevcut **Hizmet talepleri** üzerinden gelir; yeni bir talep sistemi kurulmaz.

**Kim yönetir:** tek yeni rol önerisi **Ticari alanlar sorumlusu** (UZ: *tijorat maydonlari mas'uli*). Küçük bölgelerde bu iş saha müdürü ya da gelir sorumlusunda kalır **[Çıkarım]**.

## 2. Şarj istasyonları

| İş | Ne yapar |
|---|---|
| İstasyon ve soket kartı | AC/DC, güç (kW), soket tipi (Type 2, CCS2, GB/T), kurulum tarihi, işleten (bölge mi, şarj şirketi mi) |
| Anlık durum | Boş · Şarjda · Arızalı. Önce elle ve Telegram'dan; Ş2'de istasyondan canlı (OCPP protokolü) |
| Şarj oturumları | Kim, hangi araç, kaç kWh, kaç dakika, kaç so'm. İlk pakette elle ya da dosyayla yükleme |
| Tarife | so'm/kWh ve park süresi ücreti. Mevcut tarife akışından geçer: öneri → müdür onayı → yürürlük **[Doğrulandı: Enerji müdürlüğü tarifeleri, v122]** |
| Firma filosu | Firmaların elektrikli araçları için saat aralığı rezervasyonu ve aylık toplu fatura |
| Trafo yükü | İstasyonların toplam gücü bölgenin trafo kapasitesiyle karşılaştırılır; aşma riski Enerji müdürlüğüne uyarı **[Çıkarım]** |

Neden önemli: Özbekistan'da elektrikli araç hızla artıyor ve Jizzax'ta yerli üretim var **[Çıkarım, kaynak taraması yapılmadı]**. Bölgedeki şarj noktası hem çalışanlar hem lojistik filoları için yatırım vitrininde bir artı.

## 3. Bankamatikler

| İş | Ne yapar |
|---|---|
| Bankamatik kartı | Banka, kart sistemi (Uzcard, Humo, Visa), iç mekân/dış mekân, 7/24 mü, nakit yatırma var mı |
| Sözleşme | Banka ile yer kirası ya da ücretsiz yer; bankanın sorumlu kişisi ve telefonu |
| "Çalışmıyor" bildirimi | Çalışan ya da firma Telegram'dan tek tuşla bildirir: arızalı · para bitti · kart yutuyor. Kayıt bankaya iletilir (Telegram ya da e-posta) |
| Çözme süresi | Bildirimden düzelmeye kadar geçen süre; bankaya göre aylık karne (mevcut hizmet karnesi mantığı **[Doğrulandı: v118]**) |
| Maaş günü uyarısı | Bölgedeki firmaların maaş günleri ve çalışan sayısından "şu gün yoğun nakit çekimi olacak" uyarısı bankaya önceden gider **[Çıkarım: maaş günü para bitmesi en sık şikâyet]** |
| Kapsama | Çalışan başına bankamatik sayısı; az olan bölgede bankaya yeni nokta talebi |

## 4. Kiralık küçük işletmeler

Alt türler: kantin ve yemekhane işletmesi, büfe, kafe, berber, eczane, kargo ve postane, kırtasiye/fotokopi, oto yıkama, banka şubesi, oto servis.

| Adım | Ne olur |
|---|---|
| 1. Alan kaydı | m², kat, fotoğraf, izinli faaliyet türleri, aylık kira beklentisi, durum (boş/dolu) |
| 2. İlan | Boş alan il vitrininde ve bölge sayfasında yayımlanır; Hokimlik sürümünde kamu malı ise e-auksion lot numarası alanı **[Doğrulandı: alan önceden kss-surumu.md'de önerildi]** |
| 3. Başvuru | Esnaf telefondan başvurur: faaliyet, deneyim, menü/fiyat listesi, belgeler |
| 4. Değerlendirme | Puanlama: kira teklifi, fiyat düzeyi, deneyim, çalışan anketinde istenen hizmet mi |
| 5. Sözleşme | Kira, depozito, ortak gider ve elektrik payı, çalışma saatleri, fiyat tavanı (kantin için) |
| 6. Tahsilat | Aylık kira ve giderler mevcut gelir yönetimine tahakkuk eder; borç listesi |
| 7. Denetim | Hijyen, fiyat listesi asılı mı, çalışma saatine uyuyor mu; fotoğraflı denetim formu, eksik varsa süre |
| 8. Memnuniyet | Çalışanlar Telegram'dan puan verir; düşük puan sözleşme yenilemede dikkate alınır |

## 4b. Aynı çatıya eklenen diğer gelir noktaları (fabriq, 27.10.2026: "hepsini ekle")

Hepsi Hizmet noktası türü olarak eklenir; ortak alanları (konum, sözleşme, sayaç, durum, gelir) kullanır, yalnız kendine özgü birkaç alanı vardır.

| Tür | Kendine özgü alanlar ve işler | Gelir şekli |
|---|---|---|
| **Otopark ve tır parkı** | Yer sayısı, abonelik ve saatlik ücret, plaka kaydı, doluluk; tır randevularına bağ **[Doğrulandı: tır randevuları modülü var, v118]** | Abonelik, saatlik ücret |
| **Kantar** | Kapasite (ton), kalibrasyon tarihi, tartım kaydı ve tartım fişi (PDF) | Tartım başına ücret |
| **Akaryakıt ve LPG istasyonu** | Akaryakıt şirketi, lisans ve yangın denetim tarihleri | Yer kirası, ciro payı |
| **Reklam panoları ve bilbordlar** | Pano ölçüsü, yeri, fotoğrafı, doluluk takvimi, reklamveren | Dönemlik kira |
| **Baz istasyonu ve çatı kiralama** | Operatör (Ucell, Beeline, Uztelecom vb.), direk/çatı, enerji payı, sağlık ölçüm belgesi | Yıllık kira |
| **Fiber ve altyapı kanalı kiralama** | Sağlayıcı, güzergâh (metre), kanal/boru, geçiş izni | Metre başına yıllık ücret |
| **Çatı GES kiralama** | Çatı alanı (m²), kurulu güç (kWp), üretim, çatı sahibi (firma ya da bölge) | Çatı kirası ya da enerji payı |
| **Otomatlar** | Yemek, içecek, su; işleten, dolum günü, arıza bildirimi | Yer kirası, ciro payı |
| **Kargo dolapları** | İşleten (UzPost, Yandex vb.), göz sayısı, yer | Yer kirası |
| **Ortak depo ve açık stok alanı** | m², kapalı/açık, kısa süreli rezervasyon takvimi | m² ve gün başına ücret |
| **Personel servisi durakları ve hatları** | Servis şirketi, hat, durak haritası, sefer saatleri, çalışan şikâyeti | Hat izni ücreti ya da bölgenin ödediği hizmet |
| **Geçici alan kiralama** | Fuar standı, açık alan etkinliği, film çekimi; günlük takvim, depozito | Gün başına ücret |
| **Diğer** | Bölge yönetimi yeni tür açar: ad, simge, gelir şekli (sabit kira / kullanım başına / ciro payı), isteğe bağlı birkaç serbest alan | Bölgenin seçtiği şekil |

**"Diğer" nasıl çalışır:** Ticari alanlar sorumlusu (ya da bölge müdürü) Ayarlar'da yeni bir hizmet noktası türü tanımlar. Yeni tür hemen harita katmanında, sözleşme ve gelir ekranlarında, raporlarda ayrı satır olarak görünür. Böylece platform güncellemesi beklemeden yeni gelir kalemi eklenebilir **[Çıkarım]**.

## 5. Sürümlere göre fark

| | Hokimlik sürümü | Operatör sürümü |
|---|---|---|
| Kira geliri | Bölge direksiyonu ya da kamu bütçesi; kamu malıysa e-auksion | İşletmeci şirketin geliri, sahaya göre kâr raporu |
| Hokimlik panosu | İl genelinde şarj noktası, bankamatik ve kantin kapsaması; çalışmayan bankamatik sayısı; boş ticari alanlar | Yok (işletmeci kendi çok sahalı raporunu görür) |
| Aylık rapor | "Hizmet noktaları" bölümü: doluluk, arıza, gelir | İşletmeci raporunda gelir kalemi |

Küçük sanayi sitesi hafif kipinde yalnız K1'in sade hâli açılır (alan, kiracı, kira) **[Çıkarım]**.

## 6. Paketler

| Paket | İçerik | Boyut |
|---|---|---|
| **K1 · Kiralık alanlar** | Ortak çatı (hizmet noktası kaydı, harita katmanı, Ticari alanlar sorumlusu rolü) + küçük işletme alanları adım 1–6 | Orta |
| **K2 · Denetim ve memnuniyet** | Adım 7–8, sözleşme yenileme, il vitrininde "bölgedeki hizmetler" rehberi | Küçük |
| **B1 · Bankamatik** | Bankamatik kartı, sözleşme, Telegram'dan "çalışmıyor" bildirimi, bankaya iletme, çözme süresi ve banka karnesi | Küçük |
| **B2 · Nakit ve kapsama** | Maaş günü uyarısı, çalışan başına kapsama, Hokimlik panosunda il görünümü | Küçük |
| **Ş1 · Şarj istasyonu** | İstasyon/soket kartı, elle durum, oturum kaydı, tarife (Enerji müdürlüğüne bağlı), arıza, gelir | Orta |
| **Ş2 · Canlı şarj** | OCPP ile canlı durum (demo veriyle), Telegram'da "boş soket", filo rezervasyonu, trafo yükü uyarısı | Orta |
| **G1 · Diğer gelir noktaları** | Bölüm 4b'deki 12 tür ve "Diğer" (bölgenin kendi tanımladığı tür). K1'in ortak çatısını kullanır | Orta |

K1 ortak çatıyı kurduğu için B1, Ş1 ve G1 ondan sonra daha küçük olur. B1 ya da Ş1 önce istenirse ortak çatı o pakete eklenir.

## 7. Açık sorular

1. Bölgelerdeki şarj istasyonlarını genelde kim kuruyor ve işletiyor: bölgenin kendisi mi, yoksa bir şarj şirketi mi?
2. Hangi paketle başlanacak? Öneri: K1.
3. Tek bir "Ticari alanlar sorumlusu" rolü uygun mu, yoksa her tür için ayrı sorumlu mu?
