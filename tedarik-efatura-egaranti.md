# IQPark: Tedarik, satın alma, e-fatura ve e-garanti (öneri, 26.10.2026)

Durum: **Öneri, fabriq'in onayını bekliyor.** Platformda hiçbir değişiklik yapılmadı.
**[Doğrulandı]** = proje dosyalarında var. **[Çıkarım]** = benim yorumum, sahada teyit gerekir.

## Bugün platformda ne var

| Konu | Durum |
|---|---|
| Tedarik merkezi / satın alma | **Yok.** Yalnız bütçe kontrolünde "satınalma açma" adımı var: tutar ödenekten taahhüt olarak düşülür (v115) **[Doğrulandı]** |
| Tedarikçi bulma | Dış ticaret › "Zincir ve eşleştirme": firmalar arası alıcı-satıcı eşleştirme (ekran 44) **[Doğrulandı]** |
| Fatura | Aidat, kira, sayaç faturası var; resmî e-faktura yok, plan 1C ve e-faktura sağlayıcısına bağlanmak (rakip-analizi.md) **[Doğrulandı]** |
| E-garanti | **Hiçbir yerde yok.** |

## 1. Tedarik merkezi ve satın alma (iki katman)

**A. Bölge yönetiminin kendi alımları** (Şirket › Satın alma; iki sürümde de)
- Talep: birim ihtiyacı yazar, bütçe kontrolü (v115) otomatik çalışır, onay akışı.
- Teklif toplama (RFQ): en az 3 tedarikçiye istek, gelen teklifleri yan yana karşılaştırma tablosu.
- Sipariş ve teslim alma: sipariş, kısmi/tam teslim, depo girişi, gelen faturayla üçlü eşleştirme (sipariş, teslim, fatura).
- Tedarikçi sicili: STIR (vergi no), banka, belgeler, puan (zamanında teslim, kalite), kara liste.
- Hokimlik sürümünde devlet işletmesi alımları için: büyük alımlar devlet ihale sistemine (UZEX xarid portalı) yönlendirilir, IQPark yalnız takip eder **[Çıkarım: kamu alım yasası kapsamı teyit edilmeli]**.

**B. Bölge içi tedarik merkezi** (firmalar için, asıl değer burada)
- Bölge pazarı: firmalar ürün/hizmet ilanı verir; bölge içi firmalar önce birbirinden alır (Zincir ve eşleştirme'nin genişlemesi).
- Ortak alım: aynı hammaddeyi alan firmaların talebi birleştirilir (enerji, ambalaj, kimyasal, iş güvenliği malzemesi), toplu fiyat.
- Bölge ihaleleri: yönetim bölge adına hizmet ihalesi açar (temizlik, güvenlik, nakliye), firmalar teklif verir.
- Hokimlik panosunda: "bölge içi tedarik oranı" ve "yerelleştirme" göstergesi **[Çıkarım: hokimliklerin yerelleştirme hedefleriyle uyumlu]**.

## 2. E-fatura (e-faktura)

- Özbekistan'da e-faktura zorunlu ve Soliq (Vergi Komitesi) altyapısı üzerinden, yetkili operatörlerle (Didox, Faktura.uz, Soliq'in kendi portalı) çalışıyor **[Çıkarım: güncel operatör listesi teyit edilmeli]**.
- Öneri: IQPark kendisi operatör olmaz; **bir operatörün API'sine bağlanır**.
  - Giden: aidat, kira, sayaç faturası IQPark'ta hazırlanır, E-IMZO ile imzalanıp operatöre gönderilir, durum (kabul/ret) geri gelir.
  - Gelen: tedarikçi faturaları operatörden çekilir, satın alma siparişiyle eşleşir, bütçe kontrolünden geçip onaylanır.
  - Yan belgeler: e-ishonchnoma (vekâletname) ve e-TTN (sevk irsaliyesi), aynı operatörle **[Çıkarım]**.
- 1C: muhasebe fişleri 1C'ye aktarılır (dosya ya da 1C HTTP servisi); IQPark muhasebenin yerine geçmez.
- Önce bir operatör seçilip API ve fiyatı öğrenilmeli. Didox en olası aday **[Çıkarım]**.

## 3. E-garanti: iki anlamı var

| Anlam | Ne | IQPark'ta karşılığı |
|---|---|---|
| **a) Ürün garanti belgesi** | Firmanın sattığı ürüne verdiği elektronik garanti (Türkiye'de e-garanti belgesi gibi) | Firma ürün kaydeder, seri no ile garanti belgesi ve QR üretir, alıcı QR'dan sorgular; servis/arıza kaydı. Özbekistan'da zorunlu bir devlet sistemi bilmiyorum **[Çıkarım]** |
| **b) Teminat mektubu (banka garantisi)** | İhale, sözleşme, kira ya da yatırım yükümlülüğü için bankanın verdiği elektronik garanti (UZ: *bank kafolati*) | Satın alma ihalelerinde teklif/kesin teminat; yatırımcı sözleşmelerinde yükümlülük teminatı; süre bitimi uyarısı; bankadan doğrulama |

Bölge yönetimi açısından (b) daha değerli: yatırım yükümlülüğü ve kira teminatları zaten sözleşme modülüne bağlanır **[Çıkarım]**.

## Paket önerisi

| Paket | İçerik | Sıra |
|---|---|---|
| **T1** | Bölge yönetimi satın alma: talep, RFQ, sipariş, teslim, tedarikçi sicili | 1 |
| **T2** | E-fatura bağlantısı (giden + gelen) ve 1C aktarımı, simülasyonlu | 2 |
| **T3** | Bölge içi tedarik merkezi: pazar, ortak alım, bölge ihaleleri, hokimlik göstergesi | 3 |
| **T4** | E-garanti (seçilen anlam) | 4 |

Her paket ayrı onayla yapılır.

## fabriq'e sorular

1. E-garanti ile hangisini kastediyorsun: (a) ürün garanti belgesi mi, (b) banka teminat mektubu mu?
2. T1 ile başlanmasına onay var mı?
