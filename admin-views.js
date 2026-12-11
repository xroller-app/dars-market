'use strict';

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function fmtDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d)) return esc(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const BASE_CSS = `
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin:0; background:#07080b; color:#ece9e2; font-family:"Tajawal","Segoe UI",system-ui,sans-serif; }
  a { color:#d8b56a; }
  .wrap { max-width: 1080px; margin: 0 auto; padding: 24px 18px 64px; }
  h1 { font-size: 1.5rem; margin: 0 0 4px; letter-spacing:-0.01em; }
  .sub { color:#9a968c; font-size:.9rem; margin:0 0 24px; }
  .card { background:rgba(255,255,255,.035); border:1px solid rgba(216,181,106,.18); border-radius:16px; padding:20px; margin-bottom:18px; }
  label { display:block; font-size:.85rem; color:#c9c4b8; margin:12px 0 6px; }
  input, select, textarea { width:100%; padding:11px 12px; border-radius:10px; border:1px solid rgba(255,255,255,.14);
    background:#0e1016; color:#ece9e2; font:inherit; }
  input:focus, select:focus, textarea:focus { outline:none; border-color:#d8b56a; box-shadow:0 0 0 3px rgba(216,181,106,.15); }
  button { margin-top:16px; padding:11px 20px; border-radius:10px; border:0; background:linear-gradient(135deg,#e3c27b,#c19a4d);
    color:#100d07; font:inherit; font-weight:700; cursor:pointer; }
  table { width:100%; border-collapse: collapse; font-size:.85rem; }
  th, td { text-align:start; padding:9px 10px; border-bottom:1px solid rgba(255,255,255,.08); vertical-align:top; }
  th { color:#9a968c; font-weight:600; font-size:.78rem; text-transform:none; white-space:nowrap; }
  .scroll { overflow-x:auto; }
  .row { display:flex; gap:12px; flex-wrap:wrap; align-items:center; }
  .btn-ghost { background:transparent; border:1px solid rgba(216,181,106,.4); color:#e8cf9a; }
  .msg { padding:10px 14px; border-radius:10px; font-size:.88rem; margin-bottom:16px; }
  .msg.ok { background:rgba(80,180,120,.12); border:1px solid rgba(80,180,120,.35); color:#a9e3bf; }
  .msg.err { background:rgba(220,90,90,.12); border:1px solid rgba(220,90,90,.35); color:#f0b3b3; }
  .count { color:#d8b56a; font-weight:700; }
  .muted { color:#9a968c; }
  .hint { color:#9a968c; font-size:.78rem; margin-top:6px; }
  @media (max-width:640px){ .wrap{padding:18px 14px 48px} .card{padding:16px} }
`;

function loginPage(cfg, error) {
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>لوحة المالك · ${esc(cfg.nameAr)}</title><style>${BASE_CSS}
  .login { max-width: 380px; margin: 12vh auto 0; }
</style></head><body><div class="wrap"><div class="card login">
  <h1>لوحة المالك</h1>
  <p class="sub">${esc(cfg.nameAr)} · إدارة الطلبات والمدرسين</p>
  ${error ? `<div class="msg err">${esc(error)}</div>` : ''}
  <form method="post" action="/admin/login">
    <label for="pw">كلمة السر</label>
    <input id="pw" name="password" type="password" autocomplete="current-password" required autofocus>
    <button type="submit">دخول</button>
  </form>
</div></div></body></html>`;
}

function setupPage(cfg, opts) {
  const token = opts && opts.token ? opts.token : '';
  const tokenOk = !!(opts && opts.tokenOk);
  const hasStored = !!(opts && opts.hasStored);
  const error = opts && opts.error ? opts.error : null;
  const expired = !!(opts && opts.expired);
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>إعداد كلمة السر · ${esc(cfg.nameAr)}</title><style>${BASE_CSS}
  .login { max-width: 440px; margin: 10vh auto 0; }
</style></head><body><div class="wrap"><div class="card login">
  <h1>إعداد كلمة السر</h1>
  <p class="sub">${esc(cfg.nameAr)} · أول دخول للوحة المالك</p>
  ${error ? `<div class="msg err">${esc(error)}</div>` : ''}
  ${!hasStored
    ? `<div class="msg err">${expired ? 'الرابط انتهت صلاحيته. اطلب رابط إعداد جديد.' : 'مفيش رابط إعداد شغال دلوقتي. اطلب رابط جديد.'}</div>`
    : tokenOk
      ? `<p class="sub">الرابط صح. اختار كلمة سر جديدة، وبعد الحفظ الرابط ده بيقف شغله.</p>
  <form method="post" action="/admin/setup">
    <input type="hidden" name="token" value="${esc(token)}">
    <label for="password">كلمة السر الجديدة</label>
    <input id="password" name="password" type="password" minlength="8" maxlength="72" autocomplete="new-password" required autofocus>
    <label for="password2">تأكيد كلمة السر</label>
    <input id="password2" name="password2" type="password" minlength="8" maxlength="72" autocomplete="new-password" required>
    <button type="submit">حفظ وتعيين</button>
  </form>
  <p class="hint">٨ حروف على الأقل. خليها حاجة مش سهلة التخمين.</p>`
      : `<form method="get" action="/admin/setup">
    <label for="token">رابط الإعداد (التوكن)</label>
    <input id="token" name="token" type="text" dir="ltr" autocomplete="off" required autofocus>
    <button type="submit">تحقق</button>
  </form>
  <p class="hint">افتح اللينك اللي فيه التوكن كامل، أو الصق التوكن هنا.</p>`}
</div></div></body></html>`;
}

function tabRows(rows, cols) {
  if (!rows.length) return `<p class="muted">لا يوجد شيء بعد.</p>`;
  const head = cols.map((c) => `<th>${esc(c.label)}</th>`).join('');
  const body = rows.map((r) => `<tr>${cols.map((c) => `<td>${c.render(r)}</td>`).join('')}</tr>`).join('');
  return `<div class="scroll"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function dashboardPage(cfg, data, msg, errMsg) {
  const reqCols = [
    { label: '#', render: (r) => esc(r.id) },
    { label: 'التاريخ', render: (r) => fmtDate(r.created_at) },
    { label: 'الاسم', render: (r) => `<strong>${esc(r.name)}</strong>` },
    { label: 'الجوال', render: (r) => `<span dir="ltr">${esc(r.phone)}</span>` },
    { label: 'المادة', render: (r) => esc(r.subject) },
    { label: 'المرحلة', render: (r) => esc(r.stage) },
    { label: 'المنطقة', render: (r) => esc(r.area) },
    { label: 'الحصة', render: (r) => esc(r.mode) },
    { label: 'الوقت', render: (r) => esc(r.preferred_time || '—') },
    { label: 'الميزانية', render: (r) => esc(r.budget || '—') },
    { label: 'ملاحظات', render: (r) => esc(r.notes || '—') },
  ];
  const tCols = [
    { label: '#', render: (r) => esc(r.id) },
    { label: 'التاريخ', render: (r) => fmtDate(r.created_at) },
    { label: 'الاسم', render: (r) => `<strong>${esc(r.name)}</strong>` },
    { label: 'الجوال', render: (r) => `<span dir="ltr">${esc(r.phone)}</span>` },
    { label: 'المادة', render: (r) => esc(r.subject) },
    { label: 'المراحل', render: (r) => esc(r.stages || '—') },
    { label: 'سنوات الخبرة', render: (r) => esc(r.years || '—') },
    { label: 'السعر/ساعة', render: (r) => esc(r.rate || '—') },
    {
      label: 'الشهادة',
      render: (r) => r.credential_url
        ? `<a href="${esc(r.credential_url)}" target="_blank" rel="noopener noreferrer">رابط</a>`
        : '—',
    },
    { label: 'موافقة التحقق', render: (r) => (r.consent ? 'نعم' : 'لا') },
  ];

  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>لوحة المالك · ${esc(cfg.nameAr)}</title><style>${BASE_CSS}
  .tabs { display:flex; gap:8px; margin-bottom:14px; flex-wrap:wrap; }
  .tabs a { padding:8px 14px; border-radius:999px; border:1px solid rgba(216,181,106,.35); color:#e8cf9a; text-decoration:none; font-size:.85rem; }
  .grid2 { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
  @media (max-width:720px){ .grid2{grid-template-columns:1fr} }
</style></head><body><div class="wrap">
  <div class="row" style="justify-content:space-between;align-items:flex-start">
    <div>
      <h1>لوحة المالك · ${esc(cfg.nameAr)}</h1>
      <p class="sub">كل الطلبات وتسجيلات المدرسين</p>
    </div>
    <form method="post" action="/admin/logout"><button class="btn-ghost" type="submit">خروج</button></form>
  </div>
  ${msg ? `<div class="msg ok">${esc(msg)}</div>` : ''}
  ${errMsg ? `<div class="msg err">${esc(errMsg)}</div>` : ''}

  <div class="card">
    <div class="row" style="justify-content:space-between">
      <h2 style="font-size:1.05rem;margin:0">طلبات المدرسين <span class="count">(${data.requestCount})</span></h2>
      <a class="btn-ghost" style="padding:8px 14px;border-radius:10px;text-decoration:none" href="/admin/export.csv?type=requests">تصدير CSV</a>
    </div>
    <div style="margin-top:14px">${tabRows(data.requests, reqCols)}</div>
  </div>

  <div class="card">
    <div class="row" style="justify-content:space-between">
      <h2 style="font-size:1.05rem;margin:0">المدرسون المسجلون <span class="count">(${data.teacherCount})</span></h2>
      <a class="btn-ghost" style="padding:8px 14px;border-radius:10px;text-decoration:none" href="/admin/export.csv?type=teachers">تصدير CSV</a>
    </div>
    <div style="margin-top:14px">${tabRows(data.teachers, tCols)}</div>
  </div>

  <div class="card">
    <h2 style="font-size:1.05rem;margin:0 0 4px">الإعدادات</h2>
    <p class="sub" style="margin-bottom:8px">اسم المشروع ورقم التواصل وكلمة السر</p>
    <form method="post" action="/admin/settings">
      <div class="grid2">
        <div><label for="name_ar">الاسم بالعربي</label>
          <input id="name_ar" name="name_ar" value="${esc(cfg.nameAr)}" required maxlength="40"></div>
        <div><label for="name_en">الاسم بالإنجليزي</label>
          <input id="name_en" name="name_en" value="${esc(cfg.nameEn)}" required maxlength="40" dir="ltr"></div>
      </div>
      <label for="contact_whatsapp">رقم واتساب للتواصل (اختياري)</label>
      <input id="contact_whatsapp" name="contact_whatsapp" value="${esc(cfg.contactWhatsapp)}" dir="ltr" placeholder="9665XXXXXXXX" maxlength="20">
      <p class="hint">لو فاضي، الصفحة بتقول إن التواصل عن طريق النموذج بس.</p>
      <button type="submit">حفظ الإعدادات</button>
    </form>
  </div>

  <div class="card">
    <h2 style="font-size:1.05rem;margin:0 0 4px">تغيير كلمة السر</h2>
    <p class="sub" style="margin-bottom:8px">محتاجة كلمة السر الحالية، وبعد الحفظ بتفضل مسجل دخول.</p>
    <form method="post" action="/admin/settings">
      <label for="current_password">كلمة السر الحالية</label>
      <input id="current_password" name="current_password" type="password" autocomplete="current-password" required>
      <div class="grid2" style="margin-top:8px">
        <div><label for="new_password">كلمة السر الجديدة</label>
          <input id="new_password" name="new_password" type="password" minlength="8" maxlength="72" autocomplete="new-password" required></div>
        <div><label for="new_password2">تأكيد كلمة السر الجديدة</label>
          <input id="new_password2" name="new_password2" type="password" minlength="8" maxlength="72" autocomplete="new-password" required></div>
      </div>
      <button type="submit">تغيير كلمة السر</button>
    </form>
  </div>
</div></body></html>`;
}

module.exports = { loginPage, setupPage, dashboardPage, esc };
