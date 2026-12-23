/* ============================================================
   ABDULLAH ALSHEHRI — PORTFOLIO
   Vanilla JS, no dependencies. i18n + nav + reveal. That's it.
   ============================================================ */
(function () {
    'use strict';

    var root = document.documentElement;
    var body = document.body;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------------- i18n ---------------- */
    var DICT = {
        en: {
            'nav.about': 'About', 'nav.work': 'Work',
            'nav.path': 'Experience', 'nav.contact': 'Contact',

            'hero.title': 'Abdullah Alshehri',
            'hero.role': 'Software Engineer',
            'hero.bio': 'Software Engineer at NextEra, the joint venture between Aramco Digital and LTIMindtree. I build full-stack software and applied AI, and I led my teams to first place at both Venture X and Sakanthon. BSc in Computer Science from Jubail Industrial College.',
            'hero.cta1': 'Get in touch',
            'hero.cta2': 'Resume',

            'hero.n1k': 'Now', 'hero.n1t': 'Software Engineer at NextEra',
            'hero.n2k': 'Leadership', 'hero.n2t': 'Led the team to 1st place — Venture X 26',
            'hero.n3k': 'Leadership', 'hero.n3t': 'Led the team to 1st place — Sakanthon 26',
            'hero.n4k': 'Project', 'hero.n4t': 'Harf — 36% lower Arabic AI cost',
            'hero.n5k': 'Project', 'hero.n5t': 'Job Radar — free on GitHub Actions',
            'hero.n6k': 'Experience', 'hero.n6t': 'Co-op at Saudi Arabia Railways',

            'about.label': 'About',
            'about.lead': 'I turn business requirements into <em>software people actually use.</em>',
            'about.p1': 'I like working on the whole problem rather than one layer of it — the app people use every day, the workflows that have to be right behind it, and the model or pipeline that makes it worth using at all.',
            'about.p2': 'React and Laravel for product work; Python when the problem is data or a model — a Swin Transformer V2 that grades retinal scans, and an Arabic layer that routes each request to the cheapest model still able to answer it well.',
            'about.p3': "I've led teams to first place twice — at Venture X 2026, and at Sakanthon 2026 against 350+ teams — setting the technical direction and coordinating the work from idea to final pitch.",
            'about.web': 'Web', 'about.ai': 'AI & Data', 'about.tools': 'Tools',

            'work.label': 'Selected work',
            'work.title': "Things I've built",
            'work.featured': 'Featured',
            'work.comp': 'Competition',
            'work.auto': 'Automation',
            'work.internal': 'Internal system',
            'work.kfig': 'Figma prototype',
            'work.won2': '1st · Venture X 26',
            'work.p1.name': 'Train Operations App',
            'work.p1.desc': 'Full-stack app for tracking train trips, wagons and cargo — data entry workflows plus KPI dashboards. Built during my co-op at SAR.',
            'work.p2.name': 'Harf',
            'work.p2.desc': 'A routing layer that reads each Arabic request, works out what the customer actually wants, and sends it down the cheapest path that still holds answer quality — 36% less cost at the same score. I led the team from idea to final pitch.',
            'work.p3.name': 'Job Radar',
            'work.p3.desc': 'A bot that finds graduate software and data roles across Saudi Arabia and pushes each one to Telegram with an apply link. A seven-layer bilingual filter, zero dependencies, runs free on GitHub Actions.',
            'work.p4.name': 'Diabetic Retinopathy Detection',
            'work.p4.desc': 'A machine-learning model that analyses retinal images to flag early signs of diabetic retinopathy, reaching 98.44% validation accuracy. Four-person capstone project, built with Swin Transformer V2.',
            'work.p5.name': 'BookFlow',
            'work.p5.desc': 'An appointment booking app — role-based auth, real-time updates, file attachments and an admin dashboard for managing slots. Built to work through a full-stack project end to end.',
            'work.p6.name': 'Portfolio UI Design',
            'work.p6.desc': 'The Figma prototype I designed before building this site — my first end-to-end design-to-code project.',
            'work.p7.name': 'Plant Watering System',
            'work.p7.desc': 'Mobile UI for an IoT plant monitor — soil-moisture tracking and watering alerts. Built for my HCI course.',
            'work.p8.name': 'Wikipedia Redesign',
            'work.p8.desc': "A UI/UX competition entry modernising Wikipedia's interface, focused on readability and navigation.",
            'work.p9.name': 'Portfolio v1',
            'work.p9.desc': 'My first portfolio, built with vanilla HTML and CSS. Where it all started.',

            'path.label': 'Experience',
            'path.title': "Where I've been",
            'path.d0': 'Oct 2026 — Present',
            'path.org0': 'NextEra (Aramco Digital & LTIMindtree)',
            'path.r0': 'Software Engineer',
            'path.b0a': 'On the Government & Giga-Projects delivery portfolio, serving public-sector and Vision 2030 giga-project clients',
            'path.b0b': 'Completed a 65-day intensive graduate engineering program in C#/.NET, cloud computing and generative AI',
            'path.org1': 'Saudi Arabia Railways (SAR)',
            'path.r1': 'Co-op Trainee',
            'path.d1': 'Jan 2026 — May 2026',
            'path.b1': 'Built a full-stack web app for tracking train trips, wagons and cargo',
            'path.b2': 'Created data entry forms and automated daily operational workflows',
            'path.b3': 'Designed KPI dashboards for monitoring operational performance',
            'path.b4': 'Turned business requirements into shipped features with the team',
            'path.o2': 'BSc Computer Science',
            'path.col': 'Jubail Industrial College',
            'path.loc': 'Saudi Arabia',
            'path.awards': 'Achievements & certificates',
            'path.a0': '1st Place — Cloud & Infrastructure, Venture X 26',
            'path.a0s': 'Future Technology Club, King Saud University · 2026',
            'path.a1': '1st Place — Financial Solutions, Sakanthon 26',
            'path.a1s': 'Sakan Foundation for Developmental Housing · 350+ teams · 2026',
            'path.lead': 'Team Lead',
            'path.a2': '1st Place — Programming Contest (CPC)',
            'path.a2s': 'Computer Club · 2024',
            'path.a3': 'Certificate of Appreciation — Co-op Training',

            'contact.label': 'Contact',
            'contact.title': "Let's talk",
            'contact.sub': 'Have a role, a project, or just want to say hi?',

            'form.name': 'Name', 'form.email': 'Email',
            'form.message': 'Message', 'form.send': 'Send message',

            'path.nv1s': 'NVIDIA Deep Learning Institute · Final assessment 100/100',

            'meta.title': 'Abdullah Alshehri — Software Engineer',
            'a11y.home': 'Abdullah Alshehri — home',
            'a11y.nav': 'Primary',
            'a11y.lang': 'Switch language',
            'a11y.menu': 'Menu',
            'a11y.email': 'Email',
            'a11y.portrait': 'Abdullah Alshehri',
            'a11y.win0': 'The team receiving first place at Venture X 2026',
            'a11y.win1': 'Receiving first place at Sakanthon 2026'
        },
        ar: {
            'nav.about': 'نبذة', 'nav.work': 'الأعمال',
            'nav.path': 'الخبرة', 'nav.contact': 'تواصل',

            'hero.title': 'عبدالله الشهري',
            'hero.role': 'مهندس برمجيات',
            'hero.bio': 'مهندس برمجيات في NextEra، المشروع المشترك بين أرامكو الرقمية و LTIMindtree. أبني أنظمة برمجية متكاملة وحلول ذكاء اصطناعي تطبيقية، وقدت فريقي إلى المركز الأول في Venture X وفي سكنثون. بكالوريوس علوم الحاسب من الكلية الصناعية بالجبيل.',
            'hero.cta1': 'تواصل معي',
            'hero.cta2': 'السيرة الذاتية',

            'hero.n1k': 'حاليًا', 'hero.n1t': 'مهندس برمجيات في NextEra',
            'hero.n2k': 'قيادة', 'hero.n2t': 'قدت الفريق للمركز الأول — Venture X 26',
            'hero.n3k': 'قيادة', 'hero.n3t': 'قدت الفريق للمركز الأول — سكنثون 26',
            'hero.n4k': 'مشروع', 'hero.n4t': 'حَرف — تكلفة أقل بـ 36%',
            'hero.n5k': 'مشروع', 'hero.n5t': 'رادار الوظائف — يعمل مجانًا على GitHub Actions',
            'hero.n6k': 'خبرة', 'hero.n6t': 'تدريب تعاوني في سار',

            'about.label': 'نبذة',
            'about.lead': 'أحوّل متطلبات العمل إلى <em>برمجيات يستخدمها الناس فعلًا.</em>',
            'about.p1': 'أفضّل العمل على المشكلة كاملة لا على طبقة واحدة منها: التطبيق الذي يستخدمه الناس كل يوم، والإجراءات التي لا تحتمل الخطأ خلفه، والنموذج الذي يجعل استخدامه ذا قيمة فعلية.',
            'about.p2': 'React و Laravel لبناء المنتج، و Python حين تكون المشكلة في البيانات أو في النماذج: نموذج Swin Transformer V2 يصنّف صور الشبكية، وطبقة عربية توجّه كل طلب إلى أقل النماذج تكلفة دون التفريط في جودة الإجابة.',
            'about.p3': 'قدت فريقين إلى المركز الأول: في Venture X 2026، وفي سكنثون 2026 الذي تنافس فيه أكثر من 350 فريقًا — أحدد التوجّه التقني وأنسّق العمل من الفكرة حتى العرض النهائي.',
            'about.web': 'الويب', 'about.ai': 'الذكاء والبيانات', 'about.tools': 'الأدوات',

            'work.label': 'أعمال مختارة',
            'work.title': 'أشياء بنيتها',
            'work.featured': 'مميّز',
            'work.comp': 'مسابقة',
            'work.auto': 'أتمتة',
            'work.internal': 'نظام داخلي',
            'work.kfig': 'نموذج أولي على Figma',
            'work.won2': 'الأول · Venture X 26',
            'work.p1.name': 'تطبيق عمليات القطارات',
            'work.p1.desc': 'تطبيق متكامل لتتبّع رحلات القطارات والعربات والشحنات — إجراءات إدخال بيانات ولوحات مؤشرات أداء. بُني خلال تدريبي في سار.',
            'work.p2.name': 'حَرف',
            'work.p2.desc': 'طبقة توجيه تقرأ كل طلب عربي، وتحدّد ما يطلبه العميل فعلًا، وتوجّهه إلى المسار الأوفر مع الحفاظ على جودة الإجابة. تكلفة أقل بـ 36% وبنفس التقييم. قدت الفريق من الفكرة حتى العرض النهائي.',
            'work.p3.name': 'رادار الوظائف',
            'work.p3.desc': 'بوت يرصد وظائف البرمجة والبيانات المناسبة لحديثي التخرّج في السعودية ويرسل كل وظيفة إلى تلقرام مع رابط التقديم. فلترة ثنائية اللغة من سبع طبقات، بدون أي اعتماديات، ويعمل مجانًا على GitHub Actions.',
            'work.p4.name': 'الكشف عن اعتلال الشبكية السكري',
            'work.p4.desc': 'نموذج تعلّم آلي يحلّل صور الشبكية لرصد العلامات المبكرة لاعتلال الشبكية السكري، بدقة تحقق 98.44%. مشروع تخرّج جماعي من أربعة أفراد، مبني على Swin Transformer V2.',
            'work.p5.name': 'BookFlow — حجز المواعيد',
            'work.p5.desc': 'تطبيق لحجز المواعيد — صلاحيات حسب الدور، وتحديثات فورية، وإرفاق ملفات، ولوحة تحكم لإدارة الأوقات المتاحة. بنيته لأمرّ بمشروع متكامل من أوله إلى آخره.',
            'work.p6.name': 'تصميم واجهة البورتفوليو',
            'work.p6.desc': 'النموذج الأولي في Figma الذي صمّمته قبل بناء هذا الموقع — أول مشروع لي من التصميم حتى الكود.',
            'work.p7.name': 'نظام ري النباتات',
            'work.p7.desc': 'واجهة جوال لنظام إنترنت الأشياء يراقب النبات — تتبّع رطوبة التربة وتنبيهات الري. لمقرر تفاعل الإنسان والحاسب.',
            'work.p8.name': 'إعادة تصميم ويكيبيديا',
            'work.p8.desc': 'مشاركة في مسابقة تصميم لتحديث واجهة ويكيبيديا، بتركيز على سهولة القراءة والتنقّل.',
            'work.p9.name': 'البورتفوليو — الإصدار الأول',
            'work.p9.desc': 'أول بورتفوليو لي، مبني بـ HTML و CSS فقط بلا أي إطار عمل. من هنا بدأت الحكاية.',

            'path.label': 'الخبرة',
            'path.title': 'محطّاتي',
            'path.d0': 'أكتوبر 2026 — الآن',
            'path.org0': 'NextEra (أرامكو الرقمية و LTIMindtree)',
            'path.r0': 'مهندس برمجيات',
            'path.b0a': 'ضمن محفظة مشاريع الحكومة والمشاريع العملاقة، التي تخدم جهات القطاع العام ومشاريع رؤية 2030 العملاقة',
            'path.b0b': 'أنهيت برنامجًا هندسيًا مكثّفًا للخريجين مدته 65 يومًا في C#/.NET والحوسبة السحابية والذكاء الاصطناعي التوليدي',
            'path.org1': 'الخطوط الحديدية السعودية (سار)',
            'path.r1': 'متدرّب تعاوني',
            'path.d1': 'يناير 2026 — مايو 2026',
            'path.b1': 'بنيت تطبيق ويب متكامل لتتبّع رحلات القطارات والعربات والشحنات',
            'path.b2': 'أنشأت نماذج إدخال البيانات وأتمتت إجراءات التشغيل اليومية',
            'path.b3': 'صمّمت لوحات مؤشرات أداء لمتابعة الأداء التشغيلي',
            'path.b4': 'حوّلت متطلبات العمل إلى مزايا مكتملة وصلت للمستخدم، بالعمل مع الفريق',
            'path.o2': 'بكالوريوس علوم الحاسب',
            'path.col': 'الكلية الصناعية بالجبيل',
            'path.loc': 'السعودية',
            'path.awards': 'الإنجازات والشهادات',
            'path.a0': 'المركز الأول — البنية التحتية والحوسبة السحابية، Venture X 26',
            'path.a0s': 'نادي تقنية المستقبل بجامعة الملك سعود · 2026',
            'path.a1': 'المركز الأول — الحلول التمويلية، سكنثون 26',
            'path.a1s': 'مؤسسة سكن للإسكان التنموي · أكثر من 350 فريقًا · 2026',
            'path.lead': 'قائد الفريق',
            'path.a2': 'المركز الأول — مسابقة البرمجة (CPC)',
            'path.a2s': 'نادي الحاسب · 2024',
            'path.a3': 'شهادة شكر وتقدير — التدريب التعاوني',

            'contact.label': 'تواصل',
            'contact.title': 'لنتحدث',
            'contact.sub': 'عندك وظيفة أو مشروع أو ودّك تسلّم؟',

            'form.name': 'الاسم', 'form.email': 'البريد الإلكتروني',
            'form.message': 'الرسالة', 'form.send': 'إرسال الرسالة',

            'path.nv1s': 'NVIDIA Deep Learning Institute · التقييم النهائي 100/100',

            'meta.title': 'عبدالله الشهري — مهندس برمجيات',
            'a11y.home': 'عبدالله الشهري — الصفحة الرئيسية',
            'a11y.nav': 'التنقّل الرئيسي',
            'a11y.lang': 'تغيير اللغة',
            'a11y.menu': 'القائمة',
            'a11y.email': 'البريد الإلكتروني',
            'a11y.portrait': 'عبدالله الشهري',
            'a11y.win0': 'الفريق يتسلّم جائزة المركز الأول في Venture X 2026',
            'a11y.win1': 'تسلّم جائزة المركز الأول في سكنثون 2026'
        }
    };

    var lang = 'en';
    try { lang = localStorage.getItem('aa-lang') === 'ar' ? 'ar' : 'en'; } catch (e) { }

    function applyLang(next) {
        lang = next;
        var d = DICT[lang];

        root.lang = lang;
        root.dir = lang === 'ar' ? 'rtl' : 'ltr';
        try { localStorage.setItem('aa-lang', lang); } catch (e) { }

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var v = d[el.getAttribute('data-i18n')];
            if (v != null) el.textContent = v;
        });
        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            var v = d[el.getAttribute('data-i18n-html')];
            if (v != null) el.innerHTML = v;
        });
        document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
            var v = d[el.getAttribute('data-i18n-aria')];
            if (v != null) el.setAttribute('aria-label', v);
        });
        document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
            var v = d[el.getAttribute('data-i18n-alt')];
            if (v != null) el.setAttribute('alt', v);
        });
        if (d['meta.title']) document.title = d['meta.title'];

        var lbl = document.getElementById('langLabel');
        if (lbl) lbl.textContent = lang === 'en' ? 'عربي' : 'English';
    }

    /* ---------------- hero notifications ----------------
       Cycles the headline facts past the hero. The two spans keep their
       data-i18n attributes in step with whichever note is showing, so a
       language switch mid-cycle is translated by applyLang like anything
       else. Decorative: every fact appears in full further down the page,
       so it is aria-hidden and never announced. */
    var NOTES = [
        ['hero.n1k', 'hero.n1t'],
        ['hero.n2k', 'hero.n2t'],
        ['hero.n3k', 'hero.n3t'],
        ['hero.n4k', 'hero.n4t'],
        ['hero.n5k', 'hero.n5t'],
        ['hero.n6k', 'hero.n6t']
    ];
    var noteEl, noteKick, noteTitle, noteIdx = 0;

    function paintNote() {
        var pair = NOTES[noteIdx], d = DICT[lang];
        noteKick.setAttribute('data-i18n', pair[0]);
        noteTitle.setAttribute('data-i18n', pair[1]);
        noteKick.textContent = d[pair[0]] || '';
        noteTitle.textContent = d[pair[1]] || '';
    }

    function initNotes() {
        noteEl = document.getElementById('heroNote');
        if (!noteEl) return;
        noteKick = noteEl.querySelector('.note-kick');
        noteTitle = noteEl.querySelector('.note-title');
        paintNote();

        // reduced motion: show one and leave it alone, no movement and no
        // content swapping underneath the reader
        if (reduce) { noteEl.classList.add('in'); return; }

        setTimeout(function () { noteEl.classList.add('in'); }, 900);
        setInterval(function () {
            if (noteEl.getBoundingClientRect().bottom < 0) return;   // hero scrolled past
            noteEl.classList.remove('in');
            setTimeout(function () {
                noteIdx = (noteIdx + 1) % NOTES.length;
                paintNote();
                noteEl.classList.add('in');
            }, 520);
        }, 4200);
    }

    /* ---------------- project cards ----------------
       Each card opens in place. The closed panel is made inert so its link is
       neither focusable nor read out until the card is opened. */
    function initWorks() {
        document.querySelectorAll('.work-toggle').forEach(function (btn) {
            var card = btn.closest('.work');
            var panel = document.getElementById(btn.getAttribute('aria-controls'));
            panel.inert = true;
            btn.addEventListener('click', function () {
                var open = btn.getAttribute('aria-expanded') !== 'true';
                btn.setAttribute('aria-expanded', String(open));
                card.classList.toggle('open', open);
                panel.inert = !open;
            });
        });
    }

    /* ---------------- reveal ----------------
       Geometry-based rather than IntersectionObserver: elements start at
       opacity 0, so a callback that never lands would leave the page blank. */
    var pending = [];

    function initReveal() {
        pending = Array.prototype.slice.call(document.querySelectorAll('.r'));
        if (reduce) {
            pending.forEach(function (el) { el.classList.add('in'); });
            pending = [];
            return;
        }
        // stagger items that share a row/grid so they cascade rather than pop
        pending.forEach(function (el, i) {
            el.style.transitionDelay = ((i % 6) * 0.05).toFixed(2) + 's';
        });
    }

    function checkReveal() {
        if (!pending.length) return;
        var vh = window.innerHeight;
        for (var i = pending.length - 1; i >= 0; i--) {
            var r = pending[i].getBoundingClientRect();
            if (r.top < vh * 0.9 && r.bottom > 0) {
                pending[i].classList.add('in');
                pending.splice(i, 1);
            }
        }
    }

    /* ---------------- pointer-lit cards ----------------
       Listener is per-card, so only the hovered card ever does work. */
    function initGlow() {
        if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        document.querySelectorAll('[data-glow]').forEach(function (card) {
            card.addEventListener('pointermove', function (e) {
                var b = card.getBoundingClientRect();
                card.style.setProperty('--mx', (e.clientX - b.left).toFixed(1) + 'px');
                card.style.setProperty('--my', (e.clientY - b.top).toFixed(1) + 'px');
            });
        });
    }

    /* ---------------- local clock ---------------- */
    function tickClock() {
        var el = document.getElementById('clock');
        if (!el) return;
        try {
            el.textContent = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA' : 'en-GB', {
                hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Riyadh'
            }).format(new Date());
        } catch (e) {
            el.textContent = 'GMT+3';
        }
    }

    /* ---------------- nav ---------------- */
    var nav = document.getElementById('nav');
    var navLinks = document.querySelectorAll('.nav-link');
    var sections = document.querySelectorAll('main section[id]');

    function onScroll() {
        var y = window.scrollY || window.pageYOffset;
        nav.classList.toggle('stuck', y > 20);

        var active = '';
        sections.forEach(function (s) {
            if (y + window.innerHeight * 0.35 >= s.offsetTop) active = s.id;
        });
        navLinks.forEach(function (l) {
            l.classList.toggle('on', l.getAttribute('href') === '#' + active);
        });

        checkReveal();
    }

    /* ---------------- menu ---------------- */
    var menuOpen = false;
    var burger = document.getElementById('burger');
    var menu = document.getElementById('menu');

    function setMenu(open) {
        menuOpen = open;
        burger.classList.toggle('on', open);
        burger.setAttribute('aria-expanded', String(open));
        menu.classList.toggle('on', open);
        body.classList.toggle('locked', open);
    }

    /* ---------------- boot ---------------- */
    function boot() {
        applyLang(lang);
        initNotes();
        initWorks();
        initReveal();
        initGlow();
        tickClock();
        setInterval(tickClock, 30000);

        document.getElementById('langToggle').addEventListener('click', function () {
            applyLang(lang === 'en' ? 'ar' : 'en');
            tickClock();
            checkReveal();
        });

        burger.addEventListener('click', function () { setMenu(!menuOpen); });
        document.querySelectorAll('.menu-link').forEach(function (a) {
            a.addEventListener('click', function () { setMenu(false); });
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && menuOpen) setMenu(false);
        });

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', function () { checkReveal(); }, { passive: true });
        window.addEventListener('load', checkReveal);

        onScroll();
        // first paint: let the hero settle in rather than appear mid-transition
        requestAnimationFrame(function () { requestAnimationFrame(checkReveal); });
        setTimeout(checkReveal, 300);
    }

    root.classList.remove('no-js');
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
