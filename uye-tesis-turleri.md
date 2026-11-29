# IQPark: Bölgedeki üye ve tesis türleri (öneri, 26.10.2026)

> Durum (08.11.2026): yedi paketin hepsi (P1, P5, P2b, P6, P2, P3, P4) platformda v137 olarak yayında.

Durum: **Öneri, fabriq'in onayını bekliyor.** Platformda hiçbir değişiklik yapılmadı.
**[Doğrulandı]** = kaynakta ya da platform kodunda var. **[Çıkarım]** = benim yorumum.

## Kısa sonuç

- Bugün platform bölgedeki herkesi tek tip "firma" sayıyor: bölge personeli dışında içeride yalnız **firma**, **müteahhit** ve **yatırımcı** rolleri var **[Doğrulandı: platform v118 kodu, `ROLES` listesi]**. Firma kaydında "ne tür bir kurum" alanı yok; yalnız bölge türüne göre "rezident / işletme / genç girişimci" adı değişiyor **[Doğrulandı]**.
- OSTİM'de ise bölgenin içinde fabrikaların yanında teknopark, üniversite, meslek koleji, kümeler, vakıf, kooperatif, spor kulübü, radyo, yatırım şirketi ve fon var **[Doğrulandı: ostim.org.tr]**. OSTİM'in Taşkent'te kurduğu Özbek-Türk OSB (ÖTOSB) planında 100 hektarın yaklaşık 70'i sanayi; kalanında otel, okul, üniversite, sağlık merkezi, AVM, fuar alanı, teknopark, iş merkezi, akaryakıt istasyonu ve lojistik merkezi var **[Doğrulandı: AA / Bengü Türk, 04.12.2024]**.
- Öneri: "Firma" yerine **Üye** (bölgede yer alan her kurum) ve **Tesis** (bölgedeki her bina/alan) diye iki kavram. Üyeler dört ana gruba ayrılır: **Üretim işletmeleri, Sosyal tesis işletmeleri, Eğitim kurumları, Teknoloji üreten tesisler**. Menü, portal ve raporlar gruba göre açılır ya da kapanır.

## 1. OSTİM'den öğrendiklerimiz

| OSTİM'de | Ne iş yapar | IQPark için anlamı |
|---|---|---|
| OSTİM OSB Müdürlüğü ve 12 hizmet birimi (imar, ruhsat, enerji, çevre-güvenlik, dış ticaret, dijital dönüşüm, yeşil dönüşüm, müşteri ilişkileri, istihdam ofisi) | Bölgeyi işletir | Bugünkü bölge birimleri zaten buna denk **[Doğrulandı]** |
| ~6.200 işletme, 17 sektör, 139 iş kolu, ~60.000 çalışan | Üretim ve hizmet | Firmaların çoğu fabrika değil, küçük atölye, yedek parça satıcısı ve hizmet işletmesi **[Çıkarım]** |
| OSTİM Teknopark A.Ş. ve ODTÜ-OSTİM Teknokent | Bölge içinde, kendi yönetimi ve kiracıları olan teknoloji alanı | "Bölge içinde bölge": kendi kiracısı, kendi raporu var **[Doğrulandı varlığı]** |
| OSTİM Teknik Üniversitesi (2017, OSTİM Vakfı kurdu; "Türkiye'de sanayi bölgesinde kurulan ilk üniversite") ve OSTİM OSB Teknik Koleji | Eğitim; sanayiyle staj ve proje | Okul bir "üye"dir; staj, mezun istihdamı ve ortak proje akar **[Doğrulandı varlığı]** |
| 7 küme (savunma-havacılık OSSA, iş makineleri İŞİM, medikal, raylı sistemler ARUS, yenilenebilir enerji, kauçuk, haberleşme) | Firmaları ortak projede toplar | Kümeler binası olmayan üyedir; platformda zaten küme modülü var **[Doğrulandı]** |
| OSTİM Vakfı, Kooperatif, Yatırım A.Ş., OSTİM Global, GSYF (fon) | Bölgenin iştirakleri | Operatör sürümünde "Şirket" altında iştirakler **[Çıkarım]** |
| Spor Kulübü, Radyo, Gazete | Sosyal ve kültürel | Bölgenin ortak tesisleri ve iletişim kanalı **[Çıkarım]** |

