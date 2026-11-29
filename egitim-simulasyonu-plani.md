# IQPark eğitim simülasyonu: plan (28.11.2026, onay bekliyor)

Kapsam: yalnız Operatör sürümü. Platformda hiçbir şey değiştirilmedi.

## Bugün platformda ne var (canlı sürüm 1795468955-ee5c incelendi)

| Var olan | Ne yapıyor | Eğitim için neden yetmiyor |
|---|---|---|
| **Tanıtım turu** (kullanıcı seçim ekranında "Tanıtım turu" düğmesi) | 7 adım. Her adımda başka bir demo hesabıyla girip o rolün ekranını açar, altta anlatım kartı gösterir (İşletmeci, Kiralama, Dış ticaret, Saha müdürü, Operasyon, Saha ekibi, Kiracı firma). | Seyirlik bir anlatım. Kullanıcıya görev vermez, ne yaptığını kontrol etmez, yanlışı göstermez. Satış toplantısı için yapıldı. |
| **Ortak demo verisi** | Bütün izleyiciler aynı veriyi görür; birinin açtığı talep herkesin ekranına düşer. | Bir kişinin denemesi herkesin demosunu kirletir. Yanlış onay, silinen kayıt herkese yansır. |
| **"Demoyu sıfırla"** | Bütün demo verisini başa alır. | Herkes için sıfırlar; tek kişinin tek alıştırmasını baştan almak için kullanılamaz. |
| **Simüle bağlantılar** | SMS, Telegram, banka, soliq.uz, E-IMZO, ödeme zaten "simülasyon" olarak çalışıyor. | Bu iyi bir zemin: eğitimde dışarıya hiçbir şey gitmez. |

Sonuç: platformda **eğitim simülasyonu yok**. Tanıtım turu var ama o göstermek için, öğretmek için değil.

## Hedef

Kullanıcı gerçek ya da ortak kayda dokunmadan, kendine ait bir kopya üzerinde, rolüne göre görevli alıştırmalar yapar. Her adımda platform ne yapacağını söyler, doğru yapıp yapmadığını kontrol eder, yanlışta nedenini açıklar. Alıştırmayı tek tuşla baştan alıp istediği kadar tekrar eder.

## Paketler (her biri ayrı onaylanır)

### E1 · Eğitim alanı (temel, diğerleri buna dayanır)
- Üst çubukta "Eğitim modu" anahtarı. Açılınca ekranın üstünde belirgin bir şerit: "Eğitim alanındasınız, yaptıklarınız kaydedilmez".
- Eğitim modunda veri, ortak demonun bir kopyasıdır ve **yalnız o kişinin tarayıcısında** tutulur. Ortak demoya ve başkasının ekranına hiçbir şey yazılmaz.
- "Baştan al" düğmesi yalnız kişinin kendi kopyasını sıfırlar.
- Bildirim, SMS, banka, imza gibi işler eğitimde de simülasyondur; ek olarak "eğitim" etiketi taşır.
- Gerçek kurulumda karşılığı: her müşteriye ayrı bir eğitim ortamı (gerçek veriden bağımsız).

### E2 · Görevli alıştırma motoru + ilk 4 senaryo
- Alıştırma kartı: amaç, adım listesi, ilerleme. Sıradaki düğme ya da alan vurgulanır.
- Her adımın kontrolü veriye bakar (ör. "iş emri doğru ekibe atandı mı"). Doğruysa sonraki adım açılır; yanlışsa kısa açıklama ve ipucu çıkar, kullanıcı geri dönüp yeniden dener.
- Bitişte özet: süre, hata sayısı, "Yeniden dene" ve "Sonraki alıştırma".
- İlk 4 senaryo (en sık kullanılan işler):
  1. Operasyon merkezi: firmadan gelen arızayı iş emrine çevir, ekibe ata, kapanışı onayla.
  2. Saha ekibi: telefonda iş emrini al, fotoğrafla kapat.
  3. Kiracı firma: faturayı öde, arıza bildir, misafir davet et.
  4. Satınalma: talep, teklif karşılaştırma, sipariş, teslim, e-fatura eşleştirme.

### E3 · Rol bazlı senaryo kütüphanesi (kalan roller)
| Rol (demo hesabı) | Alıştırma |
|---|---|
| Saha müdürü (saha.e) | Onay masası: satınalma onayı, bütçe dışı engelle karşılaşma ve ödenek aktarımı |
| Kiralama ve satış (kiralama) | Boş alana teklif ver, kira sözleşmesine çevir, yenileme |
| Muhasebe (muhasebe) | Banka ekstresini eşleştir, gelen e-faturayı kabul et, aylık KDV beyanı |
| Finans (finans.e) | Gecikmiş fatura hatırlatması, teminat mektubu takibi |
| Hukuk (hukuk.merkez) | Sözleşme hazırla, imzaya gönder, yenileme uyarısı |
| Mühendis (muhendis.e) | Bakım takvimi, geciken bakımı iş emrine çevir |
| İK | İşe alım özlük dosyası, işten çıkış |
| Yatırımcı / müteahhit (yatirimci.e, muteahhit.e) | Başvuru, inşaat izni adımı, kabul muayenesi |
| İşletmeci (isletmeci) | Sahaları karşılaştır, geride kalan sahaya talimat ver |

Her rolde bilerek hatalı bir durum da olur (ör. bütçe yetmiyor, eksik evrak, kara listedeki tedarikçi) ki kullanıcı gerçek hayattaki engeli eğitimde görsün.

### E4 · Eğitim karnesi ve işe başlama listesi
- Kişinin tamamladığı alıştırmalar, süre, hata sayısı.
- Saha müdürü ekibinin hangi alıştırmaları geçtiğini görür.
- Yeni kullanıcıya rolüne göre "işe başlamadan önce" zorunlu alıştırma listesi.
- Not: karnenin yöneticiye görünmesi için ilerleme kişinin tarayıcısından ortak depoya yazılmalı (yalnız ilerleme, veri değil).

### E5 · Yapay zekâ eğitmen (isteğe bağlı)
- Alıştırma sırasında "Takıldım" düğmesi: platformdaki YZ asistanı o adımı ekrandaki duruma göre açıklar.
- Kullanıcı kendi sorusundan yeni bir alıştırma isteyebilir ("bana tır randevusu alıştırması ver").

## Önerilen sıra
E1 → E2 → E3 → E4 → (E5). E1 tek başına da işe yarar: kullanıcı serbestçe dener, ortak demo bozulmaz.

## fabriq'in kararları
1. Eğitim verisi nerede dursun: kişinin tarayıcısında (önerim, herkes kendi kopyasıyla çalışır) mı, ortak demonun içinde ayrı bir "Eğitim sahası" olarak mı?
2. Eğitim nereden açılsın: üst çubukta anahtar (önerim) mı, kullanıcı seçim ekranında ayrı düğme mi, ikisi de mi?
3. Tanıtım turu ayrı kalsın mı (önerim: kalsın, satış için) yoksa alıştırmalara mı dönüşsün?
4. E2'deki ilk 4 senaryo doğru mu, değiştirmek istediğin var mı?
5. E4 (yöneticiye görünen eğitim karnesi) ve E5 (YZ eğitmen) istiyor musun?
