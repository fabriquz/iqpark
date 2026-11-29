# Evraklar · IQPark uyarlama notu (v88, 18.10.2026)

Kaynak: `iqpark-ebys-devri.zip` (InvestPark v1.09 "Evraklar"). Kod olduğu gibi yapıştırılmadı; aynı mantık IQPark'ın kendi kullanıcı, rol, onay/imza ve menü yapısına bağlandı. Eski "Evrak ve arşiv" sayfasının yerini aldı.

## Olduğu gibi alınanlar
- Kullanıcı yalnız **Evraklar** sekmesini görür (Hujjatlar / Документы / Documents). Menüde Masam'ın hemen altında.
- Kayıt no değişmez: `OSB-<bölge kimliği>-<YY>/<yön>-<sıra>`. Yön 1 gelen, 2 giden, 3 iç, 4 karar/belge. Sıra her yıl 1'den başlar. Örnek: `OSB-Z13-26/1-0005`.
- Dosya planı: 10 kod ve varsayılan saklama süreleri. Süre sonu, evrak yılı + süre + 1, 1 Ocak'tan sayılır.
- Sürümler: eski sürüm silinmez, imzalı sürüm kilitli, her sürümün özeti tutulur.
- Erişim: kurum içi, birime özel, gizli.
- Havale: "Havale bekleyen" (Yönetim) ve "Birimime gelen" (birimler), sayaçlı.
- Yasal bekletme.
- Saklama ve imha: yalnız Yönetimin gerekçeli, dayanaklı, E-IMZO imzalı kararıyla. Dosya silinir; künye ve karar kalır. Daimi evrak ve bekletmedeki evrak imha edilemez.
- Arama: kayıt no, konu, gönderen, dış no, dosya adı ve özet.
- Süzgeçler: yön, tür, kanal ve yıl. CSV dışa aktarma ve künye indirme.
- Her evrakın kendi işlem kaydı ve kurumun işlem kaydı.

## IQPark'a uyarlananlar
| Pakette | IQPark'ta |
|---|---|
| `apMe`, `apOU`, kurum/birim | Kurum = bölge yönetimi (bölge kullanıcıları), Bakanlık (merkez, denetçi), operasyon merkezi (işletmeci). Birimler IQPark rolleri: Yönetim = bölge müdürü, teknik ve altyapı, firma hizmetleri, satınalma, istihdam, dış ticaret ve kümelenme vb. |
| `apRec`, `apDecide`, E-IMZO penceresi | IQPark onay akışı: `evr_imha` kuralı eklendi (Evrak imha kararı, onaylayan Yönetim, E-IMZO). Karar `KR-` numarasıyla karar kaydına ve denetim izine düşer. |
| Kanal "OSB yönetiminden aktarıldı" | Kanal **"InvestPark'tan aktarıldı"**. Bağlı kayıt satırı karşı taraf olarak InvestPark'ı gösterir. |
| Kendiliğinden düşen kaynaklar | Abonelik sözleşmeleri, borcu yoktur yazıları, kazı izinleri, çözülen arıza tutanakları, tamamlanan iş emri tutanakları, firma portalı talep ve şikâyetleri, tahsis kararları, kira sözleşmeleri, yatırım başvuruları, müdür onayları, imzalı raporlar, gelen-giden yazışma, denetim tutanakları |
| Bölge kodu `z3` | Bölge kimliği bölge kartlarıyla aynı (`miu.links` eşleşmesi, A → `z13`). Eşleşmemiş bölgede numara geçici olarak bölge harfiyle verilir (`OSB-B-…`) ve InvestPark aktarımı kapalı kalır. |
| InvestPark'a aktar | Evrak kartında düğme var; yalnız Yönetim kullanır, gizli evrakta görünmez. Biçim "yalnız bağlantı" ya da "kopya". Alışveriş mesajı aktarmadan önce gösterilir. Karşı numara döner, iki taraf eşler. |
| InvestPark'tan gelen | Yeni "InvestPark bağlantısı" sekmesi: gelen aktarım kutusu ("Kabul et ve kaydet"), numara eşleme tablosu ve son alışveriş mesajları. |
| Bakanlık / Operatör sürümü | Bölge ekranı iki sürümde aynıdır. Bakanlık sürümünde merkezin kendi defteri var ve ijro.gov.uz "Kontrollü · son gün" yalnız izlenir. Operatör sürümünde operasyon merkezinin kendi defteri var; dış kurum kanalı "resmî yazı" adını taşır. |
| Firma | Firma "Belgelerim"de kendi evrakını görür (gizli hariç). Bölgenin istediği belgeyi yükleyince belge Yönetime "Havale bekleyen" olarak düşer. |

## Çıkarılanlar ve nedenleri
- **Kurumlar arası zincir (hokimlik → Bakanlık):** IQPark'ta hokimlik kurumu yok.
- **Ayrı "Gelen-giden yazışma" sekmesi:** Evraklar'ın içinde. Yazışmalar aynı deftere düştü.
- **Eksik belge sekmesi:** Firma tarafında, Belgelerim'de kaldı.
- **Belge doğrulama sekmesi:** Arama kutusu özetle (hash) bulur.
- **Faturalar:** Kendiliğinden düşenlere alınmadı. E-fatura arşivi Muhasebe'de, her ay yüzlerce kayıt olur.
- **Platform ekibi ve şirket muhasebesi:** Kurumların evrakını göremez.

## Teyit edilecek (açık)
- Saklama süreleri ve dosya planı kodları varsayılandır. Ekranda "teyit edilecek" yazar. Özbekistan arşiv mevzuatı ve tip evrak listesinden teyit edilmeli.
- E-hujjat ve ijro.gov.uz bağlantısı simülasyondur.
- InvestPark aktarımı demoda simülasyondur; karşı numara burada üretilir.
- Dosyanın kendisi saklanmaz. Künye, sürümler ve özet tutulur. Saklama yeri, yedekleme ve şifreleme üretimde belirlenecek.
- Örnek evrak "örnek" etiketlidir.
