# IQPark gece geliştirme günlüğü

Amaç: platformu bölgelere ve hokimliklere satışa hazırlamak. Her turda en değerli tek iyileştirme seçilir, uygulanır, test edilir ve yayınlanır.
Platform: https://claude.ai/artifact/SmhCtySbwbBh4hhk39PAgp

Sabit kararlar: giriş formu yok, açılışta yalnız kullanıcı kartları; fabriq'e yazarken 🟢 iş, 🟡 soru.

## Tur 1 · v99 · Viloyat hokimligi panosu (23.10.2026, 22:55)

**Ne yapıldı**
- Yeni kullanıcı: Farhod Usmonov, hokim yardımcısı (yatırımlar), Demo Viloyat 1. Hokimlik sürümünde "Viloyat hokimligi" sekmesinde ve "Sık kullanılanlar"da.
- Hokim yalnız kendi ilindeki 3 bölgeyi görür (A, B, C); bölge seçicide başka bölge çıkmaz.
- Hokimlik panosu:
  - 7 renkli gösterge: bölge, faal firma, istihdam, yatırım, ortalama doluluk, açık arıza, teşvik riski.
  - Bölge karnesi: her bölgeye 0-100 puan (doluluk, firma başına yatırım, açık arıza, teşvik riski), yeşil/sarı/kırmızı halka, "Bölgeyi incele" ile salt okunur bölge panosuna geçiş.
  - Hokimlik gündemi: veriden çıkan, hokimliğin araya girmesi gereken konular (yükümlülükte gecikmiş firmalar, birikmiş arızalar, boş parseller, bitecek sözleşmeler), önem sırasına göre ilk 6.
  - "Yapay zekâ ile haftalık brif" düğmesi (YZ yoksa yerel özet) ve "Karneyi indir (CSV)".
- TR/EN/RU/UZ çevirileri eklendi.

**Neden:** Satış stratejisinde valilikler (hokimiyat) 2. hedef müşteri, ama platformda hokimlik rolü ve ekranı yoktu. Hokimliğe yapılacak demoda artık "sizin ilinizin ekranı" gösterilebiliyor.

**Test:** Tüm sayfa testleri (EN/RU/UZ, 1280 ve 400 px) hatasız. Kalan Türkçe satırlar yalnız demo bölge adları.

**Ekran:** /mnt/project-files/iqpark/ekranlar/13-hokimlik-panosu.png

## Tur 2 · v100 · Satış toplantısı için tanıtım turu (23.10.2026, 23:25)

**Ne yapıldı**
- Kullanıcı seçim ekranının üstüne "Tanıtım turu · Turu başlat" şeridi eklendi.
- Tur, platformu bir hikâye gibi anlatır; her adımda başka bir kullanıcıyla girip onun ekranını açar, altta renkli bir anlatım kartı gösterir (ilerleme çubuğu, adım noktaları, Geri / Sonraki adım / Turu bitir).
- Hokimlik sürümü, 7 adım: hokimlik panosu → Bakanlık masası → bölge müdürü masası → yatırımcı → operasyon merkezi (YZ önerili saha takip) → saha ekibi uygulaması → firma portalı.
- Operatör sürümü, 6 adım: işletmeci şirket → kiralama → saha müdürü → operasyon merkezi → saha ekibi → kiracı firma.
- Tur bitince kullanıcı seçim ekranına döner. TR/EN/RU/UZ çevirileri var.

**Neden:** Hokimlik ve bölge toplantısında satış yapan kişinin platformu dağılmadan, 5 dakikada baştan sona gösterebilmesi için. Müşteri her rolün ekranını sırayla görüyor.

**Test:** İki sürümde, masaüstü ve telefonda turun her adımı açıldı; tüm sayfa testleri hatasız, taşma yok.

**Ekran:** /mnt/project-files/iqpark/ekranlar/14-tanitim-turu.png, /mnt/project-files/iqpark/ekranlar/15-tur-baslat.png

## Tur 3 · v101 · Hokimlik talimatları: hokimlik ile bölge arasında kapalı döngü (23.10.2026, 23:55)

**Ne yapıldı**
- Hokimlik gündemindeki her konunun yanında "Bölgeye talimat ver" düğmesi: konu, talimat metni ve süre (gün) girilip gönderilir.
- Talimat bölge müdürünün masasında en üstte "Hokimlik talimatları" olarak çıkar; müdür "Yanıtla" ile ne yaptığını yazar.
- Hokimlik panosunda "Verilen talimatlar" listesi: Bölgede / Yanıt geldi / Kapandı durumları, son gün, süresi geçenler kırmızı. Yanıt gelince hokim "Uygun, kapat" ya da "Yeterli değil, geri gönder" der (7 gün yeni süre).
- Her adım denetim izine yazılır. Demo için 2 hazır talimat var (biri yanıtlanmış). TR/EN/RU/UZ çevirileri var.

**Neden:** Hokimliğin en çok sorduğu şey "verdiğim görev yapıldı mı?". Pano yalnız izlemekle kalmıyor, hokimliği bölgelerle çalışan bir yönetim aracına çeviriyor; kâğıt yazı ve telefon takibinin yerine geçiyor.

**Test:** Hokim talimat verdi → bölge müdürü masasında gördü ve yanıtladı → hokim panosunda "Yanıt geldi" çıktı. Tüm sayfa testleri hatasız.

**Ekran:** /mnt/project-files/iqpark/ekranlar/16-hokimlik-talimatlari.png, /mnt/project-files/iqpark/ekranlar/17-mudur-masasi-talimat.png

## Tur 4 · v102 · Hokime yazdırılabilir aylık rapor (24.10.2026, 00:25)

**Ne yapıldı**
- Hokimlik panosuna "Aylık rapor" düğmesi. Tek sayfalık A4 rapor açılır:
  - Başlık: il, ay, hazırlayan.
  - 7 gösterge.
  - Renkli puanlı bölge karnesi tablosu ve doluluk çubukları.
  - Hokimlik gündemi, verilen talimatların durumu (bölgede / yanıt geldi / kapandı / süresi geçti).
  - Özet ve öneriler: yapay zekâ brifi alındıysa o, yoksa yerel özet.
- "Yazdır / PDF olarak kaydet" yalnız raporu yazdırır (menü ve düğmeler çıkmaz). Tarayıcı yazdırmaya izin vermezse "Raporu indir (HTML)" ile dosya iner.
- TR/EN/RU/UZ çevirileri var.

**Neden:** Hokimlikte kararlar toplantıda, kâğıt üzerinde konuşuluyor. Hokim yardımcısının platformdan tek tıkla toplantı raporu alması, platformun her ay masaya gelmesini sağlar; satışta da "rapor hazırlamaya harcanan günler biter" mesajını somutlaştırır.

**Test:** Rapor A4 PDF olarak basıldı (örnek PDF aşağıda). Üç dilde çeviri kontrolü ve tüm sayfa testleri hatasız.

**Ekran:** /mnt/project-files/iqpark/ekranlar/18-hokim-aylik-rapor-1.png, örnek PDF: /mnt/project-files/iqpark/ekranlar/18-hokim-aylik-rapor.pdf

## Tur 5 · v103 · Yıllık iş yeri ve yatırım planı, gerçekleşme (24.10.2026, 00:55)

**Ne yapıldı**
- Hokimlik panosuna "2026 planı ve gerçekleşme" bölümü:
  - İstihdam (iş yeri) ve yatırım için büyük ilerleme çubukları (%), üzerinde "bugüne kadar beklenen" çizgisi (Ekim için %83).
  - Renk mantığı: beklenenin üstü yeşil, en fazla 15 puan altı sarı, daha altı kırmızı.
  - Her gösterge için ocak-aralık çizgi grafiği: gerçekleşen (mavi alan) ve plan (kesikli çizgi).
  - Bölge bölge plan tablosu: iş yeri ve yatırımda gerçekleşen / plan / %.
- "Planı düzenle": hokim her bölgenin iş yeri ve yatırım hedefini değiştirir, denetim izine yazılır.
- Aylık rapora plan satırı eklendi. Telefonda tablo alt alta dizilir. TR/EN/RU/UZ çevirileri var.

**Neden:** Özbekistan'da hokimliğin bölgelerden ilk istediği şey yıllık iş yeri ve yatırım planına uyum. Panonun "planın yüzde kaçı tuttu, hangi bölge geride" sorusunu tek bakışta cevaplaması hokimlik satışında en güçlü argüman.

**Not:** Plan rakamları ve aylık seri demo verisidir (bugünkü değerlerden türetildi); gerçek kurulumda hokimlik planı ve aylık bölge raporları kullanılır.

**Test:** Plan düzenleme kaydediliyor ve tabloya yansıyor; 400 px'te taşma giderildi; tüm sayfa testleri hatasız, taşma yok.

**Ekran:** /mnt/project-files/iqpark/ekranlar/19-hokimlik-plan-gerceklesme.png

## Tur 6 · v104 · Telegram ve SMS bildirimleri (24.10.2026, 01:30)

**Ne yapıldı**
- Entegrasyonlar sayfasının başına "Telegram ve SMS bildirimleri" bölümü:
  - Bağlı bot (@IQParkUz_bot), abone sayısı, bugün gönderilen mesaj ve SMS sayısı.
  - Olay tablosu: yeni arıza, iş emri, hokimlik talimatı, fatura hatırlatması, başvuru adımı, imza bekleyen evrak. Her biri için kime gittiği ve Telegram / SMS kutucukları.
  - Telegram görünümlü telefon önizlemesi: gelen mesajlar, alıcı, saat, "Platformda aç / Yanıtla" düğmeleri; "Test mesajı gönder".
- Platformdaki gerçek olaylar (ör. hokimin talimatı, yeni iş emri) denetim izine yazıldığı anda bota da düşer ve önizlemede görünür.
- Firma portalının başına "Bildirimleri Telegram'dan alın · Telegram'ı bağla" kartı.
- TR/EN/RU/UZ çevirileri var.

**Neden:** Özbekistan'da iş yazışmasının çoğu Telegram'da. "Firmalar ve saha ekipleri uygulama kurmadan Telegram'dan takip eder" bölgeler ve hokimlikler için hemen anlaşılan, güçlü bir yerel avantaj.

**Not:** Gönderim demo amaçlı; gerçek bot ve SMS operatörü bağlantısı kurulumda yapılır.

**Test:** Hokim talimat verdi → bölge müdürünün Entegrasyonlar sayfasında "Hokimlik talimatı ve yanıtı · HT-3" mesajı çıktı; test mesajı ve firma Telegram bağlama çalışıyor; tüm sayfa testleri hatasız.

**Ekran:** /mnt/project-files/iqpark/ekranlar/20-telegram-bildirimleri.png, /mnt/project-files/iqpark/ekranlar/21-firma-telegram.png

## Tur 7 · v105 · Demonun her koşulda açılması (24.10.2026, 02:10)

**Ne yapıldı**
- **Hata düzeltildi:** Demo verisi bütün izleyiciler arasında ortak tutuluyor. Daha önce açılmış bir demoda hokimlik kullanıcısı (Farhod Usmonov) kayıtlı veride olmadığı için karta basınca "Kullanıcı adı veya parola hatalı" çıkabilirdi; il bilgisi de eski kalıyordu. Artık açılışta eksik demo kullanıcıları ve il bilgisi eklenir, kimsenin yaptığı iş silinmez.
- Tanıtım turunun metinleri yeni ekranları anlatacak şekilde güncellendi: hokimlik adımı plan, talimat ve aylık raporu; operasyon adımı Telegram bildirimlerini söylüyor.
- Kontrol: 48 demo kullanıcısının hepsiyle tek tek girildi, hepsi hatasız açıldı.

**Neden:** Satış toplantısında demonun bir kez bile hata vermesi güveni bozar. Gece eklenen yeni ekranlar ortak demo verisinde de çalışmalı.

**Test:** Eski veriyi taklit eden kayıtla açılış (hokimlik kullanıcısı silinmiş, iller eski) → hokimlik panosu 3 bölgeyle açıldı. Tur iki sürümde baştan sona geçti; tüm sayfa testleri hatasız.

## Tur 8 · v106 · Hokimlik panosunda il haritası (24.10.2026, 02:40)

**Ne yapıldı**
- Hokimlik panosunda göstergelerin hemen altına "Demo Viloyat 1 · il haritası":
  - İl sınırı, nehir, yollar, il merkezi ve tumanlar şematik olarak çiziliyor.
  - Her bölge bir daire: renk puana göre (yeşil / sarı / kırmızı), büyüklük istihdama göre. İçinde puan, altında ad, iş yeri sayısı ve doluluk yazıyor.
  - Daireye basınca (ya da klavyeyle Enter) o bölgenin panosu salt okunur açılır.
  - Altında renk ve büyüklük açıklaması.
- TR/EN/RU/UZ çevirileri var. Telefonda taşma yok.

**Neden:** Hokimlik toplantılarında ilk bakılan şey harita. "İlinizin bölgeleri haritada, hangisi iyi hangisi geride" görüntüsü demoda en akılda kalan ekran olur.

**Not:** Harita şematik demo çizimidir; gerçek kurulumda ilin gerçek sınırı ve bölge koordinatları kullanılır (Başarsoft CBS ortaklığıyla da yapılabilir).

**Test:** Masaüstü ve 400 px, TR ve UZ; daireye basınca bölge panosu açıldı; tüm sayfa testleri hatasız.

**Ekran:** /mnt/project-files/iqpark/ekranlar/22-hokimlik-il-haritasi.png

## Tur 9 · v107 · Viloyat yatırım vitrini (24.10.2026, 03:15)

**Ne yapıldı**
- "Demo Viloyat 1 · Yatırım vitrini" adında, giriş gerektirmeyen yeni bir yatırımcı sayfası yapıldı. İlin bütün bölgelerindeki boş parseller tek sayfada görünüyor.
  - Başta il özeti var: bölge sayısı, boş parsel, hazır alan (ha), faal firma ve çalışan sayısı.
  - Her bölge için bir kart var: boş parsel, boş alan, faal firma ve doluluk.
  - Boş parsel listesi bölgeye, büyüklüğe ve sıralamaya göre süzülebiliyor. "Bu parsel için başvur" o bölgenin sitesinde InvestPark başvurusunu açıyor; parsel ve alan önceden dolu geliyor.
  - "Neden bu il" bölümü dört maddeden oluşuyor: teşvik, hazır altyapı, çevrimiçi başvuru ve hokimlik desteği.
  - "Bölgeyi yerinde görün" formuyla bölge gezisi istenebiliyor. Talep, seçilen bölgenin başvuru listesine "Bölge gezisi talebi" notuyla düşüyor.
- Sayfaya iki yerden giriliyor: hokimlik panosundaki "Yatırım vitrini" düğmesi ve giriş ekranının altındaki "Viloyat yatırım vitrini" bağlantısı.
- TR/EN/RU/UZ çevirileri yapıldı. Telefonda parseller iki sütunda görünüyor, önce 12 tanesi listeleniyor, gerisi "Bütün boş parselleri göster" ile açılıyor.

**Neden:** Hokimliğin yatırımcıya göstereceği tek bir "il vitrini" yoktu; yatırımcı her bölgenin sitesini ayrı ayrı gezmek zorundaydı. Hokimlikler yatırımcı günleri ve yurt dışı tanıtımlar düzenliyor; bu sayfa o toplantılarda paylaşılacak tek bağlantı olur. Ayrıca gelen talepler doğrudan bölgelerin başvuru listesine düştüğü için satışta "yatırımcı adayı kaybolmaz" mesajı veriliyor.

**Test:** Parsel başvurusunda form dolu açıldı. Gezi talebi bölgenin başvurularına düştü. Masaüstü, 400 px ve EN denendi, taşma yok; tüm sayfa testleri ve 48 kullanıcı girişi denendi.

**Ekran:** /mnt/project-files/iqpark/ekranlar/23-viloyat-yatirim-vitrini.png, /mnt/project-files/iqpark/ekranlar/24-vitrin-telefon.png

## Tur 10 · v108 · Hokimlik panosunda yatırımcı talepleri (24.10.2026, 03:45)

**Ne yapıldı**
- Hokimlik panosunda, plan ve gerçekleşme bölümünün altına "Yatırımcı talepleri" bölümü eklendi:
  - İlin bütün bölgelerine gelen başvurular bir huni olarak görünüyor: toplam, yeni, incelemede, onaylandı ve "3 günden uzun yanıtsız" (kırmızı).
  - Talepler kaynağına göre bir şeritte ayrılıyor: Yatırım vitrini, InvestPark, bölge sitesi, doğrudan. Toplam talep edilen yatırım tutarı da gösteriliyor.
  - Son 6 talep listeleniyor ve yanıtsız kalanlar en üstte. Her satırda firma, faaliyet, tutar, bölge, kaç gün önce geldiği ve durumu yazıyor.
  - Gecikmiş talepte "Bölgeye hatırlat" düğmesi var. Basınca hazır metinli hokimlik talimatı açılıyor ve bölge müdürünün masasına düşüyor.
  - "Vitrini aç" düğmesi var.
- Vitrinden gelen gezi talepleri artık "Yatırım vitrini" kaynağıyla işaretleniyor.
- Ortak demo verisine B ve C bölgeleri için örnek talepler eklendi; bunların biri 5 gündür yanıtsız.
- Düzeltme: B ve C bölgelerindeki hazır örnek başvurular A ile aynı firma adlarını taşıyordu. İl görünümünde aynı firma üç kez çıkıyordu; adlar ayrıldı.
- Düzeltme: Entegrasyonlar sayfasındaki InvestPark açıklaması EN/RU/UZ'de Türkçe kalıyordu; çevirisi bağlandı.

**Neden:** Hokimliğin en çok sorduğu soru "yatırımcı geldi mi, ne oldu?". Vitrin talep topluyor; bu bölüm de talebin bölgede bekleyip kaybolmadığını gösteriyor ve hokimliğe tek tıkla müdahale imkânı veriyor. Satışta "hiçbir yatırımcı adayı kaybolmaz" cümlesinin ekrandaki karşılığı bu.

**Test:** "Bölgeye hatırlat" ile talimat gönderildi, satır "Talimat verildi" oldu. TR/EN/UZ ve 400 px denendi, taşma yok. Tüm sayfa testleri ve 48 kullanıcı girişi hatasız geçti.

**Ekran:** /mnt/project-files/iqpark/ekranlar/25-hokimlik-yatirimci-talepleri.png

## Tur 11 · Sabah raporu hazırlandı (24.10.2026, 04:15)

**Ne yapıldı**
- Sabah için görsel ve sesli bir rapor sayfası hazırlandı: https://claude.ai/artifact/Vp7nC1cgRVrTwMMj47NsnN
  - En üstte gecenin sayıları ve üç cümlelik sabah özeti var.
  - Hokimlik toplantısı için önerilen 6 adımlı demo sırası yer alıyor.
  - 10 turun her biri saati, sürümü, ne yapıldığı, nedeni ve ekran görüntüsüyle anlatılıyor.
  - "Sesli dinle" düğmesi yaklaşık 2 dakikalık Türkçe özeti tarayıcı sesiyle okuyor.
  - Sonda "Senden gerekenler" bölümü var.
- Platformda değişiklik yapılmadı; son sürüm v108.

**Neden:** fabriq sabah "ne yaptın" diye sorduğunda görsel ya da sesli rapor istedi. Rapor hazır olunca sonraki turlar da bu sayfaya eklenecek.

## Tur 12 · v109 · Tanıtım turuna yatırım vitrini adımı (24.10.2026, 04:40)

**Ne yapıldı**
- Hokimlik sürümündeki tanıtım turuna, hokimlik panosundan hemen sonra gelen ikinci bir adım eklendi: "Yatırım vitrini: ilin boş parselleri tek bağlantıda". Tur artık 8 adım.
- Hokimlik adımının anlatımına "yanıtsız kalan yatırımcı taleplerini görür" eklendi.
- Tur çubuğu vitrin sayfasında da duruyor. Geri ve ileri geçişler sorunsuz.
- TR/EN/RU/UZ çevirileri yapıldı. Sabah raporu güncellendi.

**Neden:** Gece eklenen vitrin ve talep hunisi turda yoktu. Satış toplantısında en güçlü sıra şu: hokime önce kendi panosu, ardından yatırımcının gördüğü il vitrini.

**Test:** Tur iki sürümde ve telefonda baştan sona geçti. Tüm sayfa testleri hatasız.

**Ekran:** /mnt/project-files/iqpark/ekranlar/26-tur-vitrin-adimi.png

## Tur 13 · v110 · Hokimlik panosu telefonda okunur (24.10.2026, 05:05)

**Ne yapıldı**
- Telefonda il haritası okunur hale getirildi:
  - Bölge adları ve puanlar büyüdü, il merkezi adı da büyüdü.
  - Tuman adları ve küçük alt yazılar gizlendi.
- Telefonda göstergeler iki sütunda daha sıkı duruyor; tek kalan kart tam genişlik.
- Plan ve gerçekleşme grafiğindeki ay adları telefonda okunur boyuta getirildi.
- Bütün yeni ekranlar (hokimlik panosu, yatırımcı talepleri, vitrin) karanlık temada kontrol edildi; sorun çıkmadı.

**Neden:** Hokim ve yardımcıları panoya çoğunlukla telefondan bakar. Önceden harita yazıları telefonda 6 piksele düşüyordu.

**Test:** 390 px ekran görüntüsü kontrol edildi. Tüm sayfa testleri hatasız, taşma yok.

**Ekran:** /mnt/project-files/iqpark/ekranlar/27-hokimlik-telefon.png

## Tur 14 · v111 · Aylık rapor ve brifte yatırımcı talepleri (24.10.2026, 05:35)

**Ne yapıldı**
- Hokimlik aylık raporuna (A4) "Yatırımcı talepleri" bölümü eklendi. Bölümde toplam, yeni, incelemede, onaylanan ve vitrinden gelen talepler ile talep edilen yatırım yer alıyor; 3 günden uzun yanıtsız kalan talepler de firma ve bölge adıyla listeleniyor.
- Haftalık brifin sonuna talep satırı eklendi. Yapay zekâ brifine giden veri de artık talep sayılarını ve gecikmiş talepleri içeriyor.
- TR/EN/RU/UZ çevirileri yapıldı.

**Neden:** Gece eklenen vitrin ve talep hunisi yalnızca ekrandaydı. Hokime basılı giden raporda ve haftalık brifte de "yatırımcı geldi mi, ne oldu" sorusunun cevabı olmalı.

**Test:** TR ve EN'de brif ve rapor kontrol edildi, PDF çıktısı hatasız. Tüm sayfa testleri hatasız.

**Ekran:** /mnt/project-files/iqpark/ekranlar/28-aylik-rapor-yatirimci-talepleri.png

## Düzeltme · v112 · Sürümün adı "Hokimlik sürümü" (24.10.2026, 07:05)

- fabriq'in uyarısıyla düzeltildi: platform sürümü her yerde "Hokimlik sürümü" diye konuşulmuştu ama ekranda hâlâ "Bakanlık sürümü" yazıyordu.
- Değişen yerler: sürüm seçim kartı, üst çubuktaki sürüm etiketi, bölge türleri paneli ve hesap uyarıları. TR/EN/RU/UZ çevirileri de güncellendi.
- Kart artık "1 · Hokimliğe ve bakanlığa satıldığında · Hokimlik sürümü" diye başlıyor. Maddeleri: hokimlik il panosu, bölge müdürlükleri, il yatırım vitrini.
- Kullanıcı seçimindeki "Bakanlık" sekmesi kaldı; o sekme bakanlık çalışanlarının kartlarını gösteriyor.
- Test: Tüm sayfa testleri ve 48 kullanıcı girişi hatasız geçti.