Özbekistan karşılıkları: IT Park ve teknoparklar, texnikum ve kasb-hunar maktabi (meslek okulu), üniversite şubeleri, bölgedeki bank filiali, yanğın xavfsizligi (itfaiye) ve gümrük noktaları **[Çıkarım]**.

## 2. Dört ana üye grubu (fabriq, 26.10.2026)

Bölgede giriş yapan her üye bu dört gruptan birine girer. Her grubun alt türleri var; menü, portal ve raporlar önce gruba, sonra alt türe göre ayarlanır.

| Grup | Alt türler | Örnek | Bölgede neyi var | Kim giriş yapar |
|---|---|---|---|---|
| **A · Üretim işletmeleri** | A1 Fabrika ve atölye · A2 Üretime hizmet veren işletme (lojistik, depo, yedek parça, bakım-onarım, akaryakıt) | Bugünkü "firma" | Parsel/bina, sayaç, çalışan | Firma yöneticisi, firma çalışanı |
| **B · Sosyal tesis işletmeleri** | B1 Kongre ve konferans merkezi (ayrı bölüm, aşağıda) · B2 Kreş · B3 Spor ve kültür tesisi · B4 Yemekhane ve kafeterya · B5 Otel ve misafirhane · B6 Sağlık merkezi ve iş sağlığı birimi · B7 Cami, AVM ve çarşı | ÖTOSB planındaki otel, sağlık merkezi, AVM, fuar alanı | Bina | Tesis sorumlusu; tesis bölgenin kendisinin ise bölge personeli, kiracı işletiyorsa işletmecinin yöneticisi |
| **C · Eğitim kurumları** | C1 Üniversite ve fakülte · C2 Meslek okulu (texnikum, kasb-hunar maktabi, OSTİM Teknik Koleji benzeri) · C3 Eğitim ve sertifika merkezi | OSTİM Teknik Üniversitesi | Kampüs, atölye, lab | Okul yöneticisi, staj koordinatörü |
| **D · Teknoloji üreten tesisler** | D1 Teknopark ve kuluçka yönetimi (alt kiracıları var) · D2 Teknoloji ve Ar-Ge firması, girişim · D3 Firmanın Ar-Ge merkezi, test ve kalibrasyon labı | OSTİM Teknopark, ODTÜ-OSTİM Teknokent, IT Park rezidenti | Ofis, lab, bina | Teknopark müdürü, girişim yöneticisi, lab sorumlusu |

Gruplara girmeyen ama bölgede yer alanlar, üye değil **bağlı kurum** olarak kalır:

- **Kamu şubeleri:** itfaiye, karakol, gümrük noktası, vergi, banka şubesi. Bugünkü entegre kurum hesabıyla giriş yapar; bölgedeki binası için sayaç ve aidat kaydı açılır.
- **Kümeler, vakıf, kooperatif:** binası yoktur; bugünkü küme modülünde kalır, üyeleri A ve D gruplarından gelir.

Bölge türüne göre varsayılan gruplar: EIZ ve KSZ'de A ve B; gençlik bölgesinde A; teknoparkta D (ve C); büyük OSB ve özel sanayi bölgesinde dördü birden **[Çıkarım]**.

## 3. Tesis kavramı

Tesis = bölgedeki bina ya da alan. Her tesisin bir **kullanım türü** (üretim, ticari, eğitim, sosyal, sağlık, idari, lojistik, teknopark binası) ve bir **sahibi** olur:

- **Üyenin tesisi:** Fabrika binası, okul kampüsü. Sayaç, aidat, ruhsat bugünkü gibi.
- **Bölgenin ortak tesisi:** Kreş, spor salonu, yemekhane (kongre ve konferans merkezi ayrı bölüm, aşağıda). Bölge işletir; rezervasyon, kayıt ve (Operatör sürümünde) gelir takibi gerekir.

### Kongre ve konferans merkezi: bölgenin ayrı bir bölümü (fabriq, 26.10.2026)

Konferans ve kongre salonu bir ortak tesis satırı değil, bölgenin kendi **bölümü** olarak kurgulanır. Kendi sorumlusu, takvimi ve geliri olur.

