(function () {
  'use strict';

  var CFG = window.__CFG || { nameAr: '', nameEn: '' };
  var EN = {
    brand: CFG.nameEn || 'Dars',
    nav_how: 'How it works',
    nav_subjects: 'Subjects & stages',
    nav_teachers: 'For teachers',
    cta_request: 'I need a tutor',
    cta_teacher: "I'm a teacher",
    eyebrow: 'Riyadh · Science & Chemistry · Qudurat & Tahsili',
    h1_a: 'A verified tutor',
    h1_b: 'for the subject your child is stuck on.',
    lead: 'Send one request: subject, stage, area, and the time that suits you. We review it and match you with a tutor from a list whose certificates and rates we checked before publishing. Online or at home.',
    trust_1: 'Every tutor’s certificate checked before publishing',
    trust_2: 'The rate is known before the lesson',
    trust_3: 'Tutors from outside schools',
    trust_4: 'No payment inside the platform',
    seal: 'Verified',
    card_kicker: 'SAMPLE REQUEST',
    card_title: 'Chemistry · Grade 11',
    card_stage: 'Stage',
    card_stage_v: 'Secondary',
    card_area: 'Area',
    card_area_v: 'Al Narjis',
    card_mode: 'Lesson',
    card_mode_v: 'Online',
    card_time: 'Time',
    card_time_v: 'Evenings · 3 days',
    card_foot: 'We match the request with a tutor whose rate is published and certificate reviewed.',
    strip_1_t: 'One request',
    strip_1_s: 'No calls and no chasing ten tutors',
    strip_2_t: 'Arabic & English',
    strip_2_s: 'Following the school curriculum or the level you need',
    strip_3_t: 'No commission',
    strip_3_s: 'You pay the tutor directly',
    how_eyebrow: 'How it works',
    how_title: 'Three steps, no runaround',
    step1_t: 'Write your request',
    step1_b: 'Name, mobile, subject, stage, area in Riyadh, online or in person, and your preferred time. Budget is optional.',
    step2_t: 'We match a tutor',
    step2_b: 'We review the request and pick from the verified tutors who cover your subject and area, then reach you on WhatsApp.',
    step3_t: 'Agree and start',
    step3_b: 'You talk to the tutor directly, agree the time and the rate, and pay them. We stay around if anything goes wrong.',
    subj_eyebrow: 'Subjects',
    subj_title: 'What we cover',
    subj_1: 'Science',
    subj_2: 'Chemistry',
    subj_3: 'Qudurat & Tahsili',
    subj_4: 'Physics',
    subj_5: 'Biology',
    subj_6: 'Math',
    subj_other: 'Another subject',
    subj_note: 'Availability varies by subject and stage. If your subject is not listed, write it in the request and we will check.',
    stage_eyebrow: 'Stages',
    stage_title: 'From primary to university',
    stage_1: 'Primary',
    stage_1s: 'Grades 1–6',
    stage_2: 'Intermediate',
    stage_2s: 'Grades 7–9',
    stage_3: 'Secondary',
    stage_3s: 'Grades 10–12',
    stage_4: 'University',
    stage_4s: 'Chemistry & core science',
    t_eyebrow: 'For teachers',
    t_title: 'Teach science or chemistry in Riyadh?',
    t_lead: 'Register once. We review every profile before it goes live and send you the requests that fit your subject, stage and area.',
    t_check_1: 'A certificate or qualification showing your specialisation',
    t_check_2: 'A clear hourly rate',
    t_check_3: 'A working contact number',
    t_check_4: 'A reference from two students who actually studied with you',
    t_note: 'First version: no commission on lessons. Registration is free, and verification happens before your profile appears.',
    t_panel_title: 'How to join',
    t_step_1: 'Fill in the teacher form below.',
    t_step_2: 'We message you on WhatsApp for your certificate and final rate.',
    t_step_3: 'After review, your profile goes live and we start sending matching requests.',
    t_cta: 'Register as a teacher',
    form_eyebrow: 'Start here',
    form_title: 'Request a tutor, or join as one',
    tab_request: 'I need a tutor',
    tab_teacher: "I'm a teacher",
    f_name: 'Name',
    f_phone: 'Mobile (WhatsApp)',
    f_subject: 'Subject',
    f_subject_main: 'Main subject',
    f_stage: 'Grade / stage',
    f_area: 'Area in Riyadh',
    f_mode: 'Lesson format',
    f_time: 'Preferred time',
    f_budget: 'Approximate hourly budget (optional)',
    f_notes: 'Notes (optional)',
    f_years: 'Years of experience',
    f_rate: 'Hourly rate (SAR)',
    f_cred: 'Certificate or qualification link (optional)',
    f_stages: 'Stages you teach',
    f_consent: 'I agree that my certificate and rate are verified before my profile appears.',
    choose: 'Choose',
    st_1: 'Primary 1–3',
    st_2: 'Primary 4–6',
    st_3: 'Intermediate',
    st_4: 'Grade 10',
    st_5: 'Grade 11',
    st_6: 'Grade 12',
    st_7: 'University',
    ar_1: 'North Riyadh (Al Narjis, Hittin, Al Yasmin…)',
    ar_2: 'East Riyadh',
    ar_3: 'West Riyadh',
    ar_4: 'South Riyadh',
    ar_5: 'Central Riyadh',
    ar_6: 'Online, from anywhere',
    mode_online: 'Online',
    mode_inperson: 'In person',
    mode_both: 'Both',
    b_1: 'Under 100 SAR',
    b_2: '100–150 SAR',
    b_3: '150–200 SAR',
    b_4: 'Over 200 SAR',
    b_5: 'Not decided',
    ph_time: 'e.g. after Asr, Sunday and Tuesday',
    ph_notes: 'e.g. Saudi curriculum, the student needs to build organic chemistry basics.',
    submit_request: 'Send the request',
    submit_teacher: 'Register as a teacher',
    fine_print: 'Your details are used only to contact you about the request. No payment on the platform.',
    foot_note: 'Riyadh, Saudi Arabia · Contact through the forms on this page.',
    foot_fine: '© 2026 {name} — a platform that collects requests and matches tutors. The lesson and the payment are between you and the tutor.',
    msg_request_ok: 'Got it. We will contact you on WhatsApp about your request.',
    msg_teacher_ok: 'Registered. We will message you on WhatsApp to verify your certificate and rate.',
    msg_invalid: 'Check the highlighted fields.',
    msg_phone: 'Enter a Saudi mobile number, e.g. 05XXXXXXXX.',
    msg_stages: 'Pick at least one stage.',
    msg_consent: 'This agreement is required to continue.',
    msg_rate: 'Enter the hourly rate in whole riyals.',
    msg_years: 'Enter the years of experience as a number.',
    msg_url: 'The link must start with https://',
    msg_network: 'Could not send. Check your connection and try again.',
    msg_toomany: 'Too many submissions. Try again later.'
  };

  var AR_ORIGINAL = new WeakMap();
  var AR_PLACEHOLDER = new WeakMap();
  var current = 'ar';

  function collect() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      AR_ORIGINAL.set(el, el.innerHTML);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      AR_PLACEHOLDER.set(el, el.getAttribute('placeholder') || '');
    });
  }

  function applyLang(lang) {
    current = lang === 'en' ? 'en' : 'ar';
    var html = document.documentElement;
    html.setAttribute('lang', current);
    html.setAttribute('dir', current === 'en' ? 'ltr' : 'rtl');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (current === 'en') {
        var value = EN[key];
        if (value == null) return;
        el.innerHTML = value.replace(/\{name\}/g, CFG.nameEn || '');
      } else if (AR_ORIGINAL.has(el)) {
        el.innerHTML = AR_ORIGINAL.get(el);
      }
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-ph');
      if (current === 'en') {
        if (EN[key]) el.setAttribute('placeholder', EN[key]);
      } else if (AR_PLACEHOLDER.has(el)) {
        el.setAttribute('placeholder', AR_PLACEHOLDER.get(el));
      }
    });
    var toggle = document.getElementById('langToggle');
    if (toggle) toggle.textContent = current === 'en' ? 'ع' : 'EN';
    try { localStorage.setItem('dars.lang', current); } catch (e) {}
  }

  function setStatus(el, text, kind) {
    el.textContent = text || '';
    el.className = 'dars-form-status' + (kind ? ' ' + kind : '');
  }

  function markField(el, bad) {
    if (!el) return;
    el.classList.toggle('is-error', !!bad);
  }

  function normalizePhone(value) {
    var d = String(value || '').replace(/[^\d+]/g, '').replace(/\+/g, '');
    if (d.indexOf('00966') === 0) d = d.slice(5);
    else if (d.indexOf('966') === 0) d = d.slice(3);
    if (d.charAt(0) === '0') d = d.slice(1);
    return /^5\d{8}$/.test(d) ? '+966' + d : null;
  }

  function postJSON(url, payload) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (res) {
      return res.json().catch(function () { return { ok: false }; }).then(function (data) {
        return { status: res.status, data: data };
      });
    });
  }

  function bindTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.dars-tab'));
    var panels = { request: document.getElementById('panel-request'), join: document.getElementById('panel-join') };
    function activate(name, scroll) {
      tabs.forEach(function (tab) {
        var on = tab.getAttribute('data-tab') === name;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      Object.keys(panels).forEach(function (key) {
        if (panels[key]) panels[key].hidden = key !== name;
      });
      if (scroll && panels[name]) {
        panels[name].scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { activate(tab.getAttribute('data-tab'), false); });
    });
    document.querySelectorAll('a[href="#join"]').forEach(function (link) {
      link.addEventListener('click', function () { activate('join', false); });
    });
    document.querySelectorAll('a[href="#request"]').forEach(function (link) {
      link.addEventListener('click', function () { activate('request', false); });
    });
    if (location.hash === '#join') activate('join', false);
  }

  function bindRequestForm() {
    var form = document.getElementById('requestForm');
    if (!form) return;
    var status = document.getElementById('requestStatus');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = form.elements.name;
      var phone = form.elements.phone;
      var subject = form.elements.subject;
      var stage = form.elements.stage;
      var area = form.elements.area;
      var mode = form.elements.mode;
      var ok = true;
      [name, phone, subject, stage, area, mode].forEach(function (el) { markField(el, false); });

      if (name.value.trim().length < 2) { markField(name, true); ok = false; }
      var normalized = normalizePhone(phone.value);
      if (!normalized) { markField(phone, true); ok = false; }
      if (!subject.value) { markField(subject, true); ok = false; }
      if (!stage.value) { markField(stage, true); ok = false; }
      if (!area.value) { markField(area, true); ok = false; }
      if (!mode.value) { markField(mode, true); ok = false; }

      if (!ok) {
        var problem = normalized === null && phone.value.trim()
          ? (current === 'en' ? EN.msg_phone : 'اكتب رقم جوال سعودي صحيح، مثال 05XXXXXXXX.')
          : (current === 'en' ? EN.msg_invalid : 'راجع الحقول المعلّمة.');
        setStatus(status, problem, 'err');
        return;
      }

      var button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      setStatus(status, current === 'en' ? 'Sending…' : 'جاري الإرسال…', '');

      postJSON('/api/request', {
        name: name.value.trim(),
        phone: phone.value.trim(),
        subject: subject.value,
        stage: stage.value,
        area: area.value,
        mode: mode.value,
        preferred_time: form.elements.preferred_time.value.trim(),
        budget: form.elements.budget.value,
        notes: form.elements.notes.value.trim(),
        lang: current,
        hp: form.elements.hp.value
      }).then(function (result) {
        button.disabled = false;
        if (result.data && result.data.ok) {
          form.reset();
          setStatus(status, current === 'en' ? EN.msg_request_ok : 'وصلنا طلبك. هنتواصل معاك على الواتساب بخصوص الطلب.', 'ok');
        } else if (result.status === 429) {
          setStatus(status, current === 'en' ? EN.msg_toomany : 'محاولات كتير. جرب تاني بعد شوية.', 'err');
        } else if (result.data && result.data.error === 'invalid') {
          setStatus(status, current === 'en' ? EN.msg_invalid : 'راجع الحقول المعلّمة.', 'err');
          (result.data.fields || []).forEach(function (field) {
            if (form.elements[field]) markField(form.elements[field], true);
          });
        } else {
          setStatus(status, current === 'en' ? EN.msg_network : 'مقدرناش نبعت الطلب. جرب تاني.', 'err');
        }
      }).catch(function () {
        button.disabled = false;
        setStatus(status, current === 'en' ? EN.msg_network : 'مقدرناش نبعت الطلب. جرب تاني.', 'err');
      });
    });
  }

  function bindTeacherForm() {
    var form = document.getElementById('teacherForm');
    if (!form) return;
    var status = document.getElementById('teacherStatus');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = form.elements.name;
      var phone = form.elements.phone;
      var subject = form.elements.subject;
      var years = form.elements.years;
      var rate = form.elements.rate;
      var cred = form.elements.credential_url;
      var consent = form.elements.consent;
      var stages = Array.prototype.slice.call(form.querySelectorAll('input[name="stages"]:checked')).map(function (el) { return el.value; });
      var ok = true;
      [name, phone, subject, years, rate, cred].forEach(function (el) { markField(el, false); });

      var msg = null;
      if (name.value.trim().length < 2) { markField(name, true); ok = false; }
      if (!normalizePhone(phone.value)) { markField(phone, true); ok = false; msg = current === 'en' ? EN.msg_phone : 'اكتب رقم جوال سعودي صحيح، مثال 05XXXXXXXX.'; }
      if (!subject.value) { markField(subject, true); ok = false; }
      if (years.value === '' || Number(years.value) < 0) { markField(years, true); ok = false; msg = msg || (current === 'en' ? EN.msg_years : 'اكتب سنوات الخبرة برقم.'); }
      if (rate.value === '' || Number(rate.value) < 0) { markField(rate, true); ok = false; msg = msg || (current === 'en' ? EN.msg_rate : 'اكتب سعر الساعة بالريال.'); }
      if (cred.value && !/^https?:\/\/.+/i.test(cred.value.trim())) { markField(cred, true); ok = false; msg = msg || (current === 'en' ? EN.msg_url : 'الرابط لازم يبدأ بـ https://'); }
      if (!stages.length) { ok = false; msg = msg || (current === 'en' ? EN.msg_stages : 'اختر مرحلة واحدة على الأقل.'); }
      if (!consent.checked) { ok = false; msg = msg || (current === 'en' ? EN.msg_consent : 'الموافقة على التحقق مطلوبة.'); }

      if (!ok) {
        setStatus(status, msg || (current === 'en' ? EN.msg_invalid : 'راجع الحقول المعلّمة.'), 'err');
        return;
      }

      var button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      setStatus(status, current === 'en' ? 'Sending…' : 'جاري الإرسال…', '');

      postJSON('/api/teacher', {
        name: name.value.trim(),
        phone: phone.value.trim(),
        subject: subject.value,
        stages: stages,
        years: years.value,
        rate: rate.value,
        credential_url: cred.value.trim(),
        consent: true,
        lang: current,
        hp: form.elements.hp.value
      }).then(function (result) {
        button.disabled = false;
        if (result.data && result.data.ok) {
          form.reset();
          setStatus(status, current === 'en' ? EN.msg_teacher_ok : 'تم التسجيل. هبعتلك على الواتساب للتحقق من الشهادة والسعر.', 'ok');
        } else if (result.status === 429) {
          setStatus(status, current === 'en' ? EN.msg_toomany : 'محاولات كتير. جرب تاني بعد شوية.', 'err');
        } else {
          setStatus(status, current === 'en' ? EN.msg_invalid : 'راجع الحقول المعلّمة.', 'err');
        }
      }).catch(function () {
        button.disabled = false;
        setStatus(status, current === 'en' ? EN.msg_network : 'مقدرناش نبعت التسجيل. جرب تاني.', 'err');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    collect();
    bindTabs();
    bindRequestForm();
    bindTeacherForm();
    var saved = null;
    try { saved = localStorage.getItem('dars.lang'); } catch (e) {}
    applyLang(saved === 'en' ? 'en' : 'ar');
    var toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        applyLang(current === 'en' ? 'ar' : 'en');
      });
    }
  });
})();