## v113 · İK özlük dosyaları (24.10.2026, 17:10, fabriq'in sorusu üzerine)

**Ne yapıldı**
- "İK ve bordro" sayfasına "Özlük dosyaları" sekmesi eklendi. İki sürümde de var. Aynı sekme bölgenin "İnsan kaynakları" sayfasında da görünüyor ve aynı veriyi kullanıyor.
- Her çalışanın bir dosya kartı var. Kartta 8 zorunlu ve 2 isteğe bağlı belge bulunuyor:
  - zorunlu: pasaport/ID kart, JSHSHIR ve STIR, diploma, iş sözleşmesi, işe alım emri, elektronik mehnat daftarchasi kaydı, sağlık raporu, iş güvenliği eğitimi;
  - isteğe bağlı: mesleki sertifika, askerlik durumu belgesi.
- Süreli belgeler "süresi doldu" (kırmızı) ya da "30 gün içinde dolacak" (sarı) olarak işaretleniyor.
- Sekmenin üst kısmında ortalama tamamlanma, eksik zorunlu belge, süresi dolmuş belge ve 30 gün içinde dolacak belge sayıları yer alıyor. Liste süzülebiliyor ve CSV olarak indirilebiliyor.
- "Yükle" dosya seçtiriyor; belge Evraklar'a "Gizli" sınıfıyla, yeni "11 · Personel özlük dosyaları" planına kaydediliyor ve evrak numarası alıyor. Her açılış ve görüntüleme işlem kaydına yazılıyor.
- Dosyaların hepsini İK yazma yetkisi olanlar ve yönetici görüyor. Diğer çalışanlar yalnız kendi dosyasını görüyor ve eksik belgesini kendisi yükleyebiliyor.
- Hokimlik panosundaki bölge kartlarına "Özlük dosyaları %" satırı eklendi. Burada kişi bilgisi görünmüyor.
- TR/EN/RU/UZ çevirileri yapıldı.

**Test:** Belge yüklendi ve Evraklar numarası aldı. İki sürüm ve 400 px denendi, taşma yok. Tüm sayfa testleri ve 48 kullanıcı girişi hatasız geçti.

**Ekran:** /mnt/project-files/iqpark/ekranlar/29-ozluk-dosyalari.png, /mnt/project-files/iqpark/ekranlar/30-ozluk-dosyasi-karti.png, /mnt/project-files/iqpark/ekranlar/31-hokimlik-ozluk-yuzdesi.png

## v114 · 24.10.2026 · Şirket İK: kişi sayfası ve işten çıkış
- Şirket › İK ve bordro › Personel: bir isme tıklayınca kişi sayfası açılıyor. Sekmeleri işe giriş, özlük dosyası, sözleşme ve ekler, izinler, bordro, tazminat ve uyarılar.
- "İşten çıkış" düğmesi tek ekranda çalışıyor: çıkış tarihini ve gerekçesini alıyor, son ay ücretini, kullanılmamış izin ücretini ve tazminatı (yalnız işverenin feshinde, 1 aylık brüt) hesaplıyor.
- Onaylanınca hepsi bir arada yapılıyor: muhasebe fişi kesiliyor, sözleşme kapanıyor, bekleyen izinler iptal ediliyor, platform erişimi kapanıyor, çıkış emri Evraklar'a gizli olarak kaydediliyor ve bütün dosya tek PDF olarak iniyor.
- Bölge İK sayfasındaki tekrar eden özlük sekmesi ve hokimlik panosundaki "Özlük dosyaları %" satırı kaldırıldı.
- Testler: 4 dil, 1280 ve 400 px, iki sürüm, 48 kullanıcı; hata yok, taşma yok.

## v115 · 24.10.2026 · Şirket › Bütçe ve finansman
- fabriq'in seçimi A oldu: modül, bölgeyi yöneten şirketin içinde Muhasebe'nin altında duruyor. İki sürümde de var. Bölgenin Yönetim › Bütçe ve finans ekranı kaldırıldı; bölge raporu ve asistan artık bütçeyi şirket defterinden okuyor.
- Sekmeler: yıllık bütçe (onay ve revizyon, gelecek yılın taslağı ve onay akışı), birim bütçeleri (her kâr merkezi ve kalem için ödenek, sorumlusu ve kalan tutar), bütçe kontrolü, gelir ve gider tabloları (12 ay, plan ve gerçekleşen, CSV), nakit akışı (6 ay gerçekleşen, 6 ay tahmin, planlı kalemler, asgari nakit uyarısı), banka hesapları.
- Bütçe dışı işlem yapılamaz. Kontrol şu işlemlerde çalışıyor: satınalma açma (açılan alımın tutarı taahhüt olarak ayrılır), gelen fatura onayı, bordro onayı, işten çıkış ödemesi, manuel gider fişi ve banka masrafı. Ödenek yetmeyince işlem durup kayda geçiyor; ödenek aktarımı ya da ek bütçe talebi isteniyor.
- Banka hesaplarında birden çok hesap, canlı bağlantı (simülasyon), ekstre yükleme, otomatik ve elle eşleştirme var. Aynı hesaplar Entegrasyonlar sayfasında da görünüyor.
- Onay makamı: Operatör sürümünde Yönetim kurulu, Hokimlik sürümündeki devlet işletmesinde Bakanlık.