- **Salonlar:** her salonun kapasitesi, düzeni (tiyatro, sınıf, U, gala), teknik donanımı (ses, projeksiyon, simultane çeviri kabini, canlı yayın) ve fiyatı.
- **Rezervasyon:** üyeler portaldan ister (üye indirimi ya da yıllık ücretsiz kotası); dışarıdan kurum ve şirketler bölge sitesinden ister. Sorumlu onaylar, çakışmayı takvim engeller.
- **Etkinlik yönetimi:** bölgenin kendi etkinlikleri (iş forumu, fuar, B2B eşleştirme günü, eğitim ve seminer, hokimlik toplantısı), katılımcı kaydı, QR'lı giriş (Giriş ve ziyaretçi modülüne bağlı), yaka kartı, anket.
- **Yan hizmetler:** ikram ve yemek (yemekhane ya da dış firma), teknik ekip, temizlik ve güvenlik iş emri (Operasyon'a düşer).
- **Para:** teklif, sözleşme, fatura ve tahsilat; Operatör sürümünde ayrı gelir merkezi, Hokimlik sürümünde bölge müdürlüğünün gelir kalemi.
- **Rapor:** doluluk oranı, etkinlik ve katılımcı sayısı, gelir; hokimlik panosunda "bölgede yapılan etkinlikler".
- **Rol:** **Kongre ve etkinlik sorumlusu** (bölge personeli). OSTİM'in 28.11.2024'te Taşkent'te düzenlediği Özbekistan-Türkiye İş Forumu bu bölümün tipik işi **[Doğrulandı: forum; Çıkarım: kurgu]**.

Haritada ve parsel planında tesisler türe göre renklenir; "parsel" yalnız sanayi tahsisi için kalır **[Çıkarım]**.

## 4. Roller

Yeni roller (bölge tarafı):

- **Sosyal tesisler sorumlusu:** ortak tesislerin takvimi, kreş kayıtları, yemekhane.
- **Eğitim ve istihdam koordinatörü:** bugünkü İstihdam birimine eklenebilir; staj ve işbaşı eğitim eşleştirmesi.

Üye tarafı (bugünkü tek "firma" rolü yerine):

- **Üye yöneticisi:** her şeyi görür, kendi kullanıcılarını açar.
- **Üye çalışanı:** sınırlı; misafir daveti, İSG bildirimi, tesis rezervasyonu, kreş başvurusu.
- **Teknopark müdürü:** mini işletmeci paneli; kendi kiracıları, kira, kuluçka, aylık rapor.
- **Okul staj koordinatörü:** staj ilanları, öğrenci yerleştirme, ortak projeler.

Öğrencilerin ve çalışanların ayrı ayrı giriş yapması bu pakette yok; onlar mobil uygulamadan (çalışan bölümü var) erişir **[Çıkarım]**.

## 5. Modül-tür eşlemesi

● açık · ○ isteğe bağlı · – kapalı

| Modül | A1 Fabrika | A2 Hizmet | B Sosyal | B6 Sağlık | C Eğitim | D1 TP yönetimi | D2 Teknoloji firması | D3 Ar-Ge, lab |
|---|---|---|---|---|---|---|---|---|
| Parsel, tahsis, teşvik ve yükümlülük | ● | ○ | ○ (yatırımcıysa) | ○ | ○ | ● | – (teknopark üzerinden) | ○ |
| Sayaç, fatura, aidat | ● | ● | ● | ● | ● | ● | ○ (teknopark üzerinden) | ● |
| Arıza ve hizmet talebi | ● | ● | ● | ● | ● | ● | ● | ● |
| Misafir, araç, tır | ● | ● | ○ (misafir) | ○ | ● | ● | ● | ● |
| İSG ve çalışma izinleri | ● | ○ | ○ | ○ | ○ (atölye, lab) | ● | – | ● |
| Sıfır atık | ● | ○ | ○ | ● (tıbbi atık) | ○ | ● | ○ | ● (kimyasal) |
| Enerji karnesi | ● | ○ | ○ | – | ○ | ● | – | ○ |
| **Dış ticaret ve kümelenme** başlığı › **Dış ticaret** modülü (ihracat panosu, Made in Uzbekistan, destek planı) | ● | ○ | – | – | – | ○ | ● (yazılım ve hizmet ihracatı) | – |
| **Dış ticaret ve kümelenme** başlığı › **Kümelenme** modülü (küme üyeliği, zincir, tedarikçi eşleştirme) | ● | ● | – | – | ● (kümenin eğitim ortağı) | ● | ● | ● |
| Zincir, eşleştirme, kapasite paylaşımı | ● | ● | – | – | ○ (lab, atölye) | ○ | ● | ● (test hizmeti satar) |
| İstihdam, staj, işbaşı eğitim | ● | ● | ○ | ○ | ● (yönetir) | ○ | ● | ● |
| Tadilat ve yazı talepleri | ● | ● | ● | ● | ● | ● | – | ● |
| Plan-gerçekleşme (iş yeri, yatırım) | ● | ● | ○ | – | – | ● | ● | ○ |
| Teknopark: kiracı, kuluçka, Ar-Ge raporu | – | – | – | – | ○ | ● (yönetir) | ● | ● |
| Ortak tesis ve kongre rezervasyonu, kreş kaydı | ● | ● | ● (yönetir) | ● | ● | ● | ● | ● |
| Anket ve hizmet karnesi | ● | ● | ● | ● | ● | ● | ● | ● |

Raporlar: Hokimlik sürümündeki iş yeri, yatırım ve ihracat göstergeleri A ve D gruplarını ayrı ayrı sayar. B için doluluk, etkinlik ve kreş kapasitesi; C için öğrenci, stajyer ve bölgede işe giren mezun; D için girişim, Ar-Ge projesi ve patent göstergeleri eklenir. Operatör sürümünde B grubu ayrı gelir kalemidir **[Çıkarım]**.

### Dış ticaret ve kümelenme: aynı başlık, iki ayrı modül (fabriq, 26.10.2026)

Bugün ikisi tek sayfada sekme olarak duruyor ("Dış ticaret ve kümeler"). Öneri: menüde **Dış ticaret ve kümelenme** başlığı kalır, altında iki ayrı modül olur. Her biri ayrı lisanslanır, ayrı açılır ve ayrı rol alır:

- **Dış ticaret:** ihracat panosu, firma ihracat kartı ve aylık beyan, Made in Uzbekistan, ihracat destek planı. Rolü: Dış ticaret uzmanı.
- **Kümelenme:** kümeler, küme üyeliği ve başvurusu, tedarik zinciri halkaları, tedarikçi-alıcı eşleştirme, vitrinde aranan yatırımlar, kapasite paylaşımı. Rolü: Küme koordinatörü (yeni; bugün bu iş Dış ticaret uzmanında).
- Ortak noktalar başlıkta kalır: kümelere göre ihracat tablosu iki modülden de görünür.

## 6. Bugünkü platformdaki boşluklar

1. Firma kaydında üye türü yok; okul, kreş ya da banka şubesi kaydedilse de fabrika gibi görünür, iş yeri ve ihracat raporlarını bozar **[Doğrulandı: kayıt alanları]**.
2. Tek "firma" rolü var; üye içinde yönetici ve çalışan ayrımı yok **[Doğrulandı]**.
3. Teknopark yalnız bir **bölge türü**; bir OSB'nin içindeki teknopark ve onun kiracıları kurgulanamıyor **[Doğrulandı]**.
4. Bölgenin ortak tesisleri (kreş, salon, spor) için ekran yok; "kreş" yalnız rakip analizi metinlerinde geçiyor **[Doğrulandı]**.
5. Eğitim kurumu ile firma arasında staj ve mezun akışı yok; İstihdam modülü yalnız iş ilanı tarafında **[Çıkarım, ayrıntısı kontrol edilecek]**.
6. Entegre kurumlar (banka, itfaiye, gümrük) bölge dışı kabul ediliyor; bölgedeki şubesinin binası, sayacı, aidatı yok **[Doğrulandı: rol listesi]**.

## 7. Uygulama paketleri (her biri ayrı onay ister)

| Paket | İçerik | Büyüklük |
|---|---|---|
| **P1 · Dört üye grubu ve tesis kaydı** | Grup ve alt tür alanı, "Firmalar" sayfası "Üyeler ve tesisler" olur (türe göre filtre), tesis kullanım türü, portal ve menünün türe göre açılması, raporların yalnız ilgili türleri sayması, demoya Bölge A'da 1 teknopark (3 girişim), 1 meslek okulu, 1 kreş, 1 sağlık merkezi, 1 banka şubesi, 1 lojistik firması | Orta (temel paket, diğerleri buna bağlı) |
| **P2 · Ortak tesisler** | Tesis kartı, salon ve spor rezervasyonu, kreş kayıt ve bekleme listesi, yemekhane; Sosyal tesisler sorumlusu rolü; Operatör sürümünde tesis geliri | Orta |
| **P2b · Kongre ve konferans merkezi** | Bölgenin ayrı bölümü: salonlar, rezervasyon (üye ve dışarıdan), etkinlik ve katılımcı kaydı, QR giriş, yan hizmet iş emirleri, teklif-fatura, doluluk ve gelir raporu; Kongre ve etkinlik sorumlusu rolü | Orta |
| **P3 · Eğitim ve sanayi köprüsü** | Okul portalı, staj ve işbaşı eğitim ilanları, öğrenci yerleştirme, ortak proje ve lab hizmeti; hokimlik raporunda stajyer ve mezun istihdamı | Orta |
| **P4 · Bölge içi teknopark** | Teknopark müdürünün mini işletmeci paneli: kiracılar, kira ve ortak gider, kuluçka, aylık Ar-Ge ve muafiyet raporu (ARGEPORTAL benzeri) | Büyük |
| **P6 · Dış ticaret ve kümelenmeyi ayırmak** | Aynı başlık altında iki modül, ayrı lisans ve menü, Küme koordinatörü rolü | Küçük |
| **P5 · Üye içi roller** | Üye yöneticisi ve üye çalışanı ayrımı, üyenin kendi kullanıcılarını açması | Küçük |

Sıra (fabriq, 26.10.2026): **P1 → P5 → P2b → P6**; P2, P3, P4 sonra. Kurulum fabriq "başla" deyince.

## 8. OSTİM'de nasıl çözülmüş (fabriq'in sorusu, 26.10.2026)

| Konu | OSTİM'de | IQPark için ders |
|---|---|---|
| **Üye türü ve tesis kaydı** | Türk OSB mevzuatı üyeyi faaliyetine göre değil, **mülkiyetine göre** ayırır: *katılımcı* (parsel tahsis ya da satış alan) ve *kiracı* (katılımcının tesisini kiralayan) **[Doğrulandı: OSB Uygulama Yönetmeliği md. 3]**. Faaliyet imar alanıyla ayrılır: sosyal, idari ve teknik alanlar OSB'nin "ortak kullanım alanı"dır; küçük imalat, ticaret, eğitim ve sağlık "hizmet ve destek alanı"nda katılımcı ya da kiracı olarak yapılır **[Doğrulandı]**. Teknopark ve üniversite ayrı tüzel kişidir (A.Ş., vakıf üniversitesi), OSB'nin ekosistem kurumudur **[Doğrulandı varlığı]**. | Üye kaydında **iki eksen** olmalı: hukuki ilişki (tahsis sahibi / kiracı / bölgenin kendi tesisi) ve faaliyet grubu (4 grup). P1'e eklenir **[Çıkarım]**. |
| **Üye içi roller** | online.ostim.org.tr ve mobil uygulamada firma girişi var: abonelik, fatura ve tüketim, borcu yoktur ve banka yazısı, ruhsat, imar, dilekçe, işlem sonrası anket **[Doğrulandı]**. Bir firmada birden çok kullanıcı ya da rol olup olmadığını kaynaklar söylemiyor. OSB arka ofisi LioX ERP **[Doğrulandı]**. | OSTİM'de örnek yok; IQPark burada önde olabilir **[Çıkarım]**. |
| **Kongre merkezi** | OSB müdürlüğünün 11 biriminde kongre merkezi yok **[Doğrulandı: OSB Müdürlüğü sayfası]**. Büyük etkinlikler OSTİM Teknik Üniversitesi'nde yapılıyor ve üniversitenin kendi etkinlik kayıt sitesi var (conference.ostimteknik.edu.tr) **[Doğrulandı]**. Taşkent ÖTOSB planında kongre ve fuar alanı ayrı tesis **[Doğrulandı]**. | Kongre merkezi bölgenin bölümü olsun, ama işletmecisi bölge, bir iştirak ya da bir üye (örneğin üniversite) olabilsin **[Çıkarım]**. |
| **Dış ticaret ve kümelenme** | Dış Ticaret Koordinatörlüğü ve Dış Ticaret İstihbarat Merkezi OSB müdürlüğünün birimi **[Doğrulandı]**. Kümeler ayrı **dernek**; örneğin OSSA 2008'de OSTİM öncülüğünde kuruldu, Türkiye'nin her yerinden 300'den fazla üye firması var **[Doğrulandı]**. Sitede ikisi "Geliştirici hizmetler" çatısı altında **[Doğrulandı]**. | fabriq'in kararıyla aynı: ayrı modül, aynı başlık. Ek: küme üyeleri bölge dışından da olabilir; Kümelenme modülü bölge dışı üye kaydı almalı **[Çıkarım]**. |

Kaynaklar: [OSB Uygulama Yönetmeliği](https://www.alomaliye.com/2019/02/02/organize-sanayi-bolgeleri-uygulama-yonetmeligi-2/), [OSTİM online hizmetler](https://ostim.org.tr/news/industrial-zone-services-are-easier-with-just-one-click), [OSTİM web ve mobil](https://ostim.org.tr/news/osb-offers-its-services-via-web-and-mobile), [OSB Müdürlüğü](https://ostim.org.tr/institutional/osb-directorate), [Uyumsoft · OSTİM](https://www.uyumsoft.com/haber/ostim-is-sureclerini-uyumsoft-erp-ile-yonetiyor), [OSTİM Teknik Üniversitesi etkinlik sitesi](https://conference.ostimteknik.edu.tr/en/event/2023-2024-opening-ceremony-6515/register), [OSSA](https://ostim-savunma-ve-havacilik-kumelenmesi-dernegi.idef.com.tr)

## 9. OSTİM ekosistemi IQPark'ta nerede (fabriq'in listesi, platform v122, 26.10.2026)

| OSTİM'de | IQPark'ta bugün | Durum | Nereye girer |
|---|---|---|---|
| OSTİM OSB (yönetim ve hizmet birimleri) | Bölge ve bölge birimleri; v122'de İstihdam, Dijital ve Yeşil dönüşüm birimleri | Var | — |
| OSTİM İstihdam Ofisi | İstihdam ofisi birimi, üniversite iş birliği talepleri | Var | — |
| OSTİM Vakfı, OSTİM Kooperatifi | Kurucu ve ortak kuruluş türü yok | Eksik | Bağlı kurum türü "vakıf / kooperatif" (P1) |
| OSTİM Yatırım, Proje Teknoloji, Global, Spare Parts, GSYF, Prota | İştirak kaydı yok | Eksik | Operatör sürümü › Şirket › İştirakler (yeni öneri) |
| OSTİM Teknik Üniversitesi, OSTİM OSB Teknik Koleji | İstihdam ofisinde üniversite iş birliği var; okul üye olarak giriş yapamıyor | Kısmen | C grubu (P1), eğitim-sanayi köprüsü (P3) |
| Ostim Teknopark, ODTÜ-OSTİM Teknokent | Teknopark yalnız bölge türü | Eksik | D grubu (P1), bölge içi teknopark (P4) |
| OSTİM Spor Kulübü | Yok | Eksik | B grubu sosyal tesis (P1, P2) |
| OSTİM Radyo, Dış Ticaret Günlüğü | Basın ve duyurular var; yayın kanalı yok | Kısmen | Basın birimine "yayın kanalları" (küçük ek) |
| 7 küme (ARUS, Enerjik, HTK, OSSA, İŞİM, Medikal, Kauçuk) | Küme modülü ve küme üyeliği var; kümenin kendi koordinatör girişi ve bölge dışı üye yok | Kısmen | Kümelenme modülü (P6) |

Not: "Prota"nın OSTİM ekosistemindeki rolünü doğrulamadım; listede iştirak olarak varsaydım **[Çıkarım]**.

## Kaynaklar

- OSTİM OSB ana sayfa, hizmet birimleri, kümeler ve ekosistem: [ostim.org.tr](https://www.ostim.org.tr)
- OSTİM rakamları ve kümeler: [Ostim Teknopark · OSTİM](https://ostiminp.ostimteknopark.com.tr/tr/ostim), [OSTİM Teknik Üniversitesi · Ostim Hakkında](https://www.ostimteknik.edu.tr/en/ostim-hakknda)
- OSTİM Teknik Üniversitesi kuruluşu: [BirGün](https://www.birgun.net/haber/sanayi-golgesinde-universite-egitimi-598307), [Vikipedi](https://tr.wikipedia.org/wiki/OST%C4%B0M_Teknik_%C3%9Cniversitesi)
- Taşkent ÖTOSB planı: [Bengü Türk / AA, 04.12.2024](https://www.benguturk.com/ekonomi/ostim-organize-sanayi-bolgesi-modelini-ozbekistana-tasiyor-175288h)
- Mevcut yapı: bolge-turleri.md, surum-kullanicilari.md, bakanlik-rol-matrisi.md, rakip-analizi.md, gece-gelistirme-gunlugu.md (v118)
