# Bakanlık sürümü · rol, kullanıcı ve menü yeniden tasarımı (18.10.2026)

## Bulunan tutarsızlıklar
1. **Bakanlık yöneticisi bölge çalışanı gibi çalışıyor.** `merkez` hesabının menüsünde Operasyon (arıza, iş emri, kazı), Hizmet ve finans, Firma hizmetleri, Roller ve yetkiler, Modül ayarları var. Üstte bölge seçici var. Bakanlık bu ekranlarda iş yapmaz, yalnız izler.
2. **Bakanlığın "Masam"ı yok.** Açılış ekranı Konsolide rapor. Bakanlığı bekleyen iş (bölge kaydı, gelen rapor) hiçbir yerde toplanmıyor.
3. **Bölgeler Bakanlıkta girilmiyor.** Yeni bölgeyi yalnız platform ekibi (Fabriq Destek) "OSB kurulumları"ndan açıyor. Bakanlık bölgeyi kaydedemiyor, tür ve dayanak kararı giremiyor.
4. **Bakanlıkta birim yok.** Merkezde tek yönetici ve bir denetçi var. Uzman yok, hazırlayan ve onaylayan ayrımı yok.
5. **Zincir yukarı çıkmıyor.** Bölgenin imzalı dönem raporu bölgede kalıyor. Bakanlığa gelen, incelenen ya da kaydedilen bir şey yok.
6. **Denetçi** açılışta A bölgesinin panosuna düşüyor. Ulusal görünüme düşmeli.
7. **Ortak demo eski veriyi tutuyor.** Ekran görüntüsündeki "Serbest Ekonomik Bölge B" ve "Tarım Sanayi Bölgesi C" adları eski kayıttan geliyor. Veri sürümü artırılınca yenisi yükleniyor.

## Kim neyi görmeli (birim birim)
| Kullanıcı | Görevi | Menüsü | Yapar |
|---|---|---|---|
| **Bakanlık yöneticisi** (`merkez`, Bölgeler dairesi başkanı) | Bölgeleri açar, izler, karar verir | Bakanlık masası · Evraklar · Gelen raporlar · Bölge kaydı · Yükümlülük izleme · Konsolide rapor · Bölge kartları · Bakanlık kullanıcıları · Denetim izi · Bölge inceleme | Bölge kaydını onaylar (E-IMZO). Bölge türünü değiştirir. Bakanlık kullanıcısı açar. |
| **Bölgeler dairesi uzmanı** (`bolge.uzman`, yeni) | Bölge sicilini tutar | Bakanlık masası · Evraklar · Bölge kaydı · Bölge kartları · Konsolide rapor · Bölge inceleme | Yeni bölge kaydını hazırlar ve onaya gönderir. |
| **Yatırım ve teşvik izleme uzmanı** (`izleme`, yeni) | Bölgelerden gelen raporu ve yükümlülüğü izler | Bakanlık masası · Evraklar · Gelen raporlar · Yükümlülük izleme · Konsolide rapor · Bölge inceleme | Gelen raporu inceler. Rapor Bakanlık Evraklarına "gelen" olarak kaydolur. |
| **Denetçi** (`denetci`) | Bağımsız teftiş | Bakanlık masası · Gelen raporlar · Yükümlülük izleme · Konsolide rapor · Bölge kartları · Denetim izi · Teftiş ve uyum · Bölge inceleme | Yalnız okur, dışa aktarır. |
| **Platform ekibi** (`platform`) | Teknik kurulum ve lisans | Kurulumlar ve lisanslar · Denetim izi | Modül lisansı açar. Bölge verisini işlemez. |

**Bölge inceleme** (Bakanlık rolleri, salt okunur): Pano, Parseller, Firmalar (türe göre adı değişir), Tür modülü (yükümlülük, e-auksion, genç girişimci, rezident), Teşvik takibi, Harita. Bölge seçici bu grubun başında durur. Operasyon, hizmet, firma hizmetleri, kullanıcılar, roller ve modül ayarları Bakanlığa görünmez.

**Bölge kullanıcıları** değişmez. Bölge müdürü ve birimler kendi bölgesini görür. Bölge türü menüyü ayarlar (v89).

## Zincir akışlar
1. **Bölge kaydı:** Uzman hazırlar (ad, tür, viloyat, dayanak karar, müdür) → Yönetici onaylar ve imzalar → Bölge açılır, müdür hesabı oluşur, karar Evraklara düşer → Bölge müdürü kendi kullanıcılarını tanımlar.
2. **Dönem raporu:** Bölge birimi hazırlar ve imzalar → Bölge müdürü onaylar → Bakanlıkta "Gelen raporlar"a düşer → İzleme uzmanı inceler, rapor Bakanlık Evraklarına "gelen" kaydolur.
3. **Yükümlülük:** Bölge hukuk birimi uyarı yazısı gönderir → Bakanlıkta Yükümlülük izleme ulusal listede gösterir → Denetçi izler.
