# v167 derleme: python3 build.py <taban(v166).html> <çıktı.html> [dbg]
import sys
src, out = sys.argv[1], sys.argv[2]; dbg = len(sys.argv) > 3
s = open(src).read()
blk = open('/mnt/project-files/iqpark/dayanak-v167/dayanak-blok.js').read()
R = [
 # formDialog: opts.check ile gönderim öncesi denetim (hata mesajı formda kalır)
 ("const v = vals(); dlg.close(); resolve(v);",
  "const v = vals(); if (opts.check) { const m = opts.check(v); if (m) { live.replaceChildren(h('p', { class: 'msg err' }, m)); return; } } dlg.close(); resolve(v);", 1),
 # Telefonla bildirim alanları
 ("    { key: 'reporter', label: 'Bildiren firma', type: 'select', options: [{ value: '', label: 'Belirtilmedi / iç ekip' }].concat(z.companies.map(c => ({ value: c.id, label: c.name }))) },",
  "    { key: 'reporter', label: 'Bildiren firma', type: 'select', options: [{ value: '', label: 'Belirtilmedi / iç ekip' }].concat(z.companies.map(c => ({ value: c.id, label: c.name }))) },\n"
  "    { key: 'caller', label: 'Arayan kişi' }, { key: 'phone', label: 'Arayan telefon', type: 'tel' }, { key: 'callAt', label: 'Arama saati', type: 'datetime-local', value: nowStr().slice(0, 16).replace(' ', 'T') },\n"
  "    { key: 'urgent', label: 'Aciliyet', type: 'select', options: [{ value: '', label: 'Normal' }, { value: 'acil', label: 'Acil: can veya mal güvenliği' }] },", 1),
 ("submit: 'Kaydı oluştur' });",
  "submit: 'Kaydı oluştur', check: v => (v.channel || 'Telefon') === 'Telefon' && (!v.caller || !v.phone) ? t('Telefonla gelen bildirimde arayan kişi ve telefon numarası zorunlu.') : null });", 1),
 ("channel: v.channel, reporter: v.reporter ? coOf(z, +v.reporter).name : 'İç ekip', desc: v.desc });",
  "channel: v.channel, reporter: v.reporter ? coOf(z, +v.reporter).name : 'İç ekip', desc: v.desc, call: v });", 2),
 # Arıza listesi: kanalda arayan ve acil işareti; açık acil kayıtlar en üstte
 ("      { label: 'Kanal', key: 'channel' }, { label: 'Etkilenen',",
  "      { label: 'Kanal', render: r => h('div', { style: 'max-width:13rem;white-space:normal' }, h('span', null, r.channel), r.urgent && r.status !== 'cozuldu' ? [' ', badge(t('Acil'), 'is-overdue')] : null, r.caller ? h('div', { class: 'small muted notr' }, r.caller) : null, r.phone ? h('div', { class: 'small muted notr' }, r.phone) : null, r.takenBy ? h('div', { class: 'small muted' }, t('kaydı alan:') + ' ' + r.takenBy) : null) }, { label: 'Etkilenen',", 1),
 ("  const rows = z.faults.slice();",
  "  const rows = z.faults.slice().sort((a, b) => (b.urgent && b.status !== 'cozuldu' ? 1 : 0) - (a.urgent && a.status !== 'cozuldu' ? 1 : 0));", 1),
]
for a, b, n0 in R:
    n = s.count(a); assert n == n0, (n, a[:90]); s = s.replace(a, b)
assert s.count('\nfbInit();\n') == 1
s = s.replace('\nfbInit();\n', '\n' + blk + '\nfbInit();\n')
if dbg:
    k = 'render();\n\n})();</script>'; assert s.count(k) == 1
    i = s.index(k); s = s[:i] + 'window.__E = x => eval(x);\n' + s[i:]
open(out, 'w').write(s); print('ok', len(s))
