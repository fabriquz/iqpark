// ===== v168 · Üst menü sade: firmalar ve bölge operasyonu üstte, iç işler ve yönetim solda (fabriq, 14.12.2026, kart: "Bu düzenle uygula") =====
// Üst akış 4 adım: Yatırım, Firmalar, İşletme, Hizmetler. Bölgenin iç işi (müdürlük, yönetim kurulu, bölge gelir-gider, satınalma, işe alım,
// basın) sol menüde "Bölge müdürlüğü" (işletmeci şirkette "Şirket yönetimi") grubunda. Teminat mektupları satınalmadan ayrılıp Firmalar'a geçti.
// Katalog akis bloğunda (AK_ZONE, AK_MUD); bu blok yalnız birleşen sekme setini ve çevirileri düzeltir.
{
  { const m = YP_MERGE.find(x => x.indexOf('guar') >= 0 && x.indexOf('procure') >= 0); if (m) { m.splice(m.indexOf('guar'), 1); if (YP_KEY2M.guar === m) delete YP_KEY2M.guar; } }
  const TR168 = {
    'Firmalar': ['Companies', 'Компании', 'Kompaniyalar'],
    'Firma listesi': ['Company list', 'Список компаний', 'Kompaniyalar roʻyxati'],
    'Bölge müdürlüğü': ['Zone directorate', 'Дирекция зоны', 'Hudud direksiyasi'],
    'Şirket yönetimi': ['Company management', 'Управление компанией', 'Kompaniya boshqaruvi'],
    'Yatırım': ['Investment', 'Инвестиции', 'Investitsiya']
  };
  Object.keys(TR168).forEach(k => { if (!I18N[k]) I18N[k] = TR168[k]; }); if (typeof TC !== 'undefined' && TC.clear) TC.clear();
}