## v116 · 24.10.2026 · İhracat ve kümelenme: ilk paket (fabriq "başla" dedi)
Plan: /mnt/project-files/iqpark/uretilen-degerler/ihracat-kumelenme-guclendirme-plani.md (ilk paket: 1, 2, 4, 6).
- Dış ticaret ve kümeler sayfasına ilk sekme olarak "İhracat panosu" eklendi: bu yıl ihracat ve geçen yılın aynı dönemine göre değişim, yıllık hedef gerçekleşmesi, ihracatçı firma oranı, hedefin gerisinde kalanlar (beklenenin %85'i altı), ihracata hazır firmalar (ihracat yapmıyor ama kümesinde ihracatçı var), Made in Uzbekistan etiketli firma sayısı; birikimli ihracat-hedef grafiği, pazar ve HS kırılımı, kümelere göre ihracat.
- Firma üretim ve ihracat kartı: 12 aylık ihracat çubukları, geçen yıl, yıllık hedef, Made in Uzbekistan durumu, ürün/pazar/sertifika/kümeler. Dış ticaret birimi "Aylık ihracatı bildir" ve "Hedefi ve etiketi düzenle" yapabiliyor; firma aynı kartı kendi portalında (Dış ticaret ve küme sekmesinin başında) görüp aylık beyan veriyor.
- Hokimlik panosunda plan-gerçekleşmenin altına "İhracat ve kümelenme" bölümü: il ihracatı hedefe karşı, bölge bölge tablo, "Panoyu aç" ile bölgenin ihracat panosu (hokim salt okunur). Aylık rapora aynı bölüm ve haftalık brife/yapay zekâ verisine ihracat satırı eklendi.
- Tanıtım turu: Hokimlik sürümünde 3. adım (Dış ticaret uzmanı, ihracat panosu), Operatör sürümünde 3. adım. Turlar 9 ve 7 adım.
- Veri: ihracat tutarları ve hedefler örnek veri (firma başına sabit, ekranda "örnek veri" notu var); yeni şema yok, eksik kayıt ilk açılışta oluşturuluyor.
- Test: 1280 ve 400 px, iki sürüm, dış ticaret, hokim, firma ve operatör hesapları; beyan kaydı, firma kartı, aylık rapor, tur; TR/EN/RU/UZ. Sayfa hatası ve taşma yok.
- Ekran: ekranlar/40-ihracat-panosu.png, 41-firma-ihracat-karti.png, 42-hokimlik-ihracat-kumeler.png, 43-aylik-rapor-ihracat.png

## v117 · 24.10.2026 · İhracat ve kümelenme: ikinci paket
- Dış ticaret sayfasına "Zincir ve eşleştirme" sekmesi: 4 tedarik zinciri (tekstil, gıda işleme, elektrik ekipmanı, yapı malzemesi); firmalar OKED koduna göre halkalara yerleşiyor. Halka yeşil (bölgede var), sarı (ilde başka bölgede var, il içi tedarik), kırmızı kesikli (eksik halka, yerelleştirme fırsatı).
- "Vitrinde duyur": eksik halka hokimlik yatırım vitrininde yeni "Aranan yatırımlar" bölümünde yayımlanıyor ("Bu yatırım için gezi isteyin" formu doldurur); bölge InvestPark'a bağlıysa InvestPark özetindeki yerelleştirme fırsatı satırı da güncelleniyor.
- Tedarikçi ve alıcı eşleştirme: zincirde girdi veren halkadaki en yakın firma öneriliyor (halka başına en çok 3). "Tanıştır" iki firmanın ihracat kartına ve portalına düşüyor; firma "Görüşmek istiyoruz / İlgilenmiyoruz" diyor, birim "Anlaşma oldu" ile kapatıyor.
- İhracat panosunda destek planı: hedefin gerisinde ve ihracata hazır firmalara "Destek planla" (fuar, alıcı heyeti, belgelendirme, ihracat kredisi ve sigortası, menşe ve Made in Uzbekistan, pazar araştırması; termin ve not). Açık destek KPI'ı, destek tablosu, "Sonuçlandır". Firma desteği kartında ve portalında görüyor.
- Hokimlik gündemine, ihracat hedefinin gerisinde kalan firma oranı en yüksek bölge için tek madde; talimat mevcut hokimlik talimatı akışıyla veriliyor. Brif ve yapay zekâ verisine açık destek ve tanıştırma sayıları eklendi.
- Mesafe parsel planından hesaplanıyor (plan birimi ≈ 1,7 m). Bütün veriler örnek.
- Test: 1280 ve 400 px, dış ticaret, hokim, firma, operatör hesapları; destek planlama, tanıştırma, vitrinde duyurma; TR/EN/RU/UZ çeviriler eklendi. Sayfa hatası ve taşma yok.
- Ekran: ekranlar/44-zincir-eslestirme.png, 45-ihracat-destek-plani.png, 46-vitrin-aranan-yatirimlar.png

## v118 · 26.10.2026 · Rakiplerden gelen 14 değer ve yeni Sıfır atık modülü (fabriq "Hepsini koy", "Evet yeni modül olarak koy")
Kaynak: rakip önerileri belgesi (claude.ai/artifact/NeMvTNZnku4a6eFmVzniDt).
- Yeni modül "Sıfır atık" (Hizmet ve finans; çevre uzmanı, bölge müdürü, operatör): pano (toplam atık, geri kazanım oranı, tehlikeli atıkta geri kazanım ve ulusal %20 hedefi, borsa ile hammaddeye dönen, karnesi olan firma), atık beyanları (firma girer, çevre uzmanı doğrular ya da iade eder), atık ve yan ürün borsası (platform aynı türde veren ve arayanı eşleştirir; istek önce isimsiz, kabul edilince tanıştırma, "Anlaşma oldu"), sıfır atık karnesi (Belgesiz / Temel / Gümüş / Altın / Platin; eşikler %50/%70/%90 ve bölge değiştirebilir; "Karneyi ver" karar no ve 1 yıl geçerlilik), toplama noktaları ve lisanslı geri kazanım firmaları. Firma portalında "Sıfır atık": karnem, ekibim (sorumlu, ekip, kutular, eğitim), aylık beyan, borsa ilanı ve gelen isimsiz istekler. Türkiye'deki Sıfır Atık Belgesi örnek alındı; ekranda "Özbekistan'da resmî karşılığı yoktur, bölgenin kendi programıdır" notu var.
- Giriş ve ziyaretçi (Operasyon): şu an içeride (tahliye listesi), misafir ve araç izinleri (giriş/çıkış), tır randevuları (saat ve 4 yükleme alanı, süre aşımı uyarısı), kara liste, kapıda plaka sorgulama, giriş ekranı önizlemesi. Firma portalında "Misafir, araç ve tır": misafir davet et (QR kodlu davet, SMS simülasyonu), tır randevusu al.
- İSG ve çalışma izinleri (Operasyon): iş kazası, ramak kala, tehlikeli durum, izinsiz iş kaydı; kök neden ve düzeltici faaliyet; sıcak/yüksekte/elektrikli/kapalı alan çalışma izni (önlemlerin hepsi işaretlenmeden onay yok). Müteahhit kendi izinlerini görüp talep ediyor.
- Yatırımcı adayları (Yatırım ve hukuk): ilgi → görüşme → gezi → başvuru hunisi, not ve sonraki takip, geciken takip uyarısı, kayıp nedeni. Arsa + kredi tek başvuru: yatırımcı ekranında "Kredi de istiyorum" (bankaya gönderim izni zorunlu), kurum masasında banka durumu. Bankalar "Banka A (örnek)" gibi adlandırıldı.
- Tadilat ve yazı talepleri (Firma hizmetleri): tadilat, ek yapı, tabela, kapasite artırımı ve uygunluk yazısı (hedef süreli), eksik belge isteme, yazı no; dijital kılavuz (düzenlenebilir). Firma portalında "Tadilat, yazı ve anket".
- Hizmet karnesi ve anket: 9 hizmetin hedef ve gerçekleşen süresi (tadilat ve yazı süreleri canlı, diğerleri örnek), yıllık memnuniyet anketi (5 soru + tavsiye puanı, NPS). Karne bölge sitesinin ana sayfasında yayımlanıyor.
- Firma enerji kıyası: çalışan başına kWh, sektör ortalaması ve en iyi çeyrek, endeks; yüksek tüketene "Görüşme öner", enerji etüdü talepleri. Firma portalında "Enerji karnem" (6 ay grafik, öneriler, tahmini tasarruf, etüt talebi).
- Kapasite paylaşımı: makine saati, depo, ekipman, fason ilanları; talep, kabul/ret. Kurum ve firma ekranı.
- Mobil uygulama sayfasına firma çalışanları bölümü; harita sayfasına dron uçuşları ve tespitler (izinsiz yapı, ilerleme, ortak alan ihlali, teftişe gönder); dijital altyapıya ve bölge sitesine hava kalitesi (PM2.5/PM10, DSÖ 24 saatlik 15 µg/m³ kılavuzu, simülasyon notu); acil durum sayfasına "Bölgede şu an kimler var"; hokimlik panosuna bölgelere göre sıfır atık tablosu; bölge sitesine "Sıfır atık bölgesi" kutusu.
- Yetki: yeni modüller rol bazında eklendi; kayıtlı eski bölgelerin rol tanımları girişte kendiliğinden tamamlanıyor (şema değişmedi). Menü sayaçları: bekleyen beyan, isimsiz istek, süre aşan tır, onay bekleyen izin, geciken aday, yeni talep, açık anket.
- Bütün sayılar örnek veri.
- Test: 15 yeni sayfa ve bütün sekmeleri 1280 ve 400 px, iki sürüm; beyan, ilan, isimsiz istek, karne verme, tır randevusu, davet, kara liste sorgusu, izin onayı, aday ilerletme, kredi başvurusu, anket, etüt, kapasite talebi, dron uçuşu akışları; TR/EN/RU/UZ (645 yeni çeviri). Sayfa hatası ve taşma yok.
- Ekran: ekranlar/47-sifir-atik-pano.png, 48-atik-borsasi.png, 49-sifir-atik-karnesi.png, 50-firma-sifir-atik.png, 51-tir-randevulari.png, 52-calisma-izinleri.png, 53-yatirimci-adaylari.png, 54-hizmet-karnesi.png, 55-site-hizmet-karnesi.png

## v119 · 26.10.2026 · T1 Satınalma (fabriq "t1 tedarik merkezi planı uygula")
Plan: /mnt/project-files/iqpark/tedarik-efatura-egaranti.md (T1). T2 e-fatura, T3 bölge içi tedarik merkezi, T4 e-garanti yapılmadı.
- Hizmet ve finans › Satınalma ve ihale yeniden kuruldu, dört sekme: Talepler, Teklif toplama, Siparişler, Tedarikçiler. İki sürümde de var.
- Talepler: mühendis, IT, çevre, operasyon ve firma ilişkileri birimleri kendi ekranından talep açıyor (ne, miktar, tahmini tutar, bütçe kalemi, ihtiyaç tarihi, gerekçe) ve yalnız kendi taleplerini görüyor. Bölge müdürü Masam'dan ya da sayfadan onaylıyor; onayda bütçe kontrolü çalışıyor, tutar taahhüt olarak ayrılıyor, ödenek yetmezse işlem duruyor. Ret gerekçeli.
- Teklif toplama: onaylı talepten "Teklif iste" ile sicildeki aynı kategorideki tedarikçiler davet ediliyor (3'ten azsa açık ilan öneriliyor). Teklifte tedarikçi sicilden seçiliyor, teslim süresi giriliyor; kara listedekinden teklif alınmıyor, sicilde olmayan "kayıt başvurusu" olarak ekleniyor. Karşılaştırma tablosu: en düşük, fark %, bütçeye oran, teslim günü, tedarikçi puanı. $50.000 kuralı ve müdür onayı aynen kaldı.
- Siparişler: sonuçlanan alımdan sipariş, kısmi/tam teslim alma (kalite puanı), tedarikçinin e-faturası (soliq.uz simülasyonu, şirketin Gelen faturalar listesine düşüyor), üçlü eşleştirme rozetleri (sipariş, teslim %, fatura tutuyor / fark). Fatura kabulü buradan ya da Şirket › Vergi ve e-faktura'dan; kabulde bütçe taahhüdü kapanıyor, gider kaydı kesiliyor, sipariş kapanıyor. Geciken teslim kırmızı.
- Tedarikçiler: sicil (STIR, kategori, telefon, banka, belgeler), web sitesi kayıt başvurularını sicile alma, kara liste (gerekçeli), puan (zamanında teslim %60 + kalite %40), sipariş tutarı.
- Menü sayacı: müdüre onay bekleyen talep ve alım, satınalmacıya teklif bekleyen talep ve geciken teslim. Üstte 5 gösterge.
- Bütün tedarikçi ve talepler örnek veri. TR/EN/RU/UZ çeviriler eklendi.
- Test: mühendis talep → müdür onayı (bütçe taahhüdü) → teklif isteme → 4 teklif (biri kara liste, reddedildi; biri yeni tedarikçi) → seçim → sipariş → teslim → e-faktura → müdür kabulü (kapandı) akışı uçtan uca; sıkışık bütçe kaleminde engel ekranı çıktı. 4 dil, 1280 ve 400 px, iki sürüm (satinalma, satinalma.merkez, muhendis, mudur.a). Sayfa hatası ve taşma yok.
- Ekran: ekranlar/56-satinalma-talepler.png, 57-teklif-karsilastirma.png, 58-siparis-eslestirme.png, 59-tedarikci-sicili.png

## v120 · 26.10.2026 · İnşaat projeleri: İ1 paketi (fabriq "İ1 yap")
Kaynak: iqpark/insaat-izin-modulu.md. Yalnız İ1 yapıldı; İ2-İ4 ayrı onay bekliyor.
- Yeni sayfa "İnşaat projeleri" (Yatırım ve hukuk; parsel/imar uzmanı, mühendis, yatırım uzmanı, bölge müdürü, operatör). 4 gösterge (aktif, şantiyede, hedef süresi aşan, tamamlanan), Liste (aşama ve "yalnız gecikenler" filtresi), Aşamalara göre (8 sütun), Tamamlananlar, "+ Proje aç".
- İnşaat projesi kartı: parsel, alan, kat, yatırım, müteahhit, proje firması, teknik nazoratçı, planlanan bitiş; Sıradaki iş; 8 adımlı yol haritası (bölge teknik ön onayı, altyapı bağlantı şartları, APZ ve tasarım izni, proje/görüşler/ekspertiza, inspeksiyaya kayıt, şantiye, kabul ve kullanma izni, kadastr/abonelik/üretim). Her adımda tür (bölge onayı / resmi izin / firma), durum, belge no, tarih, hedef süre ve gecikme. Resmi adımlara firma ya da bölge numara ve PDF girer, bölge "Doğrula" ile işaretler (elle giriş; API yok). İnşaat fazları tablosu (104 sayılı karar, faz faz kayıt). Geçmiş.
- Firma portalında "İnşaatım" (firma) ve Yatırım menüsünde "İnşaatım" (yatırımcı): aynı kart, firma yetkisiyle.
- Yatırım sürecindeki boş parsel inşaatı (c.build) kendiliğinden "Yeni yatırım" projesi olur; ön onay ve iskan o ekrandaki kararla işlenir. Eski akışta adı "yapı ruhsatı" olan bölge kararı bu kartta "Bölge teknik ön onayı" olarak görünür.
- Operatör sürümünde adım adları "Kira sözleşmesi" ve "İşletmeci teknik ön onayı"; not: resmi değeri yok.
- Örnek veri: her bölgede 7 genişleme projesi (biri demo firmanın, inspeksiya kaydı aşamasında, 2 fazlı). Bütün numaralar örnek.
- Tedarik paketi (v119) aynı gün yayımlandı; v120 onun üstüne kuruldu.
- Test: proje açma, adım bilgisi girme, onay, faz ekleme, aşama görünümü; parsel uzmanı, firma, yatırımcı, operatör (saha.e); 1280 ve 400 px; TR/EN/RU/UZ (134 yeni çeviri). Sayfa hatası ve taşma yok.
- Ekran: ekranlar/60-insaat-projeleri.png, 61-insaat-asamalar.png, 62-firma-insaatim.png, 63-insaatim-telefon.png

## v121 · 26.10.2026 · T3 Bölge içi tedarik merkezi (fabriq "t3 istiyorum")
- Yeni sayfa Hizmet ve finans › Tedarik merkezi (satınalma, firma ilişkileri, dış ticaret, müdür): pano, bölge pazarı, ortak alım, bölge ihaleleri. Üstte bölge içi ve il içi tedarik oranı, açık pazar ilanı, pazarda anlaşılan iş, ortak alım tasarrufu, bölge satınalmasında bölge firması payı.
- Bölge pazarı: firmalar ürün, hizmet ve fason ilanı veriyor; diğer firmalar teklif istiyor; ilan sahibi "Anlaşıldı" (tutarıyla) ya da reddediyor. Anlaşılan iş bölge içi tedarik oranına ekleniyor.
- Ortak alım: bölge yönetimi açıyor ya da firma öneriyor (yönetim yayına alıyor); firmalar miktarla katılıyor; katılım kapanıyor, anlaşma (tedarikçi, birim fiyat) giriliyor, tasarruf piyasa fiyatına göre hesaplanıyor, katılan firmalara bildirim gidiyor.
- Bölge ihaleleri: T1'deki açık ilanlı satınalmalar firma portalında görünüyor; firma doğrudan teklif veriyor, tedarikçi sicile "bölge firması" olarak giriyor, T1 karşılaştırmasında rozetle işaretleniyor.
- Firma portalında "Tedarik merkezi": pazar (ilanlarım, gelen istekler, bölgedeki ilanlar), ortak alım (katıl, miktar değiştir, öner), bölge ihaleleri (teklif ver/güncelle).
- Hokimlik panosuna "Bölge içi tedarik" tablosu (bölge, il içi, anlaşılan iş, tasarruf, ilan).
- Oranlar ve kayıtlar örnek veri. TR/EN/RU/UZ çeviriler eklendi.
- Test: firma ilan, teklif isteme, ortak alıma katılma ve öneri, ihaleye teklif; satınalmacı öneriyi yayına alma, katılımı kapatma, anlaşma girme; T1 karşılaştırmada rozet; hokim panosu. 4 dil, 1280 ve 400 px, iki sürüm; sayfa hatası ve taşma yok.
- Ekran: ekranlar/60-tedarik-merkezi-pano.png, 61-ortak-alim.png, 62-firma-tedarik-merkezi.png, 63-hokimlik-bolge-ici-tedarik.png

## v122 · 26.10.2026 · OSTİM birimleri: eksik ve kısmen olan 6 birim (fabriq "bu kapsamla başla")
Kaynak: OSTİM OSB hizmet birimleri listesi. Yalnız onaylanan 6 birim yapıldı. v121 (T3) üstüne kuruldu.
- Yeni roller ve demo hesapları: Enerji müdürlüğü uzmanı (enerji, enerji.e), İşyeri ruhsatı uzmanı (ruhsat, ruhsat.e), Yeşil dönüşüm uzmanı (yesil, yesil.e), Dijital dönüşüm uzmanı (dijital, dijital.e). Basın (basin) ve İstihdam (istihdam) rolleri zaten vardı; onlara yeni sayfa eklendi. Eski kayıtlara rol tanımları girişte eklenir.
- Enerji müdürlüğü (Hizmet ve finans): özet (elektrik, gaz, su, GES, süren kesinti; 6 aylık grafik), kesintiler (planlı kesinti girişi ve firmalara duyuru; arıza kesintileri açık arıza kayıtlarından gelir; 90 günlük süre göstergeleri), tarifeler (alış/satış, öneri → müdür onayı → yürürlük, geçmiş). Sayaçlar ve firma enerji kıyası bu rolün menüsünde.
- İşyeri ruhsatları (Firma hizmetleri) ve firma portalında Ruhsatım: başvuru → belge kontrolü (7 belge; çevre izni yalnız yüksek riskli faaliyette) → yerinde inceleme → müdür onayı → ruhsat no. Eksik belgede firma "Eksikleri tamamladım" der. Hedef süre 15 gün. Firma portalındaki "İşyeri açma ve çalışma ruhsatı" kartı artık genel talep yerine bu başvuruyu açar. Operatör sürümünde belge adı "İşyeri uygunluk belgesi".
- Basın ve halkla ilişkiler (Firma hizmetleri): basın bülteni (taslak → müdür onayı → yayın; yayımlanan bülten duyurulara düşer), etkinlik takvimi (kontenjan, katılım), heyet ziyaretleri.
- Aday havuzu (Firma hizmetleri, İstihdam ofisi rolü): öğrenci, yeni mezun ve deneyimli adaylar; yayındaki ilanlarla bölüm ve tür uyumuna göre eşleştirme; "Firmaya öner" adayı firmanın başvurularına iletir. Staj ve mezun programları zaten İstihdam ofisi ekranında vardı.
- Yeşil dönüşüm ofisi (Hizmet ve finans): karbon (kapsam 1 ve 2), sıfır atık seviyesi, enerji endeksi ve GES tek firma karnesinde; desteğe ihtiyacı olan firmalar filtresi. Karbon takibi zaten vardı; bu ofis onu sıfır atık ve enerjiyle birleştirir.
- Dijital dönüşüm ofisi (Firma hizmetleri): 6 alanda 1-5 dijital olgunluk ölçümü, bölge ortalaması, destek talepleri (yeni → görüşme → çözüm ortağına yönlendirme → tamam).
- Menü sayaçları: ruhsat (uzmana belge/inceleme, müdüre onay), Ruhsatım (eksik belge), basın (müdüre onay bekleyen bülten), dijital (yeni talep), enerji (müdüre tarife önerisi).
- Bütün veriler örnek. TR/EN/RU/UZ: 433 yeni çeviri.
- Test: kesinti girişi ve duyuru, tarife önerisi ve müdür onayı, ruhsat belge kontrolü → inceleme → müdür onayı (ruhsat no), firmanın eksik tamamlaması, katalog kartından başvuru, bülten yazma → onay → duyuruda görünme, etkinlik ve heyet kaydı, aday önerisi (İstihdam ofisi başvurularında görünüyor), aday ekleme, dijital ölçüm ve talep yönlendirme. İki sürüm (A ve E bölgesi hesapları, isletmeci, saha.e), 1280 ve 400 px, 4 dil. Sayfa hatası ve taşma yok.
- Ekran: ekranlar/64-enerji-mudurlugu.png, 65-isyeri-ruhsati-karti.png, 66-ruhsatim.png, 67-basin-halkla-iliskiler.png, 68-aday-havuzu-eslestirme.png, 69-yesil-donusum-karnesi.png, 70-dijital-olgunluk.png

## v123 · 27.10.2026 · Ticari alanlar: K1 + K2 paketleri (fabriq "ikisini de yap... anket ne ya? onu koyma")
Kaynak: iqpark/sarj-atm-kiralik-isletme.md (K1, K2). Memnuniyet anketi fabriq'in isteğiyle konmadı. B1-B2, Ş1-Ş2, G1 yapılmadı, ayrı onay bekliyor.
- Yeni rol ve demo hesapları: Ticari alanlar sorumlusu (ticari, ticari.e). Bölge müdürü ve işletmeci tam yetkili; yatırım, hukuk, finans ve denetçi okur.
- Yeni sayfa Yatırım ve hukuk › Ticari alanlar. Üstte 6 gösterge (alan, doluluk, aylık kira ve gider geliri, geciken tahsilat, değerlendirmedeki başvuru, 90 günde biten sözleşme). Sekmeler: Alanlar, İlan ve başvurular, Sözleşmeler ve kira, Denetim, Sözleşme yenileme, Hizmet rehberi.
- Hizmet noktaları ortak kaydı: her nokta tür, yer, m², liste kirası, alt sayaç, durum (kirada, ilanda, boş, onayda, kapalı). Bu sürümde yalnız "Küçük işletme alanı" türü açık (kantin, büfe, kafe, berber, eczane, kargo, kırtasiye, oto yıkama, banka şubesi, oto servis). Alan kartı: bilgiler, sıradaki iş, kiracı ve sözleşme, başvurular, tahakkuklar, denetimler, geçmiş.
- İlan: boş alan ilana çıkar (aranan faaliyet, en az kira, son tarih, yayın yeri; Hokimlik sürümünde e-auksion lot no). İlan bölge sitesinde ve il yatırım vitrininde "Başvur" düğmesiyle görünür; telefonla gelen başvuruyu sorumlu girer.
- Puanlama (100): kira teklifi 40, fiyat düzeyi 25, deneyim 20, bölgede eksik hizmet 15. "Seç, sözleşme hazırla" → taslak (başlangıç, süre, kira, depozito, ortak gider, elektrik alt sayaç ya da m², çalışma saati, yiyecek işinde fiyat tavanı) → bölge müdürü onayı. Onayda ilan kapanır, diğer başvuranlara SMS, kiracıya Telegram gider.
- Kira: aylık tahakkuk (kira + ortak gider + elektrik), vade ayın 10'u, tahsilat (Click, Payme, banka, kasa), geciken kiracıya hatırlatma. Operatör sürümünde tahakkuk ve tahsilat Şirket › Muhasebe'ye 9010 Kira gelirleri olarak kendiliğinden kaydolur.
- K2 Denetim: hijyen, fiyat listesi ve tavan, çalışma saati, yangın ve elektrik güvenliği, faaliyet uyumu; eksikte süre ve kiracıya Telegram; "Giderildi"; süresi geçen ve 90 günden eski denetim kırmızı.
- K2 Sözleşme yenileme: 90 günde biten sözleşmeler, kiracının denetim ve ödeme geçmişiyle. "Yenile" (yeni süre ve kira, müdür onayı) ya da "Yenilemeden ilana çıkar" (alan bitiş gününden boşalacak şekilde ilana çıkar).
- K2 Hizmet rehberi: faaliyetteki kiracılar (yer, saat, telefon) bölge sitesinin ana sayfasında "Bölgedeki hizmetler" bölümünde; kiracı bazında rehberden çıkarılabilir. Aynı bölümde kiralık alan ilanları.
- Harita: "Ticari alanlar" katmanı (altyapı parsellerinde renkli simgeler, lejant), tıklayınca yan panel ve "Kartı aç".
- Menü sayacı: sorumluya değerlendirmedeki başvuru + süresi geçen eksik, müdüre onay bekleyen sözleşme.
- Bütün işletme, kişi ve tutarlar örnek. TR/EN/RU/UZ: 298 yeni çeviri.
- Test: seçim → taslak → müdür onayı, telefon başvurusu, ilana çıkarma, tahsilat, denetim ve giderildi, yenileme ve yenilemeden ilana çıkarma, harita katmanı, bölge sitesinden başvuru, il vitrini, Operatör sürümü (ticari.e, işletmeci muhasebesi); 4 dil, 1280 ve 400 px. Sayfa hatası ve yatay taşma yok.
- Ekran: ekranlar/71-ticari-alanlar.png, 72-ilan-basvurular.png, 73-kira-tahsilat.png, 74-denetim.png, 75-sozlesme-yenileme.png, 76-harita-ticari-alanlar.png, 77-site-bolgedeki-hizmetler.png, 78-vitrin-kiralik-dukkan.png

## v124 · 27.10.2026 · Bankamatik, şarj ve gelir noktaları: B1 + B2, Ş1 + Ş2, G1 (fabriq "hepsin yap")
Kaynak: iqpark/sarj-atm-kiralik-isletme.md. Üç yeni sayfa Yatırım ve hukuk altında, hepsi v123'teki hizmet noktaları ortak kaydına bağlı. Anket yok.
- Yetki: bölge müdürü ve işletmeci tam; Ticari alanlar sorumlusu üç sayfada yazar; Enerji müdürlüğü uzmanı şarj sayfasında yazar; finans, denetçi (ve ilgili birimler) okur. Eski kayıtlara yetki girişte eklenir.
- B1 Bankamatikler: kart (banka, kart sistemleri, iç/dış, 7/24, nakit yatırma), yer sözleşmesi (kira ya da ücretsiz, bitiş, bankanın sorumlusu). "Çalışmıyor" bildirimi 4 tür (arızalı, para bitti, kart yutuyor, fiş vermiyor); Telegram botu önizlemesi, telefon ya da personel girişi; bildirim bankaya anında iletilir, "Düzeldi" ve "Hatırlat". Banka karnesi: son 90 gün, ortalama çözme süresi, 4 saat hedefinde çözülen yüzdesi.
- B2: maaş günü nakit uyarısı (önümüzdeki 21 gün, maaş ödeyen firmalar, çalışan, tahmini çekim; "Bankalara bildir"); kapsama (bankamatik başına çalışan, hedef en çok 500, gereken yeni bankamatik, bankaya yeni nokta talebi ve sonucu). Hokimlik panosunda bölgelere göre "Hizmet noktaları" tablosu (çalışan bankamatik, bankamatik başına çalışan, boş şarj soketi, ticari alan doluluğu, aylık gelir).
- Ş1 Şarj istasyonları: istasyon ve soketler (AC/DC, kW, bağlantı tipi), işleten (bölge/işletmeci ya da gelir paylaşımlı şarj şirketi), alt sayaç; elle soket durumu; oturumlar (kWh, süre, plaka, filo firması, ücret); 6 aylık enerji grafiği; tarife önerisi → bölge müdürü onayı (Enerji müdürlüğü › Tarifeler sekmesinde de görünür); arıza bölge istasyonunda iş emri açar, şirket istasyonunda şirkete bildirilir.
- Ş2: canlı bağlantı (OCPP 1.6, demoda simülasyon, son sinyal), Telegram "boş soket" önizlemesi, filo rezervasyonu (çakışma kontrolü, rezerve soket), filo firmalarına aylık toplu fatura, trafo yükü (kurulu güç ve anlık çekiş / şarj payı; %80 aşımında uyarı ve Enerji müdürlüğüne bildirim; yeni istasyon formunda canlı uyarı).
- G1 Gelir noktaları: 12 hazır tür (otopark ve tır parkı, kantar, akaryakıt ve LPG, reklam panosu, baz istasyonu ve çatı, fiber kanal, çatı GES, otomat, kargo dolabı, ortak depo, personel servisi hattı, geçici alan). Gelir şekli sabit kira, kullanım başına ya da ciro payı; kullanım kayıtları, kantarda tartım fişi (brüt, dara, net), ciro beyanı. "Diğer": bölge yönetimi kendi türünü açar (ad, gelir şekli, birim, en çok 3 serbest alan); yeni tür hemen listede, haritada ve gelirde görünür.
- Harita: katman adı artık "Hizmet noktaları"; bankamatik, şarj ve gelir noktaları da renkli simgelerle, tıklayınca yan panel ve "Sayfasını aç". Altyapı parselleri dolunca simgeler ana yol boyunca dizilir.
- Bölge sitesi "Bölgedeki hizmetler": bankamatikler (durum, 7/24) ve şarj istasyonları (boş soket, tarife).
- Operatör sürümü muhasebesi: bankamatik yer kirası ve gelir noktaları 9010, şarj geliri 9020 olarak aylık kendiliğinden kaydolur.
- Menü sayaçları: açık bankamatik bildirimi; arızalı soket (+ müdüre tarife önerisi); boş gelir noktası.
- Bütün bankalar, firmalar, plakalar ve tutarlar örnek. TR/EN/RU/UZ: yaklaşık 410 yeni çeviri.
- Test: Telegram bildirimi, düzeldi, bankaya iletme, bankamatik ekleme, maaş günü bildirimi, yeni nokta talebi; şarj arızası → iş emri, canlı bağlama, oturum girişi (canlı ücret), filo faturası, tarife önerisi → müdür onayı, Enerji müdürlüğü tarifeler, rezervasyon çakışması; yeni "Diğer" türü ve noktası, kullanım kaydı, tartım fişi, ciro beyanı; harita yan paneli; hokimlik panosu; işletmeci muhasebesi. v123 testleri yeniden geçti. İki sürüm, 1280 ve 400 px, 4 dil. Sayfa hatası ve yatay taşma yok.
- Ekran: ekranlar/79-bankamatik-bildirimler.png, 80-banka-karnesi.png, 81-maas-gunu-kapsama.png, 82-sarj-istasyonlari.png, 83-sarj-oturumlar-filo-fatura.png, 84-sarj-tarifesi.png, 85-trafo-yuku.png, 86-gelir-noktalari.png, 87-gelir-noktasi-turleri-diger.png, 88-harita-hizmet-noktalari.png, 89-kantar-tartim-fisi.png

## v125 · 28.10.2026 · Operatör sürümü tutarlılık düzeltmesi (fabriq: "operatör sürüm altında viloyat yatırım vitrini yazıyor")
- Giriş ekranı: "Viloyat yatırım vitrini" bağlantısı Operatör sürümünde kaldırıldı.
- Ticari alanlar (v123'teki hata): Operatör sürümünde ilan yalnız bölge sitesinde yayımlanır; "Yayın yeri" seçimi, "il vitrini" yazıları ve vitrinden gelen başvuru kaynağı kaldırıldı.
- Yatırımcı adayları: kaynak listesinde "İl yatırım vitrini" yerine "Bölge sitesi"; örnek kayıt da öyle.
- Hizmet süre karnesi ve firmanın Sıfır atık sayfası: "hokimlik panosu / hokimlik ve bakanlık karşılaştırır" cümleleri Operatör sürümünde yok.
- Telegram bildirimleri: "Hokimlik talimatı" olayı ve örnek mesajı Operatör sürümünde gösterilmiyor.
- Bölge türü ayarı: Operatör sürümünde kullanılamayan tür ("Yalnız Hokimlik sürümünde") listelenmiyor; "Bölge türünü platform ekibi değiştirir".
- Yöntem: Operatör sürümünün 26 hesabıyla bütün sayfa ve sekmeler, giriş ekranı, yatırımcı portalı ve E bölgesi sitesi taranıp hokimlik, viloyat, vitrin, bakanlık, e-auksion, direksiyon, devlet sözcükleri arandı (tarama betiği: iqpark/surum-tarama.js). Kalanlar gerçek dünyaya ait ve iki sürümde de doğru: bölgenin bulunduğu il adı, KSZ'nin yasal düzenleyicisi ve e-auksion kirası, bakanlıktan alınan inşaat izinleri, devlet portalları, gelen evrakta hokimlik ve bakanlık yazışmaları.
- Hokimlik sürümü testleri yeniden geçti (ticari alanlar, vitrin, bankamatik/şarj/gelir noktaları).

## v126 · 28.10.2026 · Faturalama geliştirme anahtarı (fabriq: "saha müdürünün faturalama ile alakası ne", "geliştirme esnasında sürümde en yukarda bir yere koy, sonra lisans verirken uygularız")
- Bölge ve saha müdürünün faturalama modülünü açıp kapatma yetkisi kaldırıldı (eski modChip; zaten üst çubukta gizliydi).
- Geliştirme anahtarı: üst çubukta sürüm çipinin hemen yanında "Faturalama açık / kapalı" (kesik çizgili çip). Platform sağlayıcı dışındaki her rolde görünür ve seçili sahada modülü açıp kapatır. Lisans verilirken kaldırılacak; o zaman yalnız platform sağlayıcı açar (OSB kurulumları sayfasındaki anahtar aynen duruyor).
- Kodda `devBillChip()`, açıklama yorumuyla.
- Test: Operatör sürümü Lola Ergasheva (1280 px) ve Nodir Xolmatov (400 px), Hokimlik sürümünde bölge müdürü (1280 px): çip görünüyor, tıklayınca kapalı → açık. Sayfa hatası ve yatay taşma yok.

## v127 · 28.10.2026 · Giriş ekranından "Yatırımcı portalı" kaldırıldı (fabriq: "sanayi bölgesi yönetim portalı ya")
- Giriş ve kullanıcı seçimi ekranının altındaki "Yatırımcı portalı" bağlantısı iki sürümde de kaldırıldı. Giriş ekranı yönetim portalıdır.
- Altta Operatör sürümünde yalnız "Sürüm değiştir"; Hokimlik sürümünde "Viloyat yatırım vitrini · Sürüm değiştir" kaldı.
- Test: iki sürüm, 1280 ve 400 px; giriş ve v126 faturalama anahtarı çalışıyor, sayfa hatası ve taşma yok.

## v128 · 28.10.2026 · Giriş ekranından "Viloyat yatırım vitrini" de kaldırıldı (fabriq: "yine viloyat yatırım vitrini demişsin")
- Giriş ekranı yönetim portalıdır; altta iki sürümde de yalnız "Sürüm değiştir" var. Vitrin sayfası platformda duruyor, yalnız girişteki bağlantısı kaldırıldı.

## v129 · 08.11.2026 · Yatırım vitrini: bölge türüne göre ayrıcalıklar, V1 + V2 (fabriq "v1 ve v2 uygula")
Kaynak: Invest in Balıkesir "OSB'de yatırım yapmanın avantajları" kıyası (26.10.2026). Yalnız Hokimlik sürümündeki il yatırım vitrini değişti; Operatör sürümüne dokunulmadı.
- V1: "Neden bu il" bölümünün altına yeni "Bölge türüne göre ayrıcalıklar" bölümü geldi. İldeki bölgeler türlerine göre kartlarda toplanıyor (demoda EIZ, KSZ, Gençlik bölgesi). Her kartta vergi, gümrük, süre, arsa, altyapı ve yasal dayanak var. EIZ türlerinde süre, yatırım tutarına göre basamak tablosu: 0,3–3 mln USD 3 yıl, 3–5 mln 5 yıl, 5–10 mln 7 yıl, 10 mln ve üstü 10 yıl. Altta "Özet bilgidir, kesin koşullar mevzuata göre" notu yer alıyor.
- V2: Her boş parsel kartında o bölge türünde geçerli ayrıcalık etiketleri gösteriliyor (ör. Vergi muafiyeti, Gümrük muafiyeti, 3–10 yıl). "Ayrıcalıklar" bağlantısı V1 bölümüne kaydırıyor.
- "Neden bu il"in ilk maddesi "ayrıntılar aşağıda" diye V1'e işaret ediyor.
- Veriler kodda VIT_PRIV sabitinde tutuluyor. Oranlar ve süreler genel bilgiye dayanıyor; lex.uz ve invest.gov.uz'den doğrulanmalı.
- TR/EN/RU/UZ: 40 yeni çeviri.
- Test: Hokimlik sürümü vitrini, 1280 ve 400 px, TR/UZ/RU; bağlantı kaydırması. Sayfa hatası ve yatay taşma yok.
- Ekran: ekranlar/90-vitrin-bolge-ayricaliklari.png, 91-vitrin-parsel-ayricalik.png

## v130 · 08.11.2026 · T2 E-faktura operatörü ve 1C (fabriq "uygula")
- Şirket › Vergi ve e-faktura'ya dört yeni sekme (kalabalıkta "Diğer" menüsünde): Operatör ve E-IMZO, E-ishonchnoma, E-TTN, 1C aktarımı. İki sürümde de, şirket muhasebecisi ve bölge muhasebecisi hesaplarında.
- Operatör ve E-IMZO: operatör seçimi (Didox, Faktura.uz, my.soliq.uz doğrudan), maskeli API anahtarı, bağlantı testi, saatlik otomatik eşitleme, imza yetkilisinin E-IMZO anahtarı ve süre uyarısı (30 gün), "Şimdi eşitle" ve eşitleme günlüğü. Eşitleme: gönderilmiş faturaların durumu, teslim alınmış T1 siparişlerinin e-faturası (Gelen faturalar'a, siparişe bağlı), yoldaki siparişler için e-TTN.
- E-ishonchnoma: mal teslim alacak çalışana vekâletname (siparişe bağlı ya da serbest), E-IMZO ile imza, sipariş tamamen teslim alınınca "kullanıldı", süresi geçince "süresi doldu".
- E-TTN: tedarikçinin elektronik irsaliyesi; kapıda "Teslim alındı" deyince bağlı T1 siparişi de teslim olarak işleniyor, e-fatura bekleniyor. Reddetme var.
- 1C aktarımı: yöntem (1C HTTP servisi, dosya, kapalı), aktarım bekleyen ve aktarılan fiş, cari kart sayısı, "Şimdi aktar", 1C dosyası (CSV: fiş, tarih, açıklama, kâr merkezi, hesap, borç, alacak). Hesap planı aynı (NAS).
- Bütün bağlantılar simülasyon; operatör listesi ve API koşulları canlıdan önce operatörle teyit edilmeli. TR/EN/RU/UZ çeviriler eklendi.
- Test: eşitleme, e-TTN kabulü (siparişi teslime çevirdi), vekâletname oluşturma ve imza, 1C aktarımı; 4 dil, 1280 ve 400 px, iki sürüm. Sayfa hatası ve taşma yok.
- Ekran: ekranlar/64-efaktura-operator.png, 65-e-ttn.png, 66-e-ishonchnoma.png, 67-1c-aktarimi.png

## v131 · 08.11.2026 · İnşaat projeleri İ2 ve "yapı ruhsatı" adının düzeltilmesi (fabriq "yap")
Kaynak: iqpark/insaat-izin-modulu.md. İ3 (hokimlik) ve İ4 (bakanlık API) ayrı onay bekliyor.
- Bölge teknik ön onayı: firma (ya da bölge firma adına) kullanım türü, kapalı alan, taban alanı, mevcut yapılar, yükseklik, çekme mesafesi, yeşil alan, otopark, yangın yolu ve vaziyet planını girer. Form bölge imar değerlerine (TAKS 0,6, yükseklik 24 m, çekme 5 m, yeşil %10, 100 m²'ye 1 otopark) göre her kuralı ✓/✗ gösterir. Parsel / imar uzmanı sağlanmayan kural varken onay veremez; "Düzeltme iste" gerekçeli. Onay e-imzalı, no ÖO.
- Altyapı bağlantı şartları: firma elektrik kW, su, gaz, atıksu, fiber talebi girer; talep bölge şebekesinin kalan kapasitesiyle çubuklarla karşılaştırılır. Altyapı mühendisi bağlantı noktalarını yazarak şartları verir (no TŞ); kapasite yetmezse çözüm notu zorunlu.
- Şantiye günlüğü (firma, müteahhit, bölge) ve bölge saha denetimi (uygun / uygunsuzluk, firma "Giderildi" ile kapatır); 7 günden eski günlükte uyarı.
- Projeye bağlı izinler: karttan kazı izni, İSG çalışma izni ve malzeme tırı randevusu açılır; kendi ekranlarında onaylanır, kartta durumları görünür.
- Müteahhit hesabında "Şantiyelerim": müteahhidi olduğu projeler. Saha ekibi (field) İnşaat projelerini görür, denetim girer.
- Kararı yalnız ilgili birim verir: ön onay parsel / imar uzmanı, bağlantı şartları altyapı mühendisi; müdür ve işletmeci ikisini de.
- "Yapı ruhsatı" düzeltmesi: Yatırım sürecim ekranında, yerleşim aşamalarında, onay akışında, bölge sitesindeki İmar biriminde ve hizmet karnesinde bölgenin kararı artık "Bölge teknik ön onayı" (hedef 10 gün, no ÖO). Firma belge listesindeki resmi "Yapı ruhsatı" belge türü olduğu gibi kaldı; iskan adı değişmedi.
- Test: ön onay (düzeltme ve onay), bağlantı talebi ve kapasite aşımı, günlük, denetim ve giderildi, kazı/çalışma izni; parsel uzmanı, mühendis, firma, müteahhit, yatırımcı, operatör (saha.e); 1280 ve 400 px; TR/EN (143 yeni çeviri, RU/UZ dahil). Sayfa hatası ve taşma yok.
- Ekran: ekranlar/92-on-onay-kontrol.png, 93-santiye-ve-izinler.png

## v132 · 08.11.2026 · Dış ticaret danışmanlığı: D1 + D3 + D4 (+ D6 tablosu) (fabriq "uygula")
Kaynak: iqpark/dis-ticaret-istihbarat-onerisi.md (OSBÜK DTİM kılavuzundan uyarlama; Özbekistan'da OSBÜK benzeri yapı yok, ekranda OSBÜK/DTİM adı geçmez). D2, D5, D7–D9 ayrı onay bekliyor.
- Dış ticaret sayfasına üçüncü sekme "Danışmanlık talepleri": 7 hizmetlik katalog (hedef pazar 5 iş günü, hedef müşteri 3, uçtan uca ihracat danışmanlığı 60, ithal girdi pazar 5, ithal girdi tedarikçi 3, teknik istihbarat 5, uluslararası ihale 3). Akış: firma talep eder (ya da birim firma adına açar) → "İşe al" (ücretliyse ödeme alındı onayı) → teslim tarihi iş günüyle sayılır, geçen kırmızı → "Raporu teslim et" (özet + dosya adı, demoda örnek) → firma portalında rapor ve "Değerlendir" (1–5).
- Hizmet bedelleri: bölge her hizmete USD bedel koyar, 0 = ücretsiz (varsayılan; ilk aylarda ücretsiz pilot önerisi).
- D3 6 ay takibi: rapor tesliminden 182 gün sonra "6 ay takibi geldi"; firma ya da birim "görüşüldü mü / ihracat (ithalatta alım) oldu mu / tutar" girer, talep "Sonuç alındı" olur. KPI: danışmanlık sonrası ihracat, ortalama puan; ihracat panosuna da KPI eklendi.
- D4 Firma segmentleri (ihracat panosu, destek planının üstünde): hiç ihracat yapmamış / yeni ihracatçı / ihracatı kesilmiş (geçen yıl var, son 3 ay yok) / düzenli. Her gruba önerilen hizmet ve "Hizmet öner" (firmanın portalına "Kabul et / İstemiyoruz"). Firma kartında segment rozeti.
- D6 Aylık danışmanlık tablosu: son 6 ay gelen talep, birim önerisi, teslim edilen rapor, zamanında, ortalama süre (iş günü), 6 ay sonucu alınan.
- Hokimlik: yapay zekâ verisine ve brif satırına açık danışmanlık talebi ve danışmanlık sonrası ihracat; aylık raporun ihracat paragrafına aynı iki değer.
- Örnek veri: 7 örnek talep; bazı ihracatçıların son 4 ayı sıfırlandı (kesik), bazılarının geçen yılı sıfır (yeni). İlk açılışta bir kez oluşur.
- TR/EN/RU/UZ: 120 yeni çeviri (örnek talep notları Türkçe kaldı).
- Test: dış ticaret uzmanı (işe al, rapor, bedel, 6. ay sonucu, hizmet öner), firma (talep et), hokim panosu; 1280 ve 400 px, 4 dil. Sayfa hatası ve yatay taşma yok.
- Ekran: ekranlar/94-danismanlik-talepleri.png, 95-firma-segmentleri.png, 96-firma-danismanlik.png

## v133
08.11.2026 · T4 Banka teminat mektupları (fabriq "uygula"; tür: banka teminat mektubu). Canlı sürüm 1794158727-d855.
- Yeni sayfa "Teminat mektupları" (Hizmet ve finans; finans, bölge müdürü, satınalma, hukuk): sicil (tür, veren, banka, mektup no, tutar, geçerlilik, bağlı iş, durum), Bankadan doğrula / Reddet, 30 gün içinde bitenler için Uzatma iste, İade et, Nakde çevir (gerekçeli, müdür yetkisi). Sekmeler: Teminatlar, Süresi yaklaşanlar, Eksik teminatlar, Kurallar.
- Türler: ihale (geçici %3), kesin (%6), avans, kira, yatırım yükümlülüğü. Eksik teminatlar $50.000 ve üstü alımlardan (teklif verenler, kazanan) otomatik çıkar.
- Satınalma bağlantısı: limit üstü alımda kazananın geçerli kesin teminatı yoksa "Sipariş ver" önce uyarır.
- Firma portalı "Teminatlarım": mektup gönderme, uzatma istendiğinde uyarı; bildirimler portala düşer.
- Banka bağlantısı simülasyon. Operatör sürümünde devlet ifadesi yok. TR/EN/RU/UZ 100 çeviri.
- Test: finans, mudur.a, satinalma, firma, finans.e, firma.e, hukuk.merkez; 1280 ve 400 px, 4 dil. Sayfa hatası ve yatay taşma yok.
- Blok: t4-teminat-blok.js · Ekran: ekranlar/97-firma-teminatlarim.png, 98-teminat-mektuplari.png, 99-eksik-teminat.png

## v134 · 08.11.2026 · Dış ticaret danışmanlığı 2: D2, D5, D7, D8, D9 (fabriq "uygula")
Kaynak: iqpark/dis-ticaret-istihbarat-onerisi.md. Hepsi Dış ticaret › Danışmanlık talepleri sekmesinde; firma tarafı "Dış ticaret ve küme" sekmesinde.
- D2 Hedef pazar puanlama: GTİP seçilir, 16 ülke beş ölçütle (pazar büyüklüğü, 3 yıl büyüme, Özbekistan payı, yakınlık, gümrük vergisi) 0–100 puanlanır; ağırlıklar 0–5. "Rapora aktar" ilk 5 ülkeyi çalışılan hedef pazar talebine yazar; rapor teslim formu puanlamayla dolu açılır. Veri örnek (gerçekte ITC Trade Map / UN Comtrade).
- D5 İthal girdiler ve ithal ikamesi: 7 girdi (granül, boya, rulman, elektronik kart, karton, çelik sac, fermuar), OKED koduna göre kullanan ve üreten firmalar, yıllık ithalat (örnek). "Tedarikçi araştırması öner" firmaya öneri düşürür; bölgede üreten yoksa "Aranan yatırım olarak duyur" (zincirdeki eksik halkalarla aynı listeye).
- D7 Sektör bülteni: uzman haber yazar, GTİP faslına göre ilgili firmaların portalına (Telegram iletimi simülasyon) gider; önümüzdeki 60 günün fuar ve heyetleri listelenir. 2 örnek haber.
- D8 Başarı hikâyeleri: ihracatla sonuçlanan danışmanlıktan hikâye yazılır, firma portalında "Yayımlanmasına onay veriyorum" olmadan hiçbir yerde görünmez; onaylı hikâyeler bölge sitesinde, Hokimlik sürümünde ayrıca il yatırım vitrininde.
- D9 Uluslararası ihale ilanları: 8 örnek ilan GTİP faslına göre firmalarla eşleşir, "Uygun firmalara ilet"; firma "İlgileniyorum / İlgilenmiyorum". Gerçekte ihale veri tabanı aboneliği gerekir.
- Düzeltme (v132): "Firma adına talep aç" firma seçiminde kimlik karşılaştırması.
- TR/EN/RU/UZ: yaklaşık 125 yeni çeviri.
- Test: dış ticaret uzmanı (puanlama, rapora aktarma, ithal girdi önerisi ve duyuru, ihale iletme, bülten, hikâye), firma (hikâye onayı, ihale ilgisi), hokim panosu, bölge müdürü › bölge sitesi; Operatör sürümünde disticaret.e (devlet ifadesi yok). 1280 ve 400 px, 4 dil; sayfa hatası ve taşma yok.
- Ekran: ekranlar/100-dis-ticaret-puanlama-ithal-ihale.png, 101-firma-haber-ihale-hikaye.png, 102-site-basari-hikayeleri.png

## v135 · 08.11.2026 · İnşaat projeleri: belge kontrol listesi, katılımcı lisansları, bölge kabul muayenesi, uygunsuzluğa 30 gün süre (fabriq "yap uygula")
Kaynak: iqpark/osbuk-imar-ruhsat-formlari.md (OSBÜK imar/ruhsat örnek formlarından uyarlama; Özbekistan'da OSBÜK benzeri yapı yok, ekranda OSBÜK adı geçmez). R3 (tevhit/ifraz, yeniden yapım, hizmet bedeli) ayrı onay bekliyor.
- Belge kontrol listesi (proje kartı): APZ, proje/ekspertiza, inspeksiya kaydı, kabul ve kadastr/üretim adımları için 25 belge (ör. loyiha-smeta, FVV/SES/çevre görüşü, laboratuvar, texnik nazorat ve mualliflik nazorati sözleşmeleri, PPR/POS, kabul akti, as-built). Firma yükler, bölge "Kontrol et" ile uygun ya da "eksik / hatalı" (gerekçeli, firmaya bildirim). ÖO, TŞ, ekspertiza ve kabul muayenesi platformdan kendiliğinden işaretlenir. Yol haritasında adım başına "Belgeler 4/6" rozeti.
- Katılımcılar: proje firması, müteahhit, teknik nazoratçı, müellif denetimi için lisans/sertifika no, geçerlilik bitişi, sözleşme no ve tarihi. Durum: geçerli / 60 gün içinde doluyor / süresi doldu / lisans ya da sözleşme yok. Firma ve bölge düzenler.
- Bölge kabul muayenesi: 12 madde (yol, çevre düzeni, otopark, yangın yolu ve hidrant, elektrik, su/atıksu, yağmur suyu, gaz, moloz, ortak alan hasarı, tabela, ön onaydaki projeye uygunluk), uygun / uygun değil / kapsam dışı; e-imzalı rapor (no BK). Hepsi uygunsa kabul adımına "Bölge kabulü verildi" düşer; değilse eksikler 30 gün süreli uygunsuzluk olarak açılır. Operatör sürümünde metin işletmeci kabulü. Yatırım sürecinden gelen (senkron) projelerde kabul iskân kararıyla kalır.
- 30 gün süre: saha denetimindeki her uygunsuzluğa son tarih ve geri sayım (7 gün kala sarı, geçince kırmızı). Firma "Giderdim" der, bölge "Kontrol et, kapat"; bölge süreyi gerekçeyle uzatabilir. Süre dolunca Hokimlik sürümünde "Bildir" (inspeksiya ve hokimliğe; kayıt insS(z).esc listesinde, hokimlik panosu İ3'te kullanılabilir), Operatör sürümünde "İhtar gönder" (kira sözleşmesine göre).
- İnşaat projeleri listesinde "Dikkat isteyenler" kutusu: süresi dolan uygunsuzluk, eksik/süresi dolmuş lisans, firmadan istenen eksik belge.
- Örnek veri: belgeler ve lisanslar mevcut adımlara göre; bir lisans süresi dolmuş, biri 35 gün içinde doluyor; bir şantiyede 36 gün önce açılmış, süresi dolmuş uygunsuzluk. Bütün numaralar örnek.
- TR/EN/RU/UZ: 147 yeni çeviri.
- Test: parsel uzmanı (muayene eksikli ve tekrar uygun, belge kontrol, bildir, lisans düzenleme), firma (belge yükleme), mühendis, saha ekibi, müteahhit, yatırımcı, müdür; Operatör sürümü (saha.e, firma.e: hokimlik kelimesi yok); 1280 ve 400 px; 4 dil. Sayfa hatası ve yatay taşma yok.
- Ekran: ekranlar/97-belge-lisans.png, 98-kabul-muayenesi.png, 99-dikkat-isteyenler.png

## v136 · 08.11.2026 · İnşaat projeleri İ3: hokimlik panosu, talimat, aylık rapor, inspeksiya hesabı (fabriq "ekle")
Canlı sürüm 1794159393-f6e5, v135 (1794159021-5d4a) üzerine kuruldu. Yalnız Hokimlik sürümü; Operatör sürümünde değişiklik yok (sürüm taraması temiz).
- Hokimlik panosu › "İnşaat projeleri" bölümü (yıllık planın altında): ildeki proje sayısı, şantiyede, 30 günden uzun takılan, bu yıl üretime geçebilecek yatırım ve yıllık yatırım planı açığına oranı; bölgelere göre aşama dağılımı (bölge onayı, resmi izin, şantiye, kabul), takılan ve bekleyen yatırım.
- Takılan projeler listesi: adımda 30 günden uzun bekleyen ya da şantiye bitişini 30 günden fazla geçen proje. "Talimat ver" mevcut v101 talimat döngüsünü kullanır (bölge müdürünün masasına düşer, yanıt "Verilen talimatlar"da).
- v135'in "Inspeksiya ve hokimliğe bildir" kayıtları (insS(z).esc) panoda "Bölgenin bildirdiği giderilmeyen uygunsuzluklar" olarak görünür.
- Aylık rapora "İnşaat projeleri" bölümü (özet satırı, bölge tablosu, takılan ilk 6 proje).
- Yeni rol inspek "İnşaat inspeksiyası denetçisi", demo hesap inspeksiya / Otabek Zokirov (Kurumsal giriş › Entegre kurumlar). Sayfa inspsite "Şantiye denetimi": aktif şantiyeler, kayıtsız şantiye uyarıları (kayıt tamamlanmadan günlükte iş ya da ilerleme), bölgeden gelen bildirimler, tutanaklarım. Proje kartı salt okunur; yalnız denetim tutanağı ekler (uygun / uygunsuzluk / çalışma durduruldu, giderme süresi), tutanak firmaya bildirim olarak gider.
- Demo verisi: Bölge A'da kayıtsız çalışma örneği, B'de 41 gün gecikmiş şantiye, C'de 38 gündür bekleyen APZ.

## v137 · 08.11.2026 · Bölgedeki üyeler ve tesisler: P1, P5, P2b, P6, P2, P3, P4 (fabriq "hepsni koy", karar: "7 paketin hepsi")
Canlı sürüm 1794159571-ae8b. Öneri: uye-tesis-turleri.md.
- P1 Üye türü ve tesis kaydı: yeni sayfa "Üyeler ve tesisler" (Yatırım ve hukuk). Dört grup (Üretim işletmeleri, Sosyal tesis işletmeleri, Eğitim kurumları, Teknoloji üreten tesisler) + bağlı kurumlar (kamu şubesi, vakıf, iştirak); alt tür, hukuki ilişki (tahsis sahibi / kiracı / bölgenin kendi tesisi). Tesisler sicili, "Gruplar ve modüller" kural tablosu. Firma portalı gruba göre daralır (okul, sosyal tesis ihracat/teşvik görmez); sosyal tesis ve eğitim kurumları üretim göstergelerine girmez. Hokimlik panosunda "Bölgelerdeki üyeler".
- P5 Üye içi roller: "Üye yöneticisi" (eski Firma yetkilisi) ve "Üye çalışanı"; portalda "Kullanıcılarım" (kullanıcı aç, yetki işaretle: misafir, rezervasyon, salon talebi).
- P2b Kongre ve konferans merkezi: ayrı bölüm ve rol (Kongre ve etkinlik sorumlusu). Takvim, talepler ve rezervasyonlar (çakışma kontrolü, üye indirimi, yan hizmet), etkinlikler ve QR katılımcı kaydı, salonlar ve fiyatlar, doluluk ve gelir. Üye portalında "Salon ve etkinlik".
- P6 Dış ticaret ve Kümelenme: aynı menü başlığı altında iki ayrı modül; küme sekmeleri Dış ticaret'ten Kümelenme'ye taşındı, "Bölge dışından üyeler" eklendi, rol Küme koordinatörü; Ayarlar'da modül anahtarları.
- P2 Ortak tesisler: spor salonu, futbol sahası rezervasyonu, kreş (kapasite, bekleme listesi), yemekhane aboneliği ve menü, gelir. Portalda "Ortak tesisler ve kreş". Rol Sosyal tesisler sorumlusu.
- P3 Eğitim ve sanayi: okul–firma staj/dual/mezun yerleştirme, ortak proje ve lab hizmeti; okul portalı "Okulum ve stajlar"; firmalar İşe alım sayfasında okul önerilerini kabul/ret eder.
- P4 Bölge içi teknopark: teknopark yönetimi portalı "Teknoparkım" (kiracılar, kira ve ortak gider, kuluçka, aylık Ar-Ge raporu), kiracı "Ar-Ge bildirimim", bölge tarafında "Bölge içinde teknopark".
- Demo hesaplar (parola Demo2026!): firma.calisan, teknopark, tp.firma, okul, saglik, kongre, sosyal, kume; Operatör sürümünde akademi.e, kongre.e, sosyal.e.
- TR/EN/RU/UZ 347 çeviri.
- Test: iki sürümde 17 hesap, bütün izinli sayfalar; 400 px. Sayfa hatası yok; yeni yatay taşma yok (Entegrasyonlar'daki taşma önceden var).
- Blok: uye-blok.js · Ekran: ekranlar/103-uyeler-ve-tesisler.png … 108-kumelenme.png

## v138 · 09.11.2026 · Hokimlik sürümü arşive alındı; platform yalnız Operatör sürümü (fabriq "hokimlik sürümünü arşive al", "hokimlikle ilgili ekran menü ne varsa operatörden çıkar, girişleri değiştir")
Canlı sürüm 1794211681-51c3, v137 (1794159571-ae8b) üzerine kuruldu.
- Arşiv: v137'nin tam kopyası (iki sürüm birlikte) .arsiv/iqpark-hokimlik-surumu-v137.html. Geri bağlamak için o dosya yayımlanır ya da kodda `let EDITION = 'op'` satırı `null` yapılıp OP_HIDE_Z boşaltılır; Hokimlik kodu ana dosyada duruyor ama hiçbir yerden açılmıyor.
- Giriş: "Hangi sürümü açalım?" ekranı, üst çubuktaki sürüm etiketi ve iki girişteki "Sürüm değiştir" bağlantısı kalktı. Hokimlik, bakanlık ve A–D bölgelerinin hesapları giremez ("Bu hesap bu platformda tanımlı değil"); #mudur.a gibi kısayollar da açılmaz. #site artık Teknopark Saha 1'in sitesini açar.
- Bölgeler: Hokimlik demosunun A–D bölgeleri Operatör sürümünde hiçbir listede görünmez (OP_HIDE_Z). Entegre kurumlar ve platform ekibi Teknopark Saha 1'de açılır.
- Operatör ekranlarındaki Hokimlik izleri: kongre örnek etkinliği "Yatırımcı buluşması" oldu, "Hokimlik toplantısı" etkinlik türü kalktı; evrak örneklerinde "Vilayet Hokimligi" → "Şehir yol idaresi", "Bakanlık" → "Şirket merkezi"; şirketin yönetim modeli "Devlet şirketi işletmeci" → "Özel işletmeci veya geliştirici" ve seçenekler yalnız özel işletmeci ve kamu-özel ortaklığı; kümelenmede "Vitrinde duyur" → "Bölge sitesinde duyur". Kayıtlı demo verisi açılışta aynı şekilde düzeltilir. TR/EN/RU/UZ çeviriler.
- Kalanlar bilerek duruyor (gerçek dünya): il adı (Demo Viloyat 5), bakanlıktan alınan resmi inşaat izinleri, devlet portalları (my.gov.uz), bölge türleri tablosundaki yasal düzenleyiciler, "Demo Devlet Üniversitesi".
- Test: sürüm taraması 31 Operatör hesabı ve bütün izinli sayfalar, "hokim" kelimesi 0; entegre kurum, platform, engellenen hokim/merkez/mudur.a; 400 px giriş taşmasız; sayfa hatası yok.

## v139 · 23.11.2026 · Kompakt, dijital, saydam açılır kutular (fabriq "kullanıcı seçim ekranı kompakt ve dijital, açılabilir kutular saydam", sonra "bütün modüller, adımlar, bölümler")
Canlı sürüm 1795435418-4eea, v138 (1794211681-51c3) üzerine kuruldu. Yalnız Operatör sürümü; yeni özellik yok, görünüm değişikliği.
- Kullanıcı seçimi: birim kutuları saydam, açılır (<details>); kapalıyken kişilerin baş harfleri ve sayı görünür, tek sekmede 8 kişiye kadar açık. Kartlar tek satır (ad, kullanıcı adı mono, görev), ince çerçeveli simgeler, noktalı arka plan. Tanıtım turu şeridi tek satıra indi.
- Evraklar: aylara göre saydam açılır kutular (en yeni ay açık; arama/süzgeçte hepsi açık), üst bölüm KPI'ları tek satır çip, giriş metni tek satır (tıklayınca açılır). Sayfa boyu 6026 → 2596 px.
- Her sayfa: h3 bölüm başlıkları otomatik saydam açılır kutu (ilk üçü açık, durum hatırlanır; `secWrap`), kartlar, tablolar, düğmeler daha sık.
- Test: 76 menü sayfası, 55 bölüm kutusu, sayfa hatası ve yatay taşma yok; 1280 ve 400 px giriş.
- Ekran: ekranlar/109-kullanici-secimi-kompakt.png, 110-pano-acilir-kutular.png

## v141 · 24.11.2026 · Bağ denetimi, açılır paneller, simgeler (fabriq "akışları kontrol et, bağları doğru kur, her modülü kompakt yap, saydam açılabilir kutular, ikonlar, modüller kullanıcılar yapı sağlam olsun")
Canlı sürüm 1795468369-84d1, v140 (1795435440-dd26) üzerine kuruldu. Yeni özellik yok.
- Tarama (bag-tarama.js; dbg kopyasında window.__D ve kabuktaki yönlendirme sayacı gerekir): Operatör sürümünde giren 37 hesap, 525 menü sayfası, 4313 tıklama. Çizim hatası ve taşma 0. Bulunan 7 yanlış bağ: Pano kartları (Aktif firma, Sözleşme geliri, Açık arıza, Açık iş emri, Doluluk, Teşvik riski) ve Parseller › "Haritada" o sayfaya yetkisi olmayan rolde sessizce başka sayfaya düşüyordu. Düzeltme sonrası tarama: 0.
- Düzeltme: `pageOK(k)`; pano kartı ve goBtn yalnız açılabilen sayfaya bağlanır, "Haritada" haritası olmayan rolde görünmez, goPage ve kabuk izinli olmayan sayfada kullanıcıyı bulunduğu sayfada tutar ve uyarır ("Bu sayfa görevinizde açık değil", 4 dil).
- Açılış sayfası: faturalama/karbon kapalıyken finans, sayaç ve çevre uzmanı Evraklar'da açılıyordu; artık Aidat, Enerji, Sıfır atık. Finans rol menüsündeki yinelenen giriş silindi.
- Eğitim merkezi (akademi.e): parsel ve sayacı olmadığı için boş açılan "Aidat ve ödemelerim" ve "Enerji karnem" menüden kalktı.
- Görünüm: başlığı olan panel ve kutular (h4'lü oppanel dahil) başlıktan açılır kapanır, serbest bölümler saydam kutu; simgesi olmayan başlığa sayfanın simgesi gelir; panel, sekme, boş durum ve adım aralıkları sıkılaştı. Eski `cpanel` düzeni korunur, çift ok yok.
- Yapı bulgusu (düzeltilmedi, karar bekliyor): Operatör sürümünde yatırımcı, müteahhit, üye çalışanı, teknopark müdürü, teknopark firması ve küme koordinatörü rollerinin demo hesabı yok; bu yüzden Yatırım sürecim, İnşaatım, Teknoparkım, Ar-Ge bildirimim ve üye çalışanı başlangıç sayfası hiçbir hesapla açılamıyor.
- Son küçük değişiklikten (cpanel çakışması, ek CSS) sonra tam tarama yinelenmedi; saha.e (74 sayfa) ve firma.e (16 sayfa) hatasız.
- Ekran: ekranlar/111-acilis-v141.png, 112-insaat-projeleri-kompakt.png

## v142 · 24.11.2026 · Saha 1'e eksik 6 demo hesabı (fabriq "ekle")
Canlı sürüm 1795468724-44c2, v141 (1795468369-84d1) üzerine kuruldu. Blok: `OP6_ACC`, `op6Migrate` (var olan ortak demo verisine de eklenir, kayıt silmez).
- Hesaplar (parola Demo2026!, giriş › Yatırımcı ve firma; kume.e İşletmeci şirket sekmesinde): yatirimci.e Otabek Rahmonov (yatırımcı; sözleşme onayındaki firmaya bağlı), muteahhit.e Demo Altyapı A.Ş. (müteahhit; kendi kazı izni KZ-102'yi görür), calisan.e Dilnoza Rahimova (üye çalışanı; firma.e'nin firmasına bağlı), teknopark.e Farrux Abdullayev (kuluçka merkezi müdürü), tpfirma.e Aziza Tosheva (kuluçka firması), kume.e Sardor Mirzayev (küme koordinatörü).
- Örnek kayıt: Saha 1'e "Saha 1 Kuluçka Merkezi A.Ş. (örnek)" (D1, en büyük boş parsel tahsis edilir) ve iki kiracısı NurSoft LLC, AgroSense LLC (örnek) eklendi; Teknoparkım ve Ar-Ge bildirimim bununla açılır.
- Tarama: 43 hesap, 571 sayfa, 4483 tıklama; yanlış bağ, çizim hatası, taşma, boş sayfa 0. Açılamayan sayfa kalmadı (Hokimlik sayfaları, kapalı faturalama/karbon ve Operatör'de bilerek gizli hr, zonecards dışında).
- Ekran: ekranlar/113-yatirimci-ve-firma-hesaplari.png, 114-yatirimci-e-yatirim-surecim.png

## v143 · 24.11.2026 · Giriş ekranı sadeleşti (fabriq "giriş ekranı berbat, kompakt sade olmalı, saydam açılabilir kutular")
v142 (1795468724-44c2) üzerine kuruldu. v139'daki renkli kutular, noktalı zemin, çerçeveli panel ve tur şeridi kaldırıldı.
- Tek sütun (760 px), çerçevesiz; sekmeler alt çizgili düz yazı; birim kutuları renksiz, saydam, yalnız küçük renkli nokta. Kişi tek satır: baş harf, ad, görev, kullanıcı adı. Yıldız ve rol simgesi yok.
- Kutular "Sık kullanılanlar"da açık, öteki sekmelerde kapalı gelir (kapalıyken baş harfler ve sayı görünür); aramada hepsi açılır.
- Tanıtım turu şeridi yerine sağ üstte küçük "Tanıtım turu" düğmesi. Telefonda sekmeler tek satırda kayar.
- Ekran: ekranlar/115-giris-sade.png, 116-giris-kapali-kutular.png

## v144 · 28.11.2026 · Simülasyon alanı (fabriq "her kullanıcı simülasyon alanına girip çeşitli verilerle demolar yapar... adımları açıklayan, hataları gösteren, ne yapması gerektiğini söyleyen kutucuklar")
Canlı sürüm 1795855181-e45d, v143 (1795468955-ee5c) üzerine kuruldu. Önizleme (ayrı artifact, Bölge müdürü olarak Simülasyon alanı sayfasında açılır): https://claude.ai/artifact/Gsi6vaqiiyBrZZigDwH2AY. Blok: iqpark/sim-blok.js. Plan: iqpark/egitim-simulasyonu-plani.md.
- Menü: Genel › Simülasyon alanı (Masam'ın altında), bütün rollere açık (`simPerm` her rolün yetkisine `sim: 'rw'` ekler, yalnız tanımsızsa).
- Veri: simülasyona girince ortak demonun kopyası alınır; `dbSave`, `shPush`, `liveApply` simülasyondayken kopyaya yönlenir, kopya yalnız o tarayıcıda (`osb.sim.db.<kullanıcı>`). Ortak demo ve gerçek kayıt değişmez. Veri seçenekleri: Bugünkü demo verisi, Yoğun gün (+5 arıza, +3 onay bekleyen satınalma talebi). "Baştan al" yalnız kendi kopyasını sıfırlar; "Kaldığın yerden devam et".
- Üst şerit: Simülasyon alanı etiketi, Rol listesi (her demo rolüne parolasız geçiş), Senaryolar, Baştan al, Simülasyondan çık. "Demoyu sıfırla" ve "Ortak demo" çipi simülasyonda gizli. Çıkış yap simülasyonu kapatır.
- Kutucuk paneli (masaüstünde sağda sabit, telefonda alttan, küçültülebilir): Bu adımda (rol, menü yolu, Oraya git), Ne yapmalısın, Doğru (ne oldu + Sonraki adım), Hata (yanlış seçimin sonucu + Adımı yeniden dene), Platformun uyarısı (kırmızı toast ve bütçe engeli açıklamasıyla), Neden önemli, İpucu; Adımı yeniden dene / Senaryoyu baştan al; hata sayısı ve bitişte süre. Sıradaki düğme ekranda yanıp söner ve görünür alana kaydırılır.
- 4 senaryo: Arızadan kapanışa (firma.e → operasyon.e → saha1.e → muhendis.e, 5 adım), Misafir ve tır girişi (firma.e → operasyon.e, 4), Boş alana kira teklifi (kiralama, 4; liste fiyatı altı teklif hata), Satınalma talebi ve bütçe kontrolü (muhendis.e → saha.e, 5; bütçe engelini bilerek gösterir).
- Kısayol: #kullanıcı~sim, #kullanıcı~sim~ariza|kapi|kira|butce|yogun.
- TR/EN/RU/UZ çeviriler.
- Test: 4 senaryo uçtan uca ve hatalı yollarıyla (yanlış hizmet, düşük fiyat, bütçe engeli), ortak demo verisi simülasyon öncesi ve sonrası birebir aynı; 4 dil; 400 px taşma yok. Bağ taraması: 43 hesap, 614 sayfa, 4185 tıklama; çizim hatası, yanlış bağ, taşma, boş sayfa 0.
- Ekran: ekranlar/117-simulasyon-alani.png, 118-simulasyon-hata-kutusu.png, 119-simulasyon-sonraki-adim.png

## v146 · 28.11.2026 · Simülasyon alanı: muhasebe, İK, hukuk senaryoları ve yönetici karnesi (canlı 1795883266-8547)
fabriq onayı: "evet" (muhasebe, İK, hukuk senaryoları + yöneticinin kimin hangi senaryoyu geçtiğini göreceği karne). v145 ara yayındı, karne bölümünün yerleşimi düzeltilip v146 yayımlandı.
- Sözleşme yenileme ve imza (hukuk.merkez → saha.e → firma.e → saha.e, 4 adım): 2. adım "beklenen uyarı" adımıdır; firma imzalamadan onaylamaya çalışınca platformun "Firma henüz imzalamadı" uyarısı hata sayılmaz, Doğru kutusunda açıklanır. Gerekçe 15 karakterden kısaysa platformun uyarısı kutucukta açıklanır.
- İşe alım ve izin (muhasebe, 3 adım): personel ekle, yeni kişiye izin aç (başka kişiye açarsa Hata kutusu; bitiş başlangıçtan önceyse platform uyarısı açıklanır), izni onayla.
- Gelen fatura ve bordro (muhasebe, 3 adım): Qalqon Güvenlik faturasını kabul et (reddetme ya da başka tedarikçi Hata), bordroyu onayla ve muhasebeleştir, maaşları öde.
- Motor: adımda `expect` (beklenen platform uyarısı), `pre` (adım öncesi ekran durumu), bağlamda şirket defteri `c.b`.
- Simülasyon karnesi: senaryo bitince sonuç (kişi, demo hesabı, rol, senaryo, kaç kez, en iyi süre, son hata sayısı, tarih) ortak depoda `shared/simkarne` belgesine yazılır; ortak depo yoksa tarayıcıda kalır. Simülasyon verisi yazılmaz. Yalnız yöneticiler görür (platform, super_admin, zone_admin, operator, auditor). Kişi kimliği: izleyicinin claude kimliği (varsa) + demo hesabı; ad olarak demo hesabındaki kişi adı görünür.
- Test: 3 yeni senaryo uçtan uca ve hatalı yollarıyla; eski 4 senaryo yeniden; ortak demo verisi simülasyon öncesi ve sonrası birebir aynı; 4 dil; 400 px taşma yok. Bağ taraması: 43 hesap, 614 sayfa, 4642 tıklama, hata 0.
- Ekran: ekranlar/120-simulasyon-yeni-senaryolar.png, 121-simulasyon-beklenen-uyari.png, 122-simulasyon-karnesi.png

## v147 · 28.11.2026 · Tek Durak Ofis: TD1–TD6 (fabriq "hepsini sırayla yap"; canlı 1795902739-a2fc)
Canlı 1795896928-c30c (kapalı devre asistan sürümü) üzerine kuruldu. Blok: iqpark/td-blok.js ("// Kısayol: #kullanıcı~sim" satırından önce). Kaynak: OSTİM Modeli Özbekistan sunumu s.8 ve s.18.
- TD1 Tek Durak Ofis: firma (mytdo) ve yatırımcı (invtdo) için 14 hizmet kartı, "Sizden beklenenler", Taleplerim; bölge için Tek Durak Ofis masası (tdo: hizmetler, talep kuyruğu, ruhsat takvimi; hedef süre, gecikme, birime hatırlat). Yeni talep türleri ve hedef süreler (TD_SLA).
- TD2 Ruhsat ve izin dosyam (myizin, invizin): bölgenin verdiği belgeler + kurum izinleri, 90 gün önce uyarı, Yeniledim, Yenileme desteği iste, Belge ekle.
- TD3 Parsel düzenleme (pdz): bölme, birleştirme, bitişik boş parselle genişleme, sınır düzeltme; kontroller, mini çizim, imar → ölçü → müdür onayı; onayda parsel kaydı, bağlantılar, sözleşmeler güncellenir.
- TD4 Güç ve kapasite (guc): güç artırım talebi (canlı kapasite ön kontrolü), trafo doluluğu (N-1), kesinti göstergeleri (SAIDI, 12 ay).
- TD5 Müşteri ilişkileri (musteri, ISO 10002 akışı, firma puanı) ve Kalite belgeleri (kalite: 9001, 10002, 14001, 45001, 27001, 50001, yeşil, sıfır atık; denetim takvimi, uygunsuzluk, kanıt ekranları).
- TD6 Ortak tesisler sayfasına İlköğretim okulu, Sağlık birimi, Spor tesisleri sekmeleri; firmanın Ortak tesisler sayfasına okul kaydı, sağlık randevusu, spor üyeliği.
- 4 dil (525 yeni çeviri), 400 px taşma yok (17 ekran), akış testleri (güç talebi uçtan uca, 6 form). Tarama: 43 hesap, 668 sayfa, 6100 tıklama, çizim hatası 0; menü yönlendirmesi 0 (taramadaki "sim" yönlendirmeleri v146'da da var, simülasyon alanına girişten).
- Önizlemeler: TD1 SLeiXM5Xr4E1TioabA9BJJ, TD2 QHo9tLi8xa61vRkH3vQf3E, TD3 WpKCWApzTiHuVT4512tEfU, TD4 Cu95BhguJJqm4ywjcmUmuN, TD5 UH3YJsKHPYXcUathPhAs89, TD6 E1PopzBDED8QRqb2uLawYM.
- Ekran: ekranlar/123–130 (td1…td6).

## v147 · 28.11.2026 · C1 Kapalı devre: YZ yerine platformun kendi mantığı (canlı 1795896928-c30c)
fabriq: "yapay zeka asistanı yerine platform içindeki mantık cevap versin bildirim versin. kapalı devre çalışacak bir sistem."
- Dış YZ servisine giden bütün çağrılar kaldırıldı (`claude.use('sample')` yok, artifact yetkilerinden `sample` çıkarıldı). Asistan, Veriye sor, haftalık brif, bakım planı, arıza sınıflama yalnız platform verisi ve kurallarla çalışır.
- Asistan ve Veriye sor liste cevapları: bugün neye öncelik, borçlu firmalar, geciken iş emirleri, bakımı geciken varlıklar, açık arızalar, biten sözleşmeler, teşvikte riskli firmalar, bekleyen başvurular, boş parseller.
- 10 bildirim kuralı (Karar destek › Bildirim kuralları): arıza süresi, iş emri gecikmesi, fatura vadesi, sözleşme bitişi, bakım gecikmesi, teşvik riski, su kaybı, cevapsız evrak, bekleyen başvuru, denetim bulgusu. Eşik, aç/kapa, Telegram'a da gönder seçimi; kime gittiği rol bazlı. Aynı olay için bir kez bildirim (`S.db.rb`).
- Üst çubukta bildirim zili (okunmamış sayısı, liste, Aç ile ilgili ekrana gider, hepsini okundu say). Firma, yatırımcı, yüklenici ve merkez rollerinde yok.
- "YZ" rozetleri "Kural" oldu. TR/EN/RU/UZ.
- Blok: betik sonunda fbInit'ten önce "C1 · Kapalı devre". Önizleme: https://claude.ai/artifact/F9VSi4a25yQ5uFvznQuKH6 (Bölge müdürü, Karar destek, bildirim listesi açık).
- Test: bağ taraması 43 hesap, 614 sayfa, 5530 tıklama, hata 0; 400 px taşma yok.
- Ekran: ekranlar/123-kural-tabanli-bildirimler.png, 124-bildirim-kurallari.png

## v148 · 28.11.2026 · Menü sadeleşti ve yatırım zinciri (fabriq "yapıyı sadeleştir, modülleri tek zincire bağla ... bu işlere yoğunlaş")
Canlı 1795902907-7111, TD v147 (1795902739-a2fc) ve C1 üzerine kuruldu. Önizleme (Bölge müdürü, Yatırım zinciri ekranında açılır): https://claude.ai/artifact/SNVGvMdjiFiaX1uxCj3HoX. Bloklar: iqpark/yapi-blok.js, iqpark/zincir-blok.js (betiğin sonunda, fbInit()'ten hemen önce).
- Menü her çizimde sayfa anahtarına göre yeniden gruplanır (YP_GROUPS): Genel, Şirket, Yatırım ve yerleşim, Firmalar ve hizmetler, Gelişim ofisleri, Operasyon, Harita ve varlıklar, Enerji ve abonelik, Gelir ve tedarik, Yönetim; firma: Firmam, Talepler ve hizmetler, Ödemeler ve enerji. Grup sırası rolün menü listesinden gelir (mühendiste Operasyon başta). Listede olmayan yeni sayfa eski grup adından eşlenir (YP_OLD).
- Birleşen ekranlar (YP_MERGE): menüde tek giriş, sayfada sekme; sayfa anahtarları ve PAGES aynı. Firmalar (companies, zmod, uyeler, tpark), talepler (requests, alter, svc), ortak+kongre, dış ticaret+MIU+kümelenme, istihdam+aday, yeşil+sıfır atık+karbon, saha takip+araç+saha uygulaması, enerji+enerji müdürlüğü+güç+kıyas, gelir noktaları+ticari+ATM+şarj, satınalma+tedarik+teminat, YK+strateji+teftiş+kalite, entegrasyonlar, myizin+myruhsat, invizin+invconst, mykongre+myortak, mytp+myarge, onboarding+zincir. Bölge müdürü menüsü 75 → 56 giriş.
- Yatırım zinciri: 7 adım (başvuru, parsel, sözleşme, inşaat, ruhsat, abonelik, aidat ve fatura), her adım kendi modülünün verisinden okunur. Yerleşim süreci › Yatırım zinciri sekmesi (bütün firmalar tablosu, hücre ilgili kaydı açar) ve şerit: Firmam, Ruhsat ve izin dosyam/Ruhsatım, İnşaatım, Aidat ve ödemelerim, Tek Durak Ofis, Yatırım sürecim; personelde açık inşaat kartı, ruhsat kartı, aidat ekstresi.
- Kendiliğinden açılan halkalar (zcSync, her çizimde, idempotent; ilk çalışmada mevcut demo verisi taban alınır, z.zcBase): firma bağlantı/sayaç aşamasına gelince ya da inşaatın kabulü onaylanınca işyeri uygunluk başvurusu açılır (yer ve varsa kullanma izni belgesi işaretli); hizmet bağlantısı açılınca o ayın aidatı ekstreye düşer; otomatik açılan ruhsat verilince firmaya bildirim. Bildirimler notify() ile z.notes.
- Test: 43 hesap, 674 sayfa, 2572 tıklama; çizim hatası, taşma, boş sayfa, simgesiz sayfa 0. Zincir uçtan uca: sözleşme onayı → bağlantı aşaması → ruhsat başvurusu kendiliğinden açıldı, bildirim düştü.
- Ekran: ekranlar/123-yatirim-zinciri.png

## v149 · 28.11.2026 · Kalite taraması (fabriq onaylı üç işin üçüncüsü)
Canlı 1795903296-5b7e, v148 üzerine. Blok: iqpark/kalite-blok.js (zincir-blok.js'ten sonra, fbInit()'ten önce). Önizleme aynı: https://claude.ai/artifact/SNVGvMdjiFiaX1uxCj3HoX.
- Tarama: 43 hesap × bütün menü sayfaları; EN/RU/UZ çevrilmemiş metin, 390 px telefonda taşma, ilk çizim süresi, sayfa başlığı.
- Çeviri: EN 47 → 21 çevrilmemiş metin. Kalanlar örnek veri cümleleri (firma faaliyet tanımları, birleştirilmiş kayıt satırları). Eksik etiketler eklendi (Kullanıcılarım, Teknoparkım, Rezervasyonlarım, Öğrencilerimiz, Mezunlarımız, Yaş, İştirak, geliştirme anahtarı ipucu vb.); "kod · metin" satırları parça parça çevriliyor (t sarmalayıcısı).
- Telefon: tek taşan ekran Entegrasyonlar › Telegram ve SMS bildirimleriydi (646 px); düzeldi, 390 px'te taşan sayfa 0.
- Hız: ilk açılışta en yavaş ekranlar Yönetim kurulu 0,8 sn, Varlıklar 0,75 sn (veri ilk kez üretiliyor); sonraki açılışlar 0,01–0,06 sn. Düzeltme gerekmedi.
- Tasarım: bütün sayfalarda başlık var; yeni sekme şeridi ve zincir şeridi mevcut renk ve bileşenleri kullanıyor.
- Bağ taraması: 674 sayfa, 6891 tıklama; çizim hatası, sayfa hatası, taşma, boş sayfa 0.

## v150 · 29.11.2026 · Giriş: ikonlu birim kartları (fabriq "bu giriş tasarımını hiç beğenemedim"; karar kartında "İkonlu birim kartları" seçildi)
Canlı sürüm 1795971998-9914 (artifact sürüm no 151), v149 (1795903296-5b7e) üzerine kuruldu. Blok: `LG_UNITS` ve yeni `loginView` (v141 bağ bloğundan hemen önce); v139/v143 giriş CSS'i artık kullanılmıyor ama dosyada duruyor.
- Üstte başlık ve arama; altında "Sık kullanılanlar" 6 hızlı giriş çipi (tek tıkla girer).
- 7 ikonlu, saydam birim kartı: Yönetim, Yatırım ve hukuk, Altyapı ve operasyon, Hizmet ve finans, Dış kullanıcılar, Entegre kurumlar, Platform. Kartta kişi sayısı ve ilk üç kişinin baş harfi.
- Karta basınca altında o birimin kişileri saydam kutuda açılır (3 sütun; ad, görev, kullanıcı adı), tekrar basınca ya da × ile kapanır. Aramada kutu "Arama sonucu" olur.
- Sekme yapısı (İşletmeci şirket / Yatırımcı ve firma …) kaldırıldı; aynı 43 hesap birimlere dağıldı. Tanıtım turu sağ üstte.
- Test: 1280 ve 400 px, taşma ve sayfa hatası yok; çip, birim kişisi ve tur ile giriş çalışıyor.
- Ekran: ekranlar/117-giris-birim-kartlari.png, 118-giris-birim-acik.png, 119-giris-telefon.png

## v151 · 29.11.2026 · Sade sayfa: uzun listeler açılır kapanır (fabriq: "10 maddeyi aşan listeleri kompakt açılır kapanır yap, bütün platformda")
Canlı 1795975794-0e4c (artifact sürüm 152), v150 (1795971998-9914) üzerine. Blok: iqpark/kompakt-blok.js (betiğin en sonunda, fbInit()'ten hemen önce). Önizleme (Bölge müdürü saha.e, Evraklar sayfasında açılır): https://claude.ai/artifact/QKAdpvHny2uVr1tWHiiT7h
- Ortak kural `lsCompact()` her çizimden sonra: 10'dan çok satırlı tablo, 10'dan çok öğeli kart/madde listesi ilk 5 öğeyi gösterir; altta "Tümünü göster · N tane daha" düğmesi, açınca "Daralt". Seçili öğe gizlenmez; grup başlıklı listelerde boş kalan başlık da gizlenir. Takvim, grafik, sekme, adım şeridi, kendi kaydırması olan kutular (telefon önizlemesi) atlanır.
- `secWrap()` yeniden tanımlandı: sayfadaki üst düzey bölüm/panellerin ilk ikisi açık, ötekiler kapalı başlık. Kullanıcının açtığı/kapattığı S.secOpen'da kalır.
- Tarama: 43 hesap, 674 sayfa; çizim/sayfa hatası 0. Kısaltılmadan kalan 10+ listeler bilerek: harita katman çipleri, kongre takvimi, yatırımcı adım şeridi.
- Ekran: ekranlar/131-sade-listeler-evraklar.png

## v152 · 29.11.2026 · Akıcı buz mavisi tema (fabriq "tüm ekranları akıcı buz mavisi yap"; karar kartında "Akıcı buz mavisi" seçildi)
Canlı 1795977183-2b90 (artifact sürüm 153), v151 üzerine. Blok: iqpark/buz-blok.js (fbInit()'ten hemen önce; stil body sonuna eklenir, seçiciler html:root ile eskisini ezer). Önizleme (Bölge müdürü, Pano): https://claude.ai/artifact/VcL7GRdS1BB9fve1ruNsHC
- Açık: buz mavisi zemin geçişi, buzlu cam yan menü ve üst çubuk, mavi çizgiler ve vurgu. Koyu: gece mavisi.
- Akıcı: düğme/satır/bölüm renk geçişleri, sayfa değişince yumuşak giriş, bölüm açılınca hafif kayma; hareket azaltma tercihinde kapalı.
- Test: 3 hesap 183 sayfa hata yok. Ekran: ekranlar/133-buz-mavisi-pano.png

## v153 · 29.11.2026 · Beyaz buz mavisi (fabriq "beyaz buz mavisi yapalım")
Canlı 1795980162-4bc6 (artifact sürüm 154). buz-blok.js güncellendi (v152 bloğunun yerine geçti). Zemin beyaz, yüzeyler saf beyaz, buz mavisi yalnız vurgu ve çok hafif alt geçiş. Otomatik kipte sistem koyu olsa da beyaz açılır (applyTheme auto → data-theme=light); koyu tema yalnız elle seçilirse. Önizleme: https://claude.ai/artifact/VcL7GRdS1BB9fve1ruNsHC. Ekran: ekranlar/135-beyaz-buz-mavisi-pano.png

## v154 · 30.11.2026 · Demo hesap parolası (fabriq istedi)
Bütün demo hesaplarının ortak parolası (`DEMO_PASS`) 20230704 oldu; eski kayıtlı 'Demo2026!' parolaları girişte yenisine taşınır (`_dl154`). Vercel main 16982f6. Ekran: ekranlar/137-parola-20230704.png. (Bu kayıt 30.11'de günlük birleştirilirken yeniden yazıldı.)

## v155 — Tanıtım sitesi girişte, platforma parola (30.11.2026)
- Canlı adresin ana sayfası artık tanıtım sitesi (`tanitim-sitesi/iqpark-tanitim.html`); menüde ve girişte "Platforma gir" düğmesi.
- Platform `/platform` adresinde; açılışta giriş parolası soruluyor (oturum boyunca bir kez). claude.ai önizlemesinde parola ekranı atlanır.
- `/site` (IQPark Site) değişmedi.

## v156 · 01.12.2026 · Kullanıcı profili sağ üstte (fabriq "kullanıcı profili sağ üst köşeye yerleştir")
Canlı 1796102470-c6a8 (artifact sürüm 157), v155 üzerine. Blok: iqpark/profil-blok.js (fbInit()'ten hemen önce; shell() sarılır). Önizleme (Bölge müdürü, Pano): https://claude.ai/artifact/3kH7dobcYANtQ1k14zHKdc
- Masaüstünde (≥961 px) yan menünün altındaki kullanıcı kutusu gizlendi; üst çubuğun en sağında avatar + ad + rol düğmesi. Tıklayınca menü: Parolamı değiştir, Çıkış yap. Dışarı tıklama veya Esc kapatır.
- Telefon görünümü (≤960 px) değişmedi. Vercel'e gönderilmedi.
- Test: 5 hesap (bölge müdürü, firma, yatırımcı, çalışan, müteahhit) hata yok; menüden çıkış çalışıyor. Ekran: ekranlar/141-profil-sag-ust.png, 142-profil-menusu.png

- 01.12.2026: fabriq "koy" dedi; Vercel main ae7c9aa ile canlıda (/platform içinde profil bloğu doğrulandı, tanıtım ana sayfası ve parola kapısı yerinde).

## v157 · 01.12.2026 · Sade menü (fabriq "grill me" soru turu, sonra "uygula")
Canlı 1796105600-b65d (artifact sürüm 158), v156 üzerine. Blok: iqpark/menu-blok.js (fbInit()'ten hemen önce; YP_GROUPS/YP_MERGE'i yeniden kurar, ypNav ve shell sarılır). Önizleme (Bölge müdürü, Pano): https://claude.ai/artifact/6vz7Ztb4RDAUyzhDB5EgEG
- Ölçü bölge müdürü: menü 9 grup 56 girişten 6 grup 41 girişe indi (Genel 2, Yatırım 10, Firmalar 8, Operasyon ve altyapı 10, Gelişim 5, Finans ve yönetim 6).
- Masam + Pano = "Pano" (üstte onay/dikkat, altta "Bölge sayıları"); Karar destek Pano'da sekme. Masam menüden kalktı, eski "home" bağlantıları Pano'ya gider.
- Evraklar + Raporlar ve imzalar = "Belgeler ve imzalar" (sekmeli). Arıza + İş emirleri + Bakım = "Arıza ve bakım"; Harita + Varlıklar + Dijital ikiz = "Harita ve varlıklar".
- Sol alt: Simülasyon alanı ve "Ayarlar" (Kullanıcılar, Roller, Modül ayarları, Entegrasyonlar, Kurum entegrasyonları, Mobil, Destek, Denetim izi sekmeli).
- Bütün roller: aynı gruplar, yalnız yetkili girişler. Firma hesabında "Firmam" girişi "Firma bilgilerim" oldu; firma grupları (Firmam, Talepler ve hizmetler, Ödemeler ve enerji) yerinde. İşletmeci şirketin "Şirket" grubu ayrı kaldı.
- 4 dil çevirisi eklendi. Telefon görünümüne dokunulmadı. Vercel'e gönderilmedi.
- Test: 43 hesap, 5461 çizim, hata 0. Ekran: ekranlar/143-sade-menu-pano.png, 144-sade-menu-ayarlar.png
- 01.12.2026: fabriq "gönder" dedi; Vercel main 75ad5d9 (Vercel durumu: Deployment has completed). Canlı adres bu ortamdan açılamadı, gözle doğrulanmadı.

## v158 · 10.12.2026 · Karbon ve çevre demoda açık (fabriq "evet", kayıp menü denetiminden sonra)
Canlı 1796896652-99aa (artifact sürüm 159), v157 (1796105600-b65d) üzerine. Blok: iqpark/karbon-blok.js (fbInit()'ten hemen önce). Önizleme (Bölge müdürü, Yeşil dönüşüm ofisi › Karbon ve çevre): https://claude.ai/artifact/GPS7RNsqNyJduqvsWGur1C
- Denetim (aynı gün): v156 → v157 arasında silinen ya da ulaşılamayan sayfa yok; 43 hesap menü + sekmelerle tarandı. Betik: iqpark/menu-denetim.js.
- Saha 1 ve Saha 2'de karbon lisansı bir kez açılır (`v158Migrate`, `db.v158carb`); platform hesabı Kurulumlar'dan kapatırsa yeniden açılmaz. Kayıtlı demo verisi girişte taşınır.
- Görenler: bölge müdürü (saha.e, saha.f), genel müdür (isletmeci), çevre (cevre.e), yeşil dönüşüm (yesil.e) Yeşil dönüşüm ofisi içinde "Karbon ve çevre" sekmesi; firma hesabında Firma bilgilerim'de "Karbon karnem"; Ayarlar › Modül ayarları'nda "Etkin".
- Test: 43 hesap menü taraması, kayıp 0, sayfa hatası 0; karbon sekmeleri (Pano, Firma karnesi, Beyanlar, Faktörler) hatasız. Vercel'e gönderilmedi.
- Ekran: ekranlar/145-karbon-demoda-acik.png

## v159 · 10.12.2026 · Üst iş akışı + sade sol menü (fabriq "önizleme yap", sonra "ana platforma ve canlıya al"; ERP360 ekranı örnek)
Ana artifact'e YAYIMLANMADI. Önizleme: https://claude.ai/artifact/8RurxrzpjwJkWKqevFLi2V (Bölge müdürü saha.e, Pano açılır; `AK_PREVIEW`). Taban: depo v157 + karbon-blok.js (v158). Blok: iqpark/akis-blok.js (menu-blok'tan sonra, fbInit()'ten önce). Dosya: iqpark/ust-akis-onizleme/index.html
- Üstte numaralı adımlar, her biri açılır liste (bölge: Yatırımcı, Parsel, Yerleşim, İşletme, Hizmetler, Gelişim, Finans; firma/yatırımcı/müteahhit/çalışan: Yatırım, Tek Durak Ofis, İzinler, İnşaat, Hizmetler, Ödemeler). Tek girişli adım doğrudan açılır. Rolün görmediği adım çıkar, numaralar yeniden sıralanır.
- Solda: Pano (yoksa rolün ana sayfası), Günlük plan (yeni, herkese açık `gplan`: bekleyen işler, sayılar navCount/queues'tan), Kayıtlar (Katılımcılar, Harita ve varlıklar, Evraklar…), Raporlar (Raporlar ve imzalar, Yönetim kurulu, Konsolide rapor), Ayarlar; sol altta Simülasyon alanı.
- Kataloğa girmeyen görünür sayfa Kayıtlar'ın sonuna düşer (bugün 0). Telefonda (≤960 px) v157 menüsü aynen.
- Test: 43 hesap kayıp sayfa 0 (menu-denetim karşılaştırması); bağ taraması 679 sayfa, 7.188 tıklama, hata ve yönlendirme 0 (sim sayfası taramadan çıkarıldı: ziyaret edilince sonraki sayfaları kendi kipine çekiyor, v157'de de aynı).
- Ekran: ekranlar/145-ust-is-akisi-pano.png, 146-ust-is-akisi-acilir.png, 147-gunluk-plan.png
- 10.12.2026 10:29: fabriq "ana platforma ve canlıya al". Ana artifact sürüm 1796898571-4232 (v158 1796896652-99aa üzerine; taban satır satır doğrulandı), Vercel main'e gönderildi. Ana platformda önizleme kısayolu (`AK_PREVIEW`) yok; giriş her zamanki gibi.

## v160 önizleme · 13.12.2026 · Sade giriş (fabriq "gerçekte böyle giriş olmaz", event360 girişi örnek)
Ana artifact'e YAYIMLANMADI. Önizleme: https://claude.ai/artifact/FidB3bxyfjZ92kdviyVRkb (sürüm 1797184636-10cf). Taban: depo main 9d615b4 (= ana artifact 1796898571-4232, v159). Blok: iqpark/giris-v160/giris-blok.js (fbInit()'ten hemen önce) + giris-blok.css (</head> önüne). Dosya: iqpark/giris-v160/index.html
- Solda koyu lacivert tanıtım paneli (IQPark, "Sanayi bölgesi yönetim sistemi", 3 madde, işletmeci adı). Sağda "Kim olarak giriyorsunuz?" ve 5 görev kartı: İşletmeci şirket, Bölge yönetimi, Operasyon ve saha, Firma, Yatırımcı ve müteahhit; her kartta 2 demo kişi rozeti (isme basınca o kişi olarak girer, karta basınca ilk kişi).
- Öteki hesaplar (43) kapalı "Bütün demo hesapları" kutusunda: arama + v150 birim kartları aynen.
- Altta "Prototip: renkli isme tıklayınca parola sormadan o kişi olarak girersiniz." Sağ alttaki "Yardım ve platform asistanı" düğmesi yalnız giriş ekranında gizli.
- Sık kullanılanlar satırı kaldırıldı (kartlar onun yerini aldı). Yalnız Operatör sürümü; telefon görünümüne dokunulmadı. 4 dil çevirisi eklendi.
- Test: 10 kart kişisi doğru rol ve sayfaya giriyor, arama ve birim kutusu çalışıyor, sayfa hatası 0. Ekran: ekranlar/148-sade-giris.png
- 13.12.2026 23:02 (fabriq: "daha sade olmalı, müteahhit ne alaka, bölge yönetimi ve firma yetmez mi", "işletmeci şirket zaten bölge yönetiminin", "kapalı devre bir sanayi bölgesinin yönetim platformudur"): önizleme sürüm 1797184958-fe93. Girişte yalnız iki grup: Bölge yönetimi (öne çıkan Saha müdürü, Genel müdür, Operasyon merkezi; kapalı "Öteki kişiler" 24) ve Firma (Kiracı firma, Üye çalışanı; "Öteki kişiler" 3). Yatırımcı, müteahhit, entegre kurumlar, platform hesabı ve Saha 2 girişte yok (veride duruyor). Sol panelde bölge adı + "Kapalı devre bölge yönetim platformu". Test: 32 kişi doğru girdi, hata 0. Ekran: ekranlar/149-sade-giris-iki-grup.png
- 13.12.2026 23:03: fabriq "olur". Ana artifact sürüm 1797185002-98c4 (v159 1796898571-4232 üzerine; taban sha256 depo main 9d615b4 ile aynıydı). Depoya gönderilemedi (GitHub erişimi 403); dosya iqpark/giris-v160/index.html'de. Vercel main'e GÖNDERİLMEDİ (fabriq "vercele gönder" derse).
- 13.12.2026 23:10: fabriq GitHub bağlantısını yeniledi; Vercel main 4014bcc (Deployment has completed). v160 canlıda.
- 13.12.2026 23:16 (fabriq: "bölge müdürü nerde? en çok kullandığım hesap o"): saha.e (Lola Ergasheva) girişte ilk ve dolgulu düğme; platformdaki 7 "Saha müdürü" yazısı "Bölge müdürü" oldu (çeviriler Zone director / Директор зоны / Hudud direktori; build.py içinde). Ana artifact 1797185772-ea48, Vercel main e1ac5ed (Deployment has completed). Test 32 kişi, hata 0. Ekran: ekranlar/150-giris-bolge-muduru.png

## v161 · 13.12.2026 · Kredi başvurusu bölge yönetiminden çıktı (fabriq: "kredi başvurusu bölge yönetimi ile ilgili değil")
Ana artifact 1797186102-76af (v160.1 1797185772-ea48 üzerine; taban depo main e1ac5ed ile satır sayısı ve içerik aynı). Önizleme (Bölge müdürü saha.e › Yatırımcı adayları doğrudan açılır): https://claude.ai/artifact/Uj1WHrvSVYuGeVRghy9iWC . Dosya: iqpark/kredi-v161/index.html
- Yatırımcı adayları sayfasında "Arsa + kredi başvuruları" sekmesi, kredi durumu tablosu ve "Banka yanıtını işle" düğmesi kaldırıldı; sayfa alt yazısından kredi cümlesi çıktı. Kalan sekmeler: Aday hunisi, Adaylar.
- Yatırımcı portalındaki "Finansman: arsa + kredi tek başvuru / Kredi de istiyorum" paneli kaldırıldı (bölge işlemeyince dosya boşa düşerdi).
- Entegre kurumlarda Demo Bank'a "Yatırım kredisi ön değerlendirme" işlemi artık gönderilemez (`PARTNER_OFF`; sıra numarası eski kayıtlar için korunur); örnek veride yerine "Borcu yoktur yazısı teyidi".
- Kayıtlı demo verisi bir kez temizlenir (`v161Migrate`, `db.v161kredi`): leads.fin, banka kredi işlemleri ve entegrasyon günlüğü satırları.
- Kalanlar bilerek: bölgenin verdiği "Uygunluk yazısı (banka, kredi, ruhsat için)", teşvik bilgisindeki "kredi faizi desteği", ihracat destek türü "İhracat kredisi ve sigortası".
- Test: saha.e leads/links, kurum.banka, yatırımcı sayfası; eski veriyle geçiş denendi; sayfa hatası 0. Telefon görünümüne dokunulmadı. Ekran: ekranlar/151-kredi-basvurusu-kaldirildi.png
- Depo: dal claude/project-thread-4swgqs cb0c97e. main'e (Vercel) gönderim otomatik kipte engellendi; fabriq onayı bekleniyor.

## v162 · 13.12.2026 · Teşvik yükümlülük takibi bölge yönetiminden çıktı (fabriq: "bunu bölge neden takip etsin", "kime bildirecek bunu")
Ana artifact 1797186673-17ea (v161 1797186102-76af üzerine). Önizleme aynı adres, Bölge müdürü Pano ile açılır: https://claude.ai/artifact/Uj1WHrvSVYuGeVRghy9iWC . Dosya: iqpark/kredi-v161/index.html (v162 içerir)
- Operatör sürümünde `incentives` modülü kapalı (`ediHide` listesine eklendi, hr/zonecards gibi): Yatırımcı menüsünde Teşvik takibi yok, #…~incentives Pano'ya düşer.
- Kaldırılan yerler: pano "Teşvik riski / ihlal" kartı, Dikkat gerektirenler satırı, hukuk ve denetçi Masam bölümleri, Karar destek satırı, yerel soru cevabı, "Teşvik uyum raporu" (r_tesvik), bildirim kuralı `tesvik` (RB_RULES), strateji hedefi S6 "Teşvik uyumunu sağlamak", Ayarlar'daki modül listesi ve rol yetki satırı, firma portalında teşvik çubukları (panel adı "Sözleşme").
- Metin: vitrin avantajı "Sözleşme ve teşvik takibi şeffaf…" → "Bölgedeki vergi ve gümrük teşvikleri yatırım vitrininde açıkça yazılı."; tanıtım/hakkında metinlerinden "teşvik takibi" çıktı; vergi entegrasyon notu sadeleşti.
- Kalan bilerek: vitrindeki teşvik bilgisi (vergi/gümrük muafiyetleri), vergi dairesine "Vergi muafiyeti ve teşvik teyidi" işlemi, veri modelindeki c.incentive (kullanılmıyor).
- Kayıtlı veri: `v162Migrate` (`db.v162tesvik`) strateji hedefini ve vitrin metnini bir kez düzeltir.
- Test: saha.e 8 sayfa, firma/finans/işletmeci, 29 hesabın açılış sayfası; sayfa hatası 0. Ekran: ekranlar/152-tesvik-takibi-kaldirildi-pano.png, 153-yatirimci-menusu-tesvik-yok.png
- Depo: dal claude/project-thread-4swgqs f174af7. main'e (Vercel) gönderim fabriq onayı bekliyor.
- 13.12.2026 23:35: fabriq "evet". Vercel main f174af7 (v161 + v162 birlikte; Deployment has completed). Canlıda.

## v163 · 13.12.2026 · Bölge müdürü ekranlarından bölgenin işi olmayanlar çıktı (fabriq: "bunun gibi hangi adımlar var, hepsini kontrol edip gereksizleri çıkaralım", "diğer gereksiz yerleri de çıkar", "web sitesi burada olmaz, sol tarafta ayarlar tarafında olmalı")
Ana artifact 1797187663-b430 (v162 1797186673-17ea üzerine; taban depo main f174af7 ile sha256 aynı). Önizleme (Bölge müdürü › Web sitesi doğrudan açılır): https://claude.ai/artifact/3kKTPMpTchU7PFrvCgdk7b . Dosyalar: iqpark/ayikla-v163/ (ayikla-blok.js fbInit()'ten önce + build.py kaynak değişiklikleri; öneri listesi iqpark/bolge-ayiklama/oneri.md)
- Kaldırılan sayfalar (`V163_OFF`, ediHide): Made in Uzbekistan, Kurum entegrasyonları, İşyeri ruhsatları + firmanın Ruhsatım'ı, Dijital dönüşüm ofisi, Bölge içi teknopark, Kapasite paylaşımı (bölge + firma), Firma enerji kıyası, Rezidentler ve ofisler, Aday havuzu.
- Kaldırılan sekmeler: Bankamatik › Banka karnesi, Maaş günü; Kümelenme › Yurtdışı kümeler, Bölge dışından üyeler, Ulusal küme kayıtları (firma portalındaki yurtdışı küme paneli de); Dijital altyapı › Dijital olgunluk (kutu ve sekme); Tedarik merkezi › Pano, Bölge pazarı, Ortak alım (sayfa adı "Bölge ihaleleri"); Dış ticaret › Alıcı talepleri, Danışmanlık talepleri (firma kartındaki danışmanlık ve pano segment kutusu da); Şarj › Tarife, Filo rezervasyonu, canlı OCPP düğmesi; Karbon › Beyanlar (firma beyanı doğrudan karneye girer); Rezidentler › Üyeler sekmesi (Üyeler ve tesisler → "Tesisler"); Evraklar › InvestPark bağlantısı.
- Birleşenler: Müşteri ilişkileri Firma talepleri içinde sekme; Eğitim ve sanayi İstihdam ofisi içinde sekme.
- Yalnız platform hesabında: Ek hizmetler, Destek talepleri, Ayarlar › Bölge türü paneli.
- Ruhsat: yatırım zincirinden "Ruhsat" adımı ve kendiliğinden açılan başvuru çıktı; Tek Durak Ofis masasında ruhsat satırı İnşaat projelerine, teknopark satırı Tesisler'e gider; firma hizmet kataloğundan "İşyeri açma ve çalışma ruhsatı" çıktı.
- Mevzuat listesi: "Organize Sanayi Bölgeleri mevzuatı" → "Özel ekonomik bölgeler mevzuatı (ZRU-604) ve bölge nizomu".
- Web sitesi: Yatırımcı adımından çıktı, sol menüde Ayarlar'ın üstünde (`AK_WEB`).
- Kayıtlı veri: `v163Migrate` (`db.v163ayikla`): mevzuat adı, bekleyen karbon beyanları onaylı, eski sekme durumları.
- Test: 43 hesap menü denetimi (yalnız kaldırılanlar kayıp), bağ taraması 612 sayfa, 5.916 tıklama, sayfa hatası 0, yeni yönlendirme 0; saha.e ayrıca 74 sayfa 1.034 tıklama hata 0. Telefon görünümüne dokunulmadı. Ekran: ekranlar/154-web-sitesi-sol-menude.png, 155-yatirimci-adimi-sade.png
- 13.12.2026 23:50: fabriq "vercel adresi değiştirmeden gönder"; Vercel main 4899ac5 (Deployment has completed). v163 canlıda (iqpark-ashen.vercel.app).

## v164 · 13.12.2026 · Bölge müdürüne para, işe alım ve müdürlük
fabriq: "bölge yönetimine para gelmez mi, gitmez mi, İK işe insan almaz mı" (kart: İkisini de ekle) ve "bölge müdürlüğünün yönetimi olur, kararları, karar defteri olur" (kart: Üçünü de ekle).
- Finans › Bölge gelir-gider (`zfin`): bölgenin kâr merkezi şirket muhasebesinden salt okunur (bu ay gelir/gider/kâr, 6 ay kâr ve marj, alıcılardan alacak, aylık sonuç, kalemler, son hareketler). Bölge müdürü ve finans görür.
- Finans › İşe alım (`isealim`, işletmecide İK ve bordro yanında sekme): kadro talebi → genel müdür onayı → ilan → aday → mülakat → teklif → işe başlat (personel listesine ve bordroya düşer). Bölge rolleri yalnız kendi bölgesini görür.
- Raporlar › Müdürlük (`mudurluk`): karar defteri MK-yıl/n (dayanak, E-IMZO, uygulayacak birim, Uygulandı/İptal), iç talimat IT-yıl/n (birime süreli, Okudum, Yanıtla, müdür kapatır), vekâlet (tarih aralığı; vekil girişte müdür yetki ve menüsünü kendi yetkisine ekler, kayda girmeyen `_vekil` rol tanımı; denetim izine "vekâleten" yazılır). Bütün bölge birimleri okur, birimin talimatı menüde sayı çıkar.
- Yönetim kurulu örneğindeki teşvik kararı ve gündemi aidat borcuna çevrildi (v164Migrate).
- Blok: iqpark/para-ik-v164/ (para-ik-blok.js, mudurluk-blok.js, build.py). Tarama: 43 hesap, 644 sayfa, 6013 tıklama, hata 0; menü denetimi kayıp yok.
- Ana artifact 1797189655-ce0d; önizleme https://claude.ai/artifact/GCU9YQo3oyiSAXwjwPaHg6 (saha.e › Müdürlük).
- 13.12.2026 (Taşkent 00:23): Vercel main ab6dea9 (Deployment has completed). v164 canlıda (iqpark-ashen.vercel.app).

## v165 · 14.12.2026 · İşletme adımı: kapanış onayı ve aylık işletme raporu
fabriq: "işletme bölümündeki işleri kim açıyor kim kapatıyor kim takip ediyor" sonrası kart: "Üçünü de yap".
- Arıza "Çözüldü olarak kapat" artık iş emri onayına bağlı (`faultCloseBtn`): iş emri açıksa operasyon merkezi "Çözüldü, onaya gönder" der (iş emri onay bekliyor), mühendis ya da bölge müdürü onaylar; iş emri yoksa "İş emri olmadan kapat" gerekçe ister (uzaktan giderildi, asılsız, dağıtım şirketi, mükerrer).
- Onay akışlarından "İşyeri açma ruhsatı" ve "Teşvik uyum raporu" çıktı (kayıtlı veride de, doLogin'de).
- Yeni dönem raporu "Aylık işletme raporu" (`r_isletme`): operasyon merkezi hazırlar, bölge müdürü onaylar; arıza, iş emri, kazı izni, İSG, giriş, acil durum özeti.
- Blok iqpark/isletme-v165/. Tarama: 43 hesap, 644 sayfa, 6015 tıklama, hata 0; menü kaybı yok.
- Ana artifact 1797230269-b1c0; önizleme https://claude.ai/artifact/NSLT8yVdGRVwBHEyvEcHma (operasyon.e › Arıza ve talepler).
- 14.12.2026 (Taşkent 11:40): Vercel main b81103c (Deployment has completed). v165 canlıda.

## v166 · 14.12.2026 · Sol menü lacivert, üst bölüm açık mavi
fabriq: "sol ve üst menü bölümünü biraz farklı renkte mi göstersen". İki önizleme (A açık mavi WnN5ikXoohyRbRmyNyNKjG, B lacivert 5M9CLSZnK7DsQqhKpn6Q1n); kart: "B: Lacivert sol menü".
- Sol menü giriş ekranındaki lacivert (#164466 → #0b2843), yazılar açık, seçili satır yarı saydam beyaz; sayfa çubuğu ve iş akışı açık mavi bant (#e6f0f8 / #eaf3fa); içerik zemini düz #f8fbfd.
- Yalnız açık tema ve masaüstü (min-width 961px); telefon ve koyu tema değişmedi. Blok iqpark/renk-v166/renk-blok.js (`RK_SECENEK`), build.py.
- Kontrol: saha.e, isletmeci, firma.e panoları ve giriş ekranı, sayfa hatası 0. Ekran: ekranlar/166c-lacivert-sol-menu-yayinda.png
- Ana artifact 1797236715-5548 (taban v165 1797230269-b1c0). Vercel main 801fe4e (Deployment has completed), canlıda.

## v167 · 14.12.2026 · Telefonla gelen acil arıza ve her işin dayanağı
fabriq: "firma her zaman sistemden haber vermez telefonla arar acil durumlarda, bu da sisteme girilmeli. neye istinaden iş emri açıldığı belli olmalı" (kart: İkisini de yap) ve "diğer yapılacak işlerde de dayanak olmalı".
- Yeni arıza formu: kanal Telefon ise arayan kişi ve telefon zorunlu, arama saati (kayıt saati olur), öncelik Normal / "Acil: can veya mal güvenliği". Kaydı alan otomatik yazılır, firmaya portal bildirimi gider, kayıt izine girer.
- Arıza listesinde Kanal sütununda Acil rozeti, arayan, telefon, kaydı alan; açık acil arızalar en üstte. Yeni bildirim kuralı "Acil arıza bildirimi" (operasyon, mühendis, bölge müdürü). Firma portalında "Telefonla ve diğer kanallardan bildirdiğiniz arızalar" tablosu.
- Dayanak: iş emri, kazı izni, çalışma izni, satınalma talebi, iç talimat, duyuru ve acil durum ilanı formlarında "Dayanak" (arıza, talep, iş emri, bakım planı, kazı izni, müdürlük kararı, YK kararı, iç talimat, proje, alarm, sayaç, dijital, hizmet, tatbikat, elle) + "Dayanak kaydı" + açıklama. Elle/alarm/tatbikat en az 10 karakter açıklama ister. Kayıt listelerinde numaranın altında "Dayanak: …" satırı, tıklanınca o kayda gider (görme yetkisi varsa).
- Eski iş emirlerine dayanak türetildi (arıza, talep, bakım, alarm, sayaç, dijital, hizmet); AR-101 örnek telefon kaydı (v167Migrate, `db.v167flag`). Veri `z.dy[id]`.
- Blok iqpark/dayanak-v167/ (dayanak-blok.js, build.py). Test: telefon zorunluluğu, 7 formda dayanak kaydı, firma portalı; bağ taraması 43 hesap 644 sayfa 6066 tıklama sayfa hatası 0, yeni yönlendirme 0; menü denetimi fark yok. Ekran: ekranlar/162-telefonla-acil-ariza.png, 163-is-emri-dayanak.png, 164-yeni-is-emri-dayanak-formu.png
- Ana artifact 1797237433-1087 (taban v166 1797236715-5548); önizleme https://claude.ai/artifact/LF8LKCiS9KzezQETh1R9CT (operasyon.e › Arıza ve talepler).
- 14.12.2026 (Taşkent 13:38): Vercel main 8aba508 (Deployment has completed). v167 canlıda.

## v168 · 14.12.2026 · Sade üst menü: firmalar ve operasyon üstte, iç işler solda
fabriq: "7 numara finans bölgenin iç işidir. firmalarla ilgili olanlar çok görünür bir yerde olmalı" ve "üst menüyü daha sade hale getir. bölgenin iç işleri ve yönetim mevzuları sol menüde, firmalar ve bölge operasyonları üstte" (kart: "Bu düzenle uygula").
- Üst akış 7 adımdan 4'e: Yatırım (aday, başvuru, Tek Durak Ofis, parsel, kiralama, sözleşme), Firmalar (firma listesi, yerleşim, inşaat, firma talepleri, aidat ve hizmet bedelleri, teminat mektupları), İşletme (değişmedi), Hizmetler (duyuru, ortak tesis, gelir noktaları, dış ticaret, istihdam, yeşil dönüşüm).
- Sol menüde yeni grup "Bölge müdürlüğü" (işletmeci şirkette "Şirket yönetimi"): Müdürlük, Yönetim kurulu, Bölge gelir-gider, Satınalma ve ihale, İşe alım, Basın ve halkla ilişkiler; işletmecide şirket muhasebesi sayfaları. Kayıtlar'da harita ve evraklar kaldı, Raporlar'da raporlar.
- Teminat mektupları satınalma sekmesinden ayrıldı (YP_MERGE), Firmalar'da ayrı giriş. Firma hesaplarının menüsü ve telefon görünümü değişmedi.
- Akış kataloğu (AK_ZONE, AK_MUD) build.py ile akis bloğunda; blok iqpark/ustmenu-v168/. Test: 43 hesap menü denetimi kayıp yok, hesap başı ulaşılan sayfa kümesi v167 ile aynı; 13 hesapta 264 menü sayfası hata 0. Ekran: ekranlar/165-ust-menu-firmalar.png, 166-sol-bolge-mudurlugu.png
- Ana artifact 1797240286-2051 (taban v167 1797237433-1087); önizleme https://claude.ai/artifact/GEuQBu6WUDHrhcpsJjsDg9 (saha.e › Pano).
- 14.12.2026 (Taşkent 14:26): Vercel main cfc61f2 (Deployment has completed). v168 canlıda.

## v169 · 16.12.2026 · e-OSB'de olup bizde olmayanlar eklendi, İşyeri ruhsatı geri
fabriq (e-OSB 30 madde karşılaştırmasından sonra): "olmayanları koy, çıkardıklarımızı ekle". Mobil uygulama "telefon en sona" kuralı yüzünden dışarıda.
- Yeni sayfalar (Bölge müdürlüğü grubu): Hukuk ve davalar (`hukuk`: dava, duruşma takvimi, icra takibi; dava dayanağı müdürlük/YK kararı), Depo ve stok (`depo`: malzeme, giriş fişi siparişe, çıkış fişi iş emrine bağlı, ağırlıklı ortalama maliyet, kritik stokta tek tuşla satınalma talebi ST-, zimmet, sayım farkı), İdari işler (`idari`: nöbet çizelgesi, kargo ve posta, sigorta poliçeleri, telefon rehberi; resmî yazışma Evraklar'da kaldı), Kişisel veriler (`kvkk`: veri envanteri, kişi başvuruları 10 gün iç hedef, ihlal kayıtları; dayanak OʻRQ-547, veri Özbekistan'da).
- İşletme adımına: Özel güvenlik (`guvenlik`: olay kaydı + yazdırılır tutanak, devriye turları, ekip/vardiya, tür×ay raporu), Laboratuvar (`lab`: analiz talebi → numune → sonuç; sınır aşımı firmaya bildirim, deşarj numunelerine ve atık su katsayısına yansır; cihaz kalibrasyonu).
- Abone ve fatura › Atık su sekmesi: içme suyu sayacından %80 atık su × 0,18 USD/m³ + 10 USD sabit, son 90 günde numune aşımı varsa ×1,5; fatura türü `sewer` (Kanalizasyon), subId `AS-<su abonesi>`. Tarife `z.ws169`.
- İşyeri ruhsatı geri: V163_OFF'tan ruhsat/myruhsat çıktı, zincirde Ruhsat adımı, inşaat kabulünden sonra kendiliğinden başvuru ve bildirim, Tek Durak Ofis masası ruhsat sayfasına, firma kataloğunda "İşyeri açma ve çalışma ruhsatı".
- Yetkiler V169_P (bölge müdürü rwa; hukuk, satınalma, operasyon, çevre, mühendis, BT, finans, ilişki birimleri kendi işinde). Çeviri TR169 (en/ru/uz).
- Blok iqpark/eosb-v169/ (eosb-blok.js, eosb-ceviri.js, build.py, onizleme/, ekranlar/). Test: 43 hesap menü denetimi kayıp yok; 8 ekranın 23 sekmesinde 141 tıklama, form doldur-gönder, sayfa hatası 0; İngilizce taramada yeni metin kalmadı.
- Ana artifact 1797419488-c0b1 (taban v168 1797240286-2051). Önizlemeler (saha.e): Kişisel veriler WQZLaPZ5856eML8aFYDePy, Depo KYoNAZyemFEwpTNyEN3kSN, İdari J2Vn697HhstVPD6yvzLhFh, Güvenlik AUsSHueDLBAjLEiuoz5qSU, Hukuk 1pyhgJuU5R8dWcth8WS3tV, Laboratuvar BJbZduAxCkng4gZnaULBM7, Atık su 8B7Ty4WvtskLPwC3zoSt9S, Ruhsat DJ9wLh8bPzwk7EdfWXHPkE.
- 16.12.2026 (Taşkent 16:13): Vercel main cd30330 (Deployment has completed). v169 canlıda.

## v170 · 17.12.2026 · Yönetim kurulu: üyeler, gündeme görüş, konu geçmişi, denetim kurulu
fabriq OSBİM (osbim.com.tr) karşılaştırmasından sonra kartla seçti: "Kurul eksiklerini ekle (1-4)". Yönetim kurulu sayfası (`PAGES.board`) yeniden çizildi; toplantı/karar verisi eskisi gibi `opState(z).meetings/decisions`, ek veri `z.ops.yk170`.
- Sekmeler: Kararlar ve takip · Toplantılar · Üyeler ve görev süreleri · Konu geçmişi · Denetim kurulu. Üstte dikkat şeridi (süresi dolan/60 gün içinde dolan üye, yaklaşan denetim raporu, görüş bildirmeyen üye).
- Üyeler: temsil ettiği, görev başlangıç/bitiş, kalan gün rozeti, katılım (x/y), görüş sayısı; "Süreyi uzat" ve "Yerine üye seç" dayanak (karar no) ister; geçmiş dönem üyeleri açılır kutuda. Süresi dolan üye gündeme davet edilmez.
- Toplantılar: "Gündemi üyelere gönder" (görüş son tarihi) → "Görüş kaydet" (üye, madde, Uygun görüş / Değişiklik önerisi / Ek bilgi istiyor / Karşı, not) → "Toplantıyı yap" (katılım yoklaması). Kararlar gündem maddesine bağlanır (`d.item`); karar çıkmayan madde "Bilgi verildi" ya da "Ertelendi" (sonraki planlı toplantının gündemine kendiliğinden girer). "+ Madde" önceki konuya bağlanabilir.
- Konu geçmişi: konunun görüşüldüğü toplantılar, maddeler, kararlar ve son durum.
- Denetim kurulu: üyeler (görev süresi) ve çeyreklik denetim raporları (dönem sonu + 20 gün teslim); "Raporu kaydet" → "Yönetim kuruluna ilet" (gündeme madde).
- Bildirim kuralları: "Kurul üyesinin görev süresi doluyor" (60 gün), "Denetim raporu dönemi" (45 gün); bölge müdürü ve hukuk. Telegram kapalı (kapalı devre).
- Çeviri TR170 (en/ru/uz, var olan anahtarların üzerine yazmaz). Blok iqpark/kurul-v170/ (kurul-blok.js, kurul-ceviri.js, build.py). Test: 5 sekme × 5 hesap (saha.e, saha.f, hukuk.merkez, finans.e, isletmeci), formların hepsi doldur-gönder, kurallar, İngilizce görünüm; sayfa hatası 0.
- Ana artifact 1797484413-97eb (taban v169 1797419488-c0b1, sha eşleşti). Önizleme https://claude.ai/artifact/My14jMJGLxhNWot5CWQja2 (saha.e › Yönetim kurulu › Toplantılar). Ekran: ekranlar/174-177.

## v171 · 22.12.2026 · Kesinti bildirimi
fabriq 8 geliştirme önerisinden kartla yalnız 1.'yi seçti: "Kesinti bildirimi". Öteki yedi öneri ayrıca onay ister. Enerji müdürlüğü › Kesintiler yeniden çizildi (`ksPage`, veri yine `enmS(z).outs`; arıza bildirimleri `D.fn`).
- Etkilenen firma sayısı elle yazılmaz; seçilen hattın aboneleri ve aynı parseldeki kiracılardan bulunur (`ksComps`). Hat kaydı olmayan kurumlar ayrı listelenir, "+ Firma ekle" ile eklenir.
- Planlı kesinti en az 3 iş günü önce (hafta sonu ve sabit resmî tatiller sayılmaz; dinî bayramlar listede yok), acil kesinti 24 saat içinde. Süreleri bölge müdürü değiştirir; gönderilmiş kayıt kendi günündeki süreyle değerlendirilir. İki formda da dayanak zorunlu.
- İletim kaydı: firma başına gönderim zamanı, kanal, gördü/telefonla bildirildi; CSV ve yazdırma. Tarih değişince, iptalde ve bitince firmalara yeniden bildirim gider. Arıza ekranındaki "Etkilenenleri bilgilendir" de aynı kaydı açar.
- Firma portalında kesinti kartı ve "Bildirimi aldım". Haritada hat seçilince "Bu hatta planlı kesinti gir". Bildirim kuralları: bildirilmemiş kesinti (6 saat), görmeyen firma (1 iş günü).
- Düzeltme: firma sayısının başında fazladan rakam çıkıyordu (`.coav` baş harf simgesi sayı hücresine de konuyordu; 9 "99", 18 "118" gibi okunuyordu). Örnek sayılar da hatlara bağlandı.
- Çeviri TR171. Blok iqpark/kesinti-v171/. Test: 49 hesapta açılış, formlar doldur-gönder, üç dil, sayfa hatası 0.
- Ana artifact 1797922920-82d8 (taban v170 1797484413-97eb). Önizleme https://claude.ai/artifact/EtVdrQWWaCv7GRHJygdCje (saha.e › Kesintiler).
- 22.12.2026: Vercel main 459459f (Deployment has completed). v171 canlıda.

## v172 · 23.12.2026 · Ölçüm raporları (veri üreten raporlar, IQState dosyası)
fabriq: "İqpark içine veri üreten raporlar bölümü ekle"; kartla "6 raporu ekle" seçti. IQ ailesi kuralı: IQPark ölçer, değerlendirme ve tavsiye yalnız IQState'te; bu yüzden sayfada puan, yorum, hedef yok.
- Yeni sayfa `olcum` (sol menüde Günlük plan'ın altında tek giriş; akModel `olc`). Yetki V172_P: bölge müdürü rwa, işletmeci r. Öteki hesaplarda görünmez.
- 6 rapor, 49 ölçüm (`OL_REP`; kodlar ARZ, YAT, FRM, ALT, CEV, MAL). Kodlar IQState dosyasında sabit kalır, değiştirme. Her ölçümde dönem, birim, önceki ay, değişim, kaynak sayfa ve kayıt sayısı. Kaydı olmayan ölçüm null, ekranda "veri yok".
- Tür: `akis` (dönem içi) ve `stok` (hesap günündeki durum). Stok yalnız bu ay ve son biten ay için hesaplanır; eski aylar için ancak onaylanıp kilitlendiyse vardır.
- Onay: biten ayı bölge müdürü E-IMZO ile kilitler (`z.olc.per[YYYY-AA]`, dosya no OLC-<bölge>-<dönem>-<sürüm>, özet kodu, imza kaydına düşer). "Düzelt" gerekçe ister, dönem yeni sürümle yeniden onaylanır, eski sürümün izi `old`'da kalır.
- Dosya: JSON (sema `iqpark-olcum/1`, yalnız toplamlar; firma adı, kişi yok) ve CSV. Canlı bağlantı yok, IQState hazır olunca kurulacak.
- Yeni kayıt: başvuru sonuçlanınca `a.decAt`, arıza çözülünce `f.solvedAt` (`olStamp`, her çizimde; hangi ekrandan yapılırsa yapılsın). Süre ölçümleri bundan çıkar.
- Fatura tutarları yalnız faturalama modülü açıkken sayılır. Firma üretim hacmi platformda tutulmuyor (ayrı seçenekti, seçilmedi).
- Çeviri TR172 (en/ru/uz). Blok iqpark/olcum-v172/. Test: menü denetimi 86 hesap, kayıp sayfa yok, sayfa hatası 0; onay, kilit, düzeltme, iki dosya indirme, üç dil. Ekran: 178, 179.
- Ana artifact 1798051777-4d91 (taban v171 1797922920-82d8). Önizleme https://claude.ai/artifact/2KwUyY9VQyK9SB8PdNkwFh (saha.e › Ölçüm raporları).
- 23.12.2026: Vercel main 6f73ae0 (Deployment has completed). v172 canlıda.

## v173 · 24.12.2026 · IQState bağlantısı (çeyrek beyanı, raporlar, gönderim listesi)
fabriq: "hepsini yap" (plan ve ek plan, https://claude.ai/artifact/PTSzSoFUzpnXLrWADBXotV). Sunucu kodu bu depoda değildir, kapalı depoda durur.
- Ayarlar › Modül ayarları: "IQState bağlantısı" (ortak bölge kodu, vilayet, devlet/özel, IQSales). Sunucu bulunan adreste giriş ve "Kayıtları sunucuya aktar" düğmesi de çıkar; claude.ai ve Vercel'de çıkmaz.
- Firmalar: "Üretime başlaması beklenen firmalar" şeridi ve firma kartı ("Üretime başladı", firmanın sözleri, bağlantı günleri, son beyan). "Bağlantı aç" formuna başvuru günü eklendi.
- Firma hesabı: "Çeyrek beyanı" (üç zorunlu, dokuz isteğe bağlı soru). Onaylanan çeyrek firma için kapanır.
- Ölçüm raporları › IQState raporları: çeyrek, işletme, kapasite, üretim, imtiyaz ve yıllık rapor; bölge müdürü E-IMZO ile onaylar, "Düzelt" gerekçe ister. Gönderim listesi neyin gittiğini gösterir. Firma beyan etmediyse sayı "veri yok" kalır.
- Özel bölge parsel, firma ve kayıt numarası göndermez; 3 firmadan az beyanda rapor çıkmaz.
- Düzeltme: ihracat kaydı yıl dönümünde siliniyordu (Ocakta 4. çeyrek "veri yok" çıkıyordu); artık eski yıllar saklanır.
- Veri `z.iqs`, işlevler `iqs*`, bağ `#saha.e~olcum~iqs`. Çeviri TR173. Blok iqpark/iqstate-v173/. Test: devlet ve özel bölge akışı, çıkan her olay iq-core 0.6.0 ile denetlendi; ekrandan yerel sunucuya 143 olay gitti; saat Ocak 2027'ye alınarak denendi; 86 hesapta kayıp sayfa yok, 44 hesapta tıklama taraması, sayfa hatası 0; üç dil. Ekran: 180, 181, 182.
- Taban v172 1798051777-4d91. Önizleme https://claude.ai/artifact/7b6eaxEPsfFTD8i4LqX1uu.
- iq-core sürümü ana dalla birleşince 0.9.0 oldu (PR 2); alanlar değişmedi. Canlıya henüz alınmadı.

## v174 · 25.12.2026 · Çeyrek raporuna yeni bilgiler (IQIndustry'nin istedikleri)
fabriq: "tavsiyeleri gönder yoksa yapsınlar". Önce var olanlar tarandı, yalnız eksikler eklendi. Yalnız ölçüm; yorum ve tavsiye yok.
- Ölçüm raporları › IQState raporları: üç yeni kart (Sayaç ve kesinti, Aranan meslekler, Yeşil sanayi), iki döküm (Sektörlere göre; Ürün ve ülkeye göre). Üretim kartına "Yurt dışından alınan girdi" geldi.
- Firma hesabı › Çeyrek beyanı: "Ürün ve ülke dökümü" (HS6, ülke, tutar; ihracat dökümü beyan edilen ihracatı aşamaz) ve "Yeşil sanayi belgeleri" (yeşil sertifika, I-REC, ISO 14001, ISO 50001, doğrulanmış karbon raporu). Belgeleri bölge yönetimi firma kartından da yazar. İkisi de isteğe bağlı.
- İş ilanı formuna zorunlu "Meslek grubu" (ISCO-08) eklendi. Elektrik ve doğalgaz sayaçları ile kesintiler var olan kayıtlardan toplanır.
- Özel bölgede 3 firmadan az olan satır ayrı yazılmaz; kalan tek satırdan da çıkarılamaz.
- Gönderim listesine giren yeni olaylar (adlar IQIndustry'nin önerisi, iq-core'a henüz girmedi): report/production/capacity.approved içinde `sector`, `export.approved`, `import.approved`, `utility.metered`, `utility.outage`, `workforce.demand`, `green.approved`. Alan adları kesinleşince denetlenmeli; sunucu bu olayları ve `trade`, `env`, `isco` verisini henüz tanımıyor.
- Eklenmedi, onay bekliyor: Akıllı Sanayi Hazırlık Endeksi, teknoloji ihtiyacı, yıllık memnuniyetin "kaç firmaya soruldu, kaçı memnun" biçimi. Ayrıca yok: çeyreklik atık su, kesintinin üretim kaybı, belgeyi veren kuruluş türü.
- İşlevler `iqx*`, çeviri TR174, blok iqpark/tavsiye-v174/. Bağ `#saha.f~olcum~iqs`. Test: devlet ve özel bölgede onay, döküm, belge ve ilan formları, üç dil, 86 hesapta menü farkı yok, sayfa hatası 0. Ekran: 183, 184.
- Taban v173 1798103996-e11e. Önizleme https://claude.ai/artifact/AyVnaNrXEVG7hroQqP9HFf. Canlıya henüz alınmadı.

## v175 · 26.12.2026 · Çeyrek raporu alma kapatıldı
fabriq: "rapor almayı kapat", "çeyrek raporu alma işini". v174 (yeni bilgiler) canlıya alınmadı, bu iş onun yerine geçti.
- Görünmeyenler: firma hesabındaki "Çeyrek beyanı" şeridi; Ölçüm raporları'ndaki "IQState raporları" sekmesi (çeyrek onayı, yıllık rapor, beyan hatırlatması, gönderim listesi); firma kartındaki "Son beyan".
- Duranlar: Aylık ölçümler, "Üretime başladı" düğmesi, firmanın sözleri, bağlantı günleri, Ayarlar'daki bağlantı bilgisi. Sözlerin gerçekleşeni artık beyandan değil firma kaydından ve aylık ihracattan gelir.
- Hiçbir kayıt silinmedi. Geri açmak için iqstate bloğunda `IQS_Q = true` yapılır. Blok iqpark/ceyrek-kapali-v175/.
- Test: 86 hesapta bütün sayfalarda çeyrek raporu izi yok, menü farkı yok, sayfa hatası 0. Ekran: 185.
- Ana artifact 1798283730-ee7e (taban v173 1798103996-e11e). Önizleme https://claude.ai/artifact/Fo6sBodoAoMaAttsY3PVpa.

## v177 · 27.12.2026 · Bölge müdürü ana sayfası: "Çalışan bölgenin nabzı" (önizleme, onay bekliyor)
fabriq: "gelen ekrana göre ansayfanı dijitalize et". Örnek: İQOSTİM projesinin tanıtım filmi için çizdiği temsili IQPark ekranı (https://claude.ai/artifact/VKxMh4fAkcLbJjdLJ2d62J, iqpark-ekran-4k.jpg).
- Pano'nun üstünde koyu ekran: Üretici merkezde; Enerji, Tedarikçi, Lojistik, Teknopark, Üniversite, İhracat çevrede. Sağda Doluluk, İhracat, Üretim, Kümelenme. Bütün sayılar platform kayıtlarından; uydu noktaları gerçek kayıt sayısı (en çok 8).
- Düğüme basınca sağda o konunun sayıları, ilk 5 kaydı ve ekranına giden düğme. Kartlar kendi ekranını açar. Sağ üstteki iki düğme alttaki onay ve dikkat listelerini açar.
- Kaynaklar: Üretim = z.iqs.prod (üretime başlama günü) ile son 12 ayın ay sonu firma sayısı; Kümelenme = küme üyelerinin aylık ihracatı; İhracat = yıl içi / yıllık hedef; Doluluk hedefi z.ops.goals.
- Alttaki "Bölge sayıları"ndan yalnız Doluluk kartı kalktı (yukarıda var). Eski "Pano · bölge adı" başlığı kalktı. Başka hiçbir şey silinmedi.
- Yalnız Bölge müdürü hesaplarında (saha.e, saha.f). Test: 86 hesapta v175 ile karşılaştırma, menü farkı yok, sayfa hatası 0; dört dil; koyu tema; klavye. Telefon yapılmadı.
- Blok iqpark/nabiz-v177/ (build.py <taban> <çıktı> [onizleme|dbg]). Taban v175 1798283730-ee7e. Önizleme https://claude.ai/artifact/W3UgSWiBGK1PHVBR41Btce. Ekran: 187. Ana platforma ve canlıya alınmadı. v176 sunucu dalı ayrı; hangisi sonra çıkarsa öbürünün üstüne kurulmalı.

## v178 · 27.12.2026 · Dijital görünüm, birkaç sayfa (YALNIZ ÖNİZLEME, onay bekliyor)
İstek (fabriq): "bütün sayfalar adımlar modüller böyle dijitalize oluyor mu", "her buton ve diğerleri", "bir kaç sayfa yap göster bakalım".
- Ortak görünüm bütün sayfalarda: menü, iş adımları, düğmeler, tablolar, formlar, pencereler (html.nbskin). Koyu temada iş adımları çubuğunun beyaz kalması da burada düzeldi. "Açık" tema seçilirse eski görünüm gelir.
- Firmalar: sektör şeması (activity, employees, investment). Arıza ve talepler: gerçek hat ve parsel konumları, analyze() ile etkilenen firmalar, faultActions düğmeleri. Parseller: durum renkli yerleşim, doluluk, durum süzgeci, parcelActions; listedeki aynı durum çubuğu gizlendi.
- Kod: dijital-v178/ (taban v175 + v177 + v178). Önizlemeler: A8MgW2VYiB3RZ5pCnpN4F5 (Firmalar), EwCruKLS9yp9HdKPMrdkgc (Arıza), W8XarHfwiDAfzc5rHtT5Vd (Parseller).
- Kontrol: 86 hesap açıldı, menü farkı 0, hata 0; üç sayfanın düğmeleri ve dört dil denendi; 1180 ve 1920 genişlikte taşma yok; ayrıca ~18 sayfa yeni görünümde gözle bakıldı (Bölge müdürü). Resimler ekranlar/188-190.
- 28.12.2026 fabriq: "canlıya al" → v177 + v178 birlikte ana platformda (artifact 1798399355-6535, taban v175 1798283730-ee7e) ve Vercel main'de.
- Canlı öncesi okunurluk taraması (her görevden bir hesap, bütün sayfalar): giriş ekranındaki beyaz kartlar, parola kapısı başlığı, evrak etiketleri, kural etiketleri, zincir işaretleri düzeltildi. Yeni sayfada koyu sabit renk (#c0392b, #3567b7, #4a3cc0…) yazı rengi olarak kullanılmaz.
- Vercel: main f466af3. İlk canlı yayın Vercel tarafında beklemede kaldı (aynı anda dal ve main gönderilmişti); main ve dal birlikte gönderilmemeli, canlı kontrolü dosyanın kendisi okunarak yapılmalı (commit durumu dal önizlemesinin "success"ini gösterebilir).

## v179 · 29.12.2026 · Bütün sayfalarda dijital göstergeler (CANLIDA, fabriq "evet al" 29.12.2026)
İstek (fabriq): "bütün sayfalardaki göstergeleri bu sayfadaki (Pano) gibi dijital grafikli bir yapıya dönüştür. madde madde listeleme mümkün olduğunca az olsun".
- Her sayfa çizildikten sonra çalışan ortak dönüştürücü: sayı kutuları düğüm, kadran ve parlak ekrana; aylık sütunlar parlak eğriye; tabloların önüne durum ağı, halka ya da çubuk grafik gelir. Sayılar yalnız sayfadaki kayıttan okunur.
- Listeler kapalı başlar: "Listeyi aç N". Grafikteki parçaya tıklanınca liste o parçaya süzülmüş açılır. Arama yapılınca, simülasyonda ve yazdırmada liste açıktır.
- Bilerek değişmeyenler: açılan kartlar (firma kartı vb.), içine yazı yazılan tablolar, tek satırlık tablolar, yetki tablosu, harita, 3B görünüm, telefon görünümü. "Açık" tema eski görünümde kalır. Bir tablo dönüştürülmesin istenirse kabına `lsoff` sınıfı verilir.
- Kod: iqpark/gosterge-v179/ (gosterge-blok.js, build.py <taban> <çıktı> [onizleme [kullanıcı~sayfa]|dbg]); taban v178. Önizleme https://claude.ai/artifact/8PdBvCAabLERe9UFSLqPBt
- Test: giriş yapılabilen 43 hesap, 1.271 ekran, hata 0, taşma 0; menü farkı 0; dört dil örnek sayfalarda; 1180, 1440, 1920. Ekran: 194.

## Menü ayrımı · 29.12.2026 · Sol menü ile üst menü belirgin ayrıldı (v180, CANLIDA, fabriq "koy" 29.12.2026)
İstek (fabriq): "bunu platformda nasıl belirgin şekilde ifade ederiz", "ayırtedici görünüm için bir önizleme göster".
- Sol menünün başında altın "Bölge içi yönetim" (işletmecide "Şirket içi yönetim"), üst menünün başında turkuaz "Firma ve saha işleri" etiketi. Üst dört adım tek renk (eskiden dört ayrı renkti). Lacivert koyu zeminde görünmediği için sol taraf altın.
- Açılan sayfanın üst çizgisi, sayfa adı, sekmesi ve şema köşeleri kendi tarafının renginde. 1560 px'ten geniş ekranda başlıkta yol da yazar.
- Menüde yer değiştiren giriş yok. Firma, yatırımcı, müteahhit, ortak kurum ve platform hesapları değişmez.
- Kod: iqpark/menu-ayrim/ (ayrim-blok.js, build.py <taban> <çıktı> [onizleme|dbg]); taban v178, blok en sonda, sayfa şemalarına dokunmaz. Önizleme https://claude.ai/artifact/Jiyobnf8yftJUhu6D1SDU3
- Test: 86 hesap, menüdeki bütün sayfalar, hata 0, taşma 0 (1440); 1180 ve 1920; dört dil; açık tema. Ekran: 192, 193.
- 29.12.2026 v180: menü ayrımı v179 üstüne konup birlikte denetlendi (43 hesap, 1.271 ekran, hata 0, menü farkı 0); gösterge panelinin köşeleri de sayfanın kendi renginde. Yeni taban iqpark/menu-ayrim/index.html, ana artifact 1798535177-7469.

## v181 · 29.12.2026 · Şebeke ölçümleri: her türlü cihazdan veri alma (CANLIDA, fabriq "Koy, eskisiyle birleştir" 29.12.2026; ana artifact 1798555006-8eca)
İstek (fabriq): "şebeke ölçümleri arızalara bize nasıl gelecek", "hazırla", "her türlü veri alacak cihazlara uygun hale getir platformu".
- Ekran (İşletme adımı, Canlı saha izleme ile aynı yetki): "Canlı ölçüm" (harita, sınır çubukları, son bir dakika, beş adımlı yol) ve "Cihazlar" (cihaz → bölge sunucusu → şebeke; cihaz ekle, bağlanmamış ölçümü varlığa bağla, sınır koy). Bütün değerler örnek, ekranda yazıyor.
- Kural: ölçüm sınır dışında N saniye kalırsa arıza "Platform kuralı" adıyla açılır, dayanağı "Şebeke ölçümü" (yeni dayanak türü), alt sınırın altındaysa hattaki firmalara kesinti bildirimi gider. Aynı hatta açık arıza varsa yenisi açılmaz, ona eklenir. Normale dönünce kapanış onayı bekler; ölçüm hâlâ sınır dışındaysa kapatma gerekçe ister. Kapanınca firmalara hizmetin geri geldiği bildirilir.
- Eksik: ekran sunucuya henüz bağlı değil (kural tarayıcıda örnek değerle çalışıyor); arıza kayıtları veritabanına taşınmadan gerçek cihaz bağlanamaz; gerçek cihazla denenmedi.
- Kod: iqpark/sebeke-v181/ (sebeke-blok.js, sebeke-ceviri.js, build.py; taban v180). Önizleme https://claude.ai/artifact/DeegrAM9fNcdfcrA3MoxF4
- Test: sunucu 42/42; ekranda uçtan uca arıza, iş emri, mühendis onayı, kapanış; giriş yapılabilen 43 hesap, yetki farkı 0, hata 0, taşma 0 (1180, 1440, 1920); dört dil; açık tema. Ekran: 197, 198.
- Eski "Canlı saha izleme" ekranı bu ekranın "Tesisler" sekmesi oldu; içeriği, alarmı ve iş emri düğmesi aynı. Eski ekrana giden bağlar bu sekmeyi açar, menüde tek giriş var. Kayıt alanı z.sbk (z.olc Ölçüm raporlarının).
- Canlı öncesi: 43 hesap, 682 ekran, hata 0. Yeni taban iqpark/sebeke-v181/index.html.

## v182 · 29.12.2026 · Yeni logo her yerde (CANLIDA)
İstek (fabriq): "yeni logoları ilgili projelere ver her yerde güncelleme yapsınlar". Yalnız logo; renk, yazı tipi ve düzen değişmedi.
- Değişen yerler: sol menü, giriş ekranı, eski giriş düzenleri, parola kapısı, Pano başlığı, bölgenin web sitesi, aylık rapor başlığı, tanıtım sitesi (üst menü ve alt bilgi), sekme ve telefon simgesi.
- Koyu zeminde koyu zemin sürümü, açık zeminde normal sürüm (--iql1 / --iql2). Bölgenin web sitesi, parola kapısı ve rapor koyu temada da açık zeminli olduğu için normal logo kalır.
- Değişmeyenler: Pano şemasındaki düğüm halkaları (şema çizimi), IQSite (yeni logosu yok).
- Kaynak: IQ ailesi logo sayfaları (artifact 4kcomoQUqSK1uDomUyTVkp). Dosyalar iqpark/logo/, eski işaret logo/eski/. Kod iqpark/logo-v182/build.py (taban v181).
- Test: 43 hesap, 682 ekran, hata 0, taşma 0; açık ve koyu tema. Ekran: 200-203. Yeni taban iqpark/logo-v182/index.html.

## v183 · 30.12.2026 · Ortak görünüm (IQ ailesi kuralı) (CANLIDA, fabriq "İkisini de canlıya al" 30.12.2026)
İstek (fabriq): IQOSTİM'deki ortak görünüm denetiminin (artifact Kww585bFsBfGBVm7U3FSXm) IQPark düzeltmeleri; "gönder" 30.12.2026.
- Tanıtım sitesi: başlık Archivo, metin Inter, düğme köşesi 8 px ve yüksekliği 44 px, ana renk #008573; sağda dil seçimi (tr, en, ru, uz). Seçilen dil platformla ortak (osb.lang), /platform ve parola kapısı aynı dilde açılır.
- Platform: başlık Archivo, bütün düğme ve kutular 8 px köşe, en az 44 px. Altın sol menü ve koyu dijital tema değişmedi. Sekmeler, grafik parçaları, kartlar ve satır içi bağlantılar düğme sayılmaz. Parola kapısı siteyle aynı renkte.
- Yazı tipleri sayfaya gömülü (Archivo ve Inter artık Google'dan yüklenmez). Archivo'da Kiril harfi yok; Rusça başlıklar Inter.
- Telefon görünümü (≤700 px) düğme boyuna dokunulmadı, sitede dil seçimi telefonda görünmez.
- Kod: iqpark/ortak-v183/ (build.py, platform.css, tanitim.css, tanitim-dil.js, diller.json, f/, denetim.js; taban logo-v182). Canlıya: index.html → platform/iqpark.html, tanitim.html → tanitim-sitesi/iqpark-tanitim.html.
- Test: 43 hesap, 682 ekran, js hatası 0, taşma 0; 1180, 1440, 1920; dört dil; açık tema. Ekran: 205, 206.

## v184 · 31.12.2026 · Raporlar tek başlıkta, küçük menü etiketleri (CANLIDA, fabriq "al bakalım"; ana artifact 1798658323-ad61)
İstek (fabriq): "tek raporlar başlığı altında ikisini ayırsan"; adlar için "iş ve ölçüm raporları yanlış", sonra "Dönem raporları / Bölge göstergeleri" önerisine "yap bakalım".
- Sol menüde ayrı "Ölçüm raporları" girişi yok. Raporlar açılınca: Dönem raporları (eski Raporlar ve imzalar; işletmecide ayrıca Konsolide rapor), çizgi, Bölge göstergeleri (eski Ölçüm raporları). Bölüm başına tek sayfa olduğu için ayrıca bölüm başlığı yazılmadı.
- Yeni adlar menüde, sayfa başlığında, yetki tablosunda ve yardım metninde. Sayfa anahtarları (reports, olcum), yetkiler, ölçüm kodları ve dosya biçimi aynı.
- "Bölge kartları" sayfasını Operatör sürümünde hiçbir hesap görmüyor (önceden de böyle).
- Kod: iqpark/rapor-v184/build.py (taban ortak-v183/index.html). Test: 43 hesap, 682 ekran, hata 0, taşma 0 (1180, 1440); menüden ulaşılan sayfalar v183 ile aynı; dört dil; açık tema. Ekran: 208.
- Aynı önizlemeye eklendi (fabriq 30.12: "soldaki ve üstteki menüleri ayırmak için koyduğun kutucuklar büyük"): "Bölge içi yönetim" ve "Firma ve saha işleri" etiketleri kutusuz, simgesiz tek satır; alt yazı üzerine gelince çıkar, üst şerit inceldi. Test: 43 hesap, 682 ekran (1180), hata 0. Ekran: 209.

## v185 · 31.12.2026 · Saha takip S1: Alanlar ve atama (CANLIDA, fabriq kart: "Al"; ana artifact 1798676404-3516, Vercel main)
- Yeni sekme "Alanlar ve ekipler" (Saha takip'in yanında, anahtar `alanlar`, yetki `dispatch`): haritada basılı tutup alan çizilir ya da parsel parsel seçilir; her alana elektrik, su, yol ekibi verilir; ekip eklenir, şefi, üyeleri ve birimi seçilir. Ekibi olmayan alan kırmızı.
- Arıza (firma, telefon, şebeke ölçümü) kaydedilince iş emri açılır ve o alanın ekibine gider; alanın o işe bakan ekibi yoksa Saha takip'te operasyon merkezini bekler. Gaz ve fiber yol ekibine gider. Başka ekibe aktarma gerekçeyle; iz ve denetim kaydına düşer, yeni ekip adımlara baştan başlar.
- Düzeldi: arıza ekranında her işin Ekip-1'e gitmesi; ekip listelerinin 3 ekiple sabit olması; dayanak satırının tablo sütunlarını kaydırması.
- "Arızadan kapanışa" simülasyonunun 2. adımı, tur ve yardım metni yeni akışa uyarlandı.
- Kayıt: z.fld.area, z.fld.tm. Kod: iqpark/saha-v185/ (build.py, saha-blok.js, saha-ceviri.js, e2e.js, sim.js; taban rapor-v184). Test: 43 hesap, 687 ekran, js hatası 0, taşma 0 (1440 tr, 1180 ru, 1440 en açık tema); uçtan uca akışlar ve simülasyon senaryosu geçti. Ekran: 211, 212.

## v186 · 31.12.2026 · Başvurular tablosu sayfaya sığar (CANLIDA, fabriq kart: "Al, kalan 9 tabloyu da hazırla")
İstek (fabriq): "yatırımcıların müracaatı bölümü sayfaya sığacak şekilde tasarla, sayfayı sağ tarafa götürmeye gerek kalmasın".
- Yatırım başvuruları listesi 13 sütundan 6 sütuna indi, bilgi eksilmedi: faaliyet firmanın, iletişim başvuranın, alan ve kanal tahsis türünün, istihdam yatırımın, tarih ve not durumun altında. Onayla ve Reddet yan yana; dar ekranda alt alta.
- Kod: basvuru-v186/build.py (taban saha-v185/index.html). Önizleme https://claude.ai/artifact/TwpUMQYf3KXMLhWQ6e7cFp
- Test: sayfayı gören 6 hesap, 1180, 1440, 1920; dört dil; açık tema; uzun firma adı ve notla; kaydırma yok, js hatası 0. Ekran: 214.
- Aynı sorun 1440'ta bölge müdüründe 9 sayfada daha var: zincir, cproj, permits, requests, ruhsat, procure, uyeler, emerg, kvkk (dokunulmadı).

## v187 · 31.12.2026 · Bütün tablolar sayfaya sığar (CANLIDA, fabriq kart: "Al")
İstek (fabriq, v186 kartında): "Al, kalan 9 tabloyu da hazırla".
- Ortak kural: tablo sığmıyorsa hücre alt satıra iner; no, tarih, rakam ve durum bölünmez; yine sığmazsa sıkı düzen (tfit2, tfit3). Sığan tablonun ölçüsü değişmez. Sütun ve bilgi silinmedi. Firma simgesi adın solunda, ortada durur. Telefon görünümüne (≤700 px) dokunulmadı.
- 9 tablo (kazı izinleri, inşaat projeleri, talepler, ruhsat, satınalma, üyeler ve tesisler, acil durum, kişisel veriler, yatırım zinciri) dışında öbür hesaplardaki arıza, saha takip, pano, konsolide ve kiracı tabloları da aynı kuralla sığdı.
- Kod: tablolar-v187/build.py (taban basvuru-v186/index.html). Önizleme https://claude.ai/artifact/AxPyJoFzsmFrkmTk6p81u3
- Test: 1440'ta bütün hesaplar, 687 ekran, kaydırma 0, js hatası 0; bölge müdürü ve işletmeci 1180 ru, 1280 en, 1440 uz, 1920 tr. Ekran: 215.

## v188 · 31.12.2026 · Üst çubuk sade, menüler orantılı (CANLIDA, fabriq kart: "Al"; ana artifact 1798747568-049c)
İstek (fabriq): "profil çubuğundaki butonlar çok kalabalık, daha uygun yerlere kompakt şekilde koy"; "sol menü genişliği ile üst menü genişliği orantısız, her yer orantılı olsun".
- Üst çubukta yalnız bildirim zili ve profil var. Dil, tema, Faturalama anahtarı ve "Demoyu sıfırla" profil menüsünde. Bütün roller için geçerli.
- Marka alanı ile üst çubuk 60 px, "Bölge içi yönetim" ile "Firma ve saha işleri" 52 px; içerik ve ilk menü girişi aynı hizada. Sol menü 276 → 248 px. Üst menünün dört adımı eşit genişlikte; geniş ekranda çubuk, akış ve içerik aynı kenarlarda (en çok 1360 px).
- Düzeldi: profil menüsünde "Çıkış yap" Rusça "Выдать", Özbekçe "Chiqim qilish" görünüyordu (depo çıkışının çevirisi).
- 960 px ve altı görünüm değişmedi (390 ve 900'de ölçülerek karşılaştırıldı).
- Kod: ustcubuk-v188/ (build.py, all.js; taban tablolar-v187/index.html). Önizleme https://claude.ai/artifact/1N641XuHY17Z8vzwogGw8Z
- Test: 1440 tr bütün hesaplar 687 ekran, js hatası 0, taşma 0, tablo kaydırması 0; 1180 ru, 980 uz, 1280 tr (bölge müdürü, işletmeci); açık tema 1180. Ekran: 216, 217.
