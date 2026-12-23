const WHATSAPP = 'https://wa.me/201125119557';
const EMAIL = 'eslamturki1010@gmail.com';

const channels = [
    { name: 'قصص الأنبياء', href: 'https://www.youtube.com/@qisasalanbiya-k5s' },
    { name: 'حكاوي الدنيا', href: 'https://www.youtube.com/@hekawyeldonia' },
    { name: 'سكينة', href: 'https://www.youtube.com/@sakeena-adhkar' },
    { name: 'تحليل الملعب', href: 'https://www.youtube.com/@tahleel.elmalab' },
    { name: 'فيلم بالمصري', href: 'https://www.youtube.com/channel/UCGs2GmdhapVC8CYEtQkxb2w' },
    { name: 'تعلم إنجليزي', href: 'https://www.youtube.com/@englishatoz_ar' },
];

const works = [
    {
        id: 'coffee',
        tag: { ar: 'إعلان فيديو AI', en: 'AI video ad' },
        title: { ar: 'إعلان قهوة — ثلاث مقاسات', en: 'Coffee ad — three formats' },
        spec: '16:9 · 1:1 · 9:16',
        meta: { ar: '٤٢ ثانية · إنجليزي', en: '42 seconds · English' },
        video: 'coffee-wide.mp4',
        poster: 'coffee-wide.jpg',
        loop: 'coffee-wide.webp',
        link: '',
        quiet: { ar: 'إعلان تجريبي', en: 'Spec ad' },
    },
    {
        id: 'film',
        tag: { ar: 'ريل فيلم', en: 'Film recap' },
        title: { ar: 'فيلم بالمصري — ملخص فيلم كامل', en: 'Film recap in Egyptian Arabic' },
        spec: '9:16',
        meta: { ar: '٤٠ ثانية · صوت مصري وترجمة محروقة', en: '40 seconds · Egyptian voice, burned-in captions' },
        video: 'film-reel.mp4',
        poster: 'film-reel.jpg',
        loop: 'film.webp',
        link: 'https://www.youtube.com/channel/UCGs2GmdhapVC8CYEtQkxb2w',
    },
    {
        id: 'kids',
        tag: { ar: 'محتوى تعليمي', en: 'Education' },
        title: { ar: 'تعلم إنجليزي — مسار الأطفال', en: 'English lessons — kids track' },
        spec: '9:16',
        meta: { ar: '٥٣ ثانية · حروف وكلمات', en: '53 seconds · letters and words' },
        video: 'lesson-kids.mp4',
        poster: 'lesson-kids.jpg',
        loop: 'kids.webp',
        link: 'https://www.youtube.com/@englishatoz_ar',
    },
    {
        id: 'adults',
        tag: { ar: 'محتوى تعليمي', en: 'Education' },
        title: { ar: 'تعلم إنجليزي — مسار الكبار', en: 'English lessons — adults track' },
        spec: '9:16',
        meta: { ar: '٦٣ ثانية · من الصفر', en: '63 seconds · from zero' },
        video: 'lesson-adults.mp4',
        poster: 'lesson-adults.jpg',
        loop: 'adults.webp',
        link: 'https://www.youtube.com/@englishatoz_ar',
    },
];

const copy = {
    ar: {
        dir: 'rtl', lang: 'ar',
        navWork: 'الشغل', navServices: 'الخدمات', navContact: 'نتكلم',
        heroKicker: 'فيديو · إعلانات · محتوى',
        heroName: 'إسلام تركي',
        heroTag: 'بصنع فيديو يخلّي الناس تقف تتفرّج، وبشغّل صفحات بتحوّل المتفرج لعميل. شغل نضيف، بمواعيد، وبنتيجة تتقاس.',
        heroCta: 'كلّم على واتساب', heroCta2: 'شوف الشغل',
        reelKicker: 'الشوريل', reelTitle: '٦٠ ثانية من الشغل',
        reelSub: 'إعلان AI، ريل فيلم، ودروس إنجليزي — كله من إنتاجي. شغّله بالصوت.',
        reelBadge: '٦٠ ثانية · 1080p',
        statsKicker: 'أرقام', statsTitle: 'أرقام من الشغل نفسه',
        stats: [
            { n: '٦', label: 'قنوات وصفحات على يوتيوب وفيسبوك وتيك توك' },
            { n: '٢٥٠+', label: 'فيديو منشور على يوتيوب لوحده' },
            { n: '١٠', label: 'ريلز في اليوم على قناة واحدة' },
            { n: '٣', label: 'منصات: يوتيوب، فيسبوك، تيك توك' },
        ],
        statsNote: 'الأرقام دي من يوتيوب نفسه، متأكدة يوم ٢٤ ديسمبر ٢٠٢٦.',
        workKicker: 'أعمال', workTitle: 'شغل بيتفرّج عليه',
        workSub: 'الكروت بتلعب لوحدها من غير صوت. اضغط play تسمع الفيديو كامل.',
        workCta: 'شوف على القناة',
        servicesKicker: 'الخدمات', servicesTitle: 'إيه اللي بياخده العميل',
        servicesSub: 'شغل واحد، جمهورين. اختار القسم اللي يشبهك.',
        foreignTitle: 'International clients',
        foreignSub: 'AI video ads and content production, delivered in English.',
        foreignItems: [
            { name: 'Single ad', price: '$180', detail: '20–30s video, 2 formats (16:9 + 9:16), 2 revisions.' },
            { name: '3 ads a month', price: '$450', detail: 'Scripts, AI footage, voiceover, captions and music.' },
            { name: '6 ads + 2 formats', price: '$850', detail: 'Best for a running campaign; monthly report.' },
            { name: 'Custom retainer', price: 'from $1,200', detail: 'Content calendar and weekly delivery.' },
        ],
        foreignNote: 'Delivery in 3–5 working days. Prices in US dollars.',
        egyptTitle: 'عملاء مصر',
        egyptSub: 'إدارة صفحات وإعلانات ومحتوى يومي، بالعربي المصري.',
        egyptItems: [
            { name: 'إدارة صفحة', price: '٣٥٠٠ ج/شهر', detail: '٨ بوست + ٢ ريل + رد على الرسائل.' },
            { name: 'صفحة + إعلانات ممولة', price: '٥٥٠٠ ج/شهر', detail: 'إدارة الحملات والتقارير. ميزانية الإعلان منفصلة.' },
            { name: 'محتوى كامل', price: '٨٠٠٠ ج/شهر', detail: '١٢ بوست + ٤ ريل + ٢ موشن جرافيك.' },
        ],
        egyptNote: 'الأسعار بالجنيه المصري، والتسليم أول أسبوع من الشهر.',
        skills: ['موشن جرافيك', 'فويس أوفر مصري', 'مونتاج', 'كتابة سكريبت', 'إدارة صفحات', 'إعلانات ممولة', 'تحليل أداء', 'تصميم بوستات'],
        contactKicker: 'تواصل', contactTitle: 'نتكلم؟',
        contactSub: 'ابعت على واتساب، وإحنا نرتّب الشغل من أول فكرة لحد النشر.',
        contactWhats: 'واتساب', contactEmail: 'إيميل',
        channelsTitle: 'القنوات اللي بشغّلها',
        footer: 'آخر تحديث ٢٤ ديسمبر ٢٠٢٦ · إسلام تركي',
        langLabel: 'English',
    },
    en: {
        dir: 'ltr', lang: 'en',
        navWork: 'Work', navServices: 'Services', navContact: 'Contact',
        heroKicker: 'VIDEO · ADS · CONTENT',
        heroName: 'Eslam Turki',
        heroTag: 'I make video that stops the scroll, and run pages that turn viewers into customers. Clean work, on schedule, with numbers you can check.',
        heroCta: 'Message on WhatsApp', heroCta2: 'See the work',
        reelKicker: 'SHOWREEL', reelTitle: '60 seconds of the work',
        reelSub: 'An AI ad, a film recap and English lessons — all produced here. Turn the sound on.',
        reelBadge: '60 seconds · 1080p',
        statsKicker: 'NUMBERS', statsTitle: 'Numbers from the work itself',
        stats: [
            { n: '6', label: 'channels and pages on YouTube, Facebook and TikTok' },
            { n: '250+', label: 'videos published on YouTube alone' },
            { n: '10', label: 'reels a day on a single channel' },
            { n: '3', label: 'platforms: YouTube, Facebook, TikTok' },
        ],
        statsNote: 'These come from YouTube itself, checked 24 December 2026.',
        workKicker: 'WORK', workTitle: 'Work you can watch',
        workSub: 'The cards play on their own, muted. Press play to hear the full video.',
        workCta: 'See it on the channel',
        servicesKicker: 'SERVICES', servicesTitle: 'What a client gets',
        servicesSub: 'One craft, two audiences. Pick the side that fits you.',
        foreignTitle: 'International clients',
        foreignSub: 'AI video ads and content production, delivered in English.',
        foreignItems: [
            { name: 'Single ad', price: '$180', detail: '20–30s video, 2 formats (16:9 + 9:16), 2 revisions.' },
            { name: '3 ads a month', price: '$450', detail: 'Scripts, AI footage, voiceover, captions and music.' },
            { name: '6 ads + 2 formats', price: '$850', detail: 'Best for a running campaign; monthly report.' },
            { name: 'Custom retainer', price: 'from $1,200', detail: 'Content calendar and weekly delivery.' },
        ],
        foreignNote: 'Delivery in 3–5 working days. Prices in US dollars.',
        egyptTitle: 'Egyptian clients',
        egyptSub: 'Page management, paid ads and daily content in Egyptian Arabic.',
        egyptItems: [
            { name: 'Page management', price: 'EGP 3,500 / month', detail: '8 posts + 2 reels + inbox replies.' },
            { name: 'Page + paid ads', price: 'EGP 5,500 / month', detail: 'Campaign management and reports. Ad budget is separate.' },
            { name: 'Full content', price: 'EGP 8,000 / month', detail: '12 posts + 4 reels + 2 motion graphics.' },
        ],
        egyptNote: 'Prices in Egyptian pounds. Delivery in the first week of the month.',
        skills: ['Motion graphics', 'Egyptian voiceover', 'Editing', 'Scriptwriting', 'Page management', 'Paid ads', 'Performance reporting', 'Post design'],
        contactKicker: 'CONTACT', contactTitle: "Let's talk",
        contactSub: 'Send a message on WhatsApp and we take it from idea to publish.',
        contactWhats: 'WhatsApp', contactEmail: 'Email',
        channelsTitle: 'Channels I run',
        footer: 'Last updated 24 December 2026 · Eslam Turki',
        langLabel: 'العربية',
    },
};

function panelHtml(t, side) {
    const isEn = side === 'en';
    const items = isEn ? t.foreignItems : t.egyptItems;
    const title = isEn ? t.foreignTitle : t.egyptTitle;
    const sub = isEn ? t.foreignSub : t.egyptSub;
    const note = isEn ? t.foreignNote : t.egyptNote;
    const dir = isEn ? 'ltr' : 'rtl';
    const lang = isEn ? 'en' : 'ar';
    return `<div class="panel" dir="${dir}" lang="${lang}">
        <h3 class="panel-title">${title}</h3>
        <p class="panel-sub">${sub}</p>
        <ul class="prices">${items.map((item) => `
            <li>
                <div class="price-row"><span class="price-name">${item.name}</span><span class="price-value">${item.price}</span></div>
                <p class="price-detail">${item.detail}</p>
            </li>`).join('')}</ul>
        <p class="note">${note}</p>
    </div>`;
}

function workHtml(w, t) {
    return `<article class="card">
        <div class="card-media card-${w.id}">
            <video class="card-video" muted loop playsinline preload="none" poster="${w.poster}" src="${w.video}" aria-label="${w.title[t.lang]}"></video>
            <span class="card-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></span>
        </div>
        <div class="card-body">
            <p class="card-tag">${w.tag[t.lang]}</p>
            <h3 class="card-title">${w.title[t.lang]}</h3>
            <p class="card-meta"><span class="ltr">${w.spec}</span> · ${w.meta[t.lang]}</p>
            ${w.link
                ? `<a class="card-cta" href="${w.link}" target="_blank" rel="noreferrer">${t.workCta} <span aria-hidden="true">↗</span></a>`
                : `<span class="card-cta quiet">${w.quiet[t.lang]}</span>`}
        </div>
    </article>`;
}

function render(lang) {
    const t = copy[lang];
    document.documentElement.lang = t.lang;
    document.documentElement.dir = t.dir;
    document.title = lang === 'ar' ? 'إسلام تركي — فيديو وإعلانات ومحتوى' : 'Eslam Turki — Video & Ads';

    const panels = (lang === 'ar' ? ['eg', 'en'] : ['en', 'eg']).map((side) => panelHtml(t, side)).join('');

    document.getElementById('app').innerHTML = `
    <header class="bar">
        <a class="bar-name" href="#top"><span class="dot"></span>${t.heroName}</a>
        <nav class="bar-nav">
            <a href="#work">${t.navWork}</a>
            <a href="#services">${t.navServices}</a>
            <a href="#contact">${t.navContact}</a>
            <button type="button" class="lang" id="langBtn">${t.langLabel}</button>
        </nav>
    </header>
    <main id="top">
        <section class="hero">
            <div class="hero-glow"></div>
            <div class="hero-text">
                <p class="kicker">${t.heroKicker}</p>
                <h1 class="name">${t.heroName}</h1>
                <p class="tag">${t.heroTag}</p>
                <div class="actions">
                    <a class="btn btn-gold" href="${WHATSAPP}" target="_blank" rel="noreferrer">${t.heroCta}</a>
                    <a class="btn btn-ghost" href="#work">${t.heroCta2}</a>
                </div>
            </div>
            <div class="hero-photo"><img src="portrait.jpg" alt="${t.heroName}"></div>
        </section>

        <section class="reel reveal">
            <div class="reel-frame">
                <video controls playsinline preload="metadata" poster="reel-poster.jpg" src="showreel.mp4"></video>
                <span class="reel-badge">${t.reelBadge}</span>
            </div>
            <div class="reel-text">
                <p class="kicker">${t.reelKicker}</p>
                <h2 class="h2">${t.reelTitle}</h2>
                <p class="sub">${t.reelSub}</p>
            </div>
        </section>

        <section class="stats reveal">
            <p class="kicker">${t.statsKicker}</p>
            <h2 class="h2">${t.statsTitle}</h2>
            <div class="stats-grid">${t.stats.map((s) => `
                <div class="stat"><span class="stat-n ltr" dir="ltr">${s.n}</span><span class="stat-l">${s.label}</span></div>`).join('')}</div>
            <p class="note">${t.statsNote}</p>
        </section>

        <section class="work reveal" id="work">
            <p class="kicker">${t.workKicker}</p>
            <h2 class="h2">${t.workTitle}</h2>
            <p class="sub">${t.workSub}</p>
            <div class="work-grid">${works.map((w) => workHtml(w, t)).join('')}</div>
        </section>

        <section class="services reveal" id="services">
            <p class="kicker">${t.servicesKicker}</p>
            <h2 class="h2">${t.servicesTitle}</h2>
            <p class="sub">${t.servicesSub}</p>
            <div class="panels">${panels}</div>
            <ul class="skills">${t.skills.map((s) => `<li>${s}</li>`).join('')}</ul>
        </section>

        <section class="contact reveal" id="contact">
            <p class="kicker">${t.contactKicker}</p>
            <h2 class="h2 contact-title">${t.contactTitle}</h2>
            <p class="sub">${t.contactSub}</p>
            <div class="actions">
                <a class="btn btn-gold" href="${WHATSAPP}" target="_blank" rel="noreferrer">${t.contactWhats} · <span dir="ltr">+20 112 511 9557</span></a>
                <a class="btn btn-ghost" href="mailto:${EMAIL}">${t.contactEmail}</a>
            </div>
            <p class="kicker channels-kicker">${t.channelsTitle}</p>
            <ul class="channels">${channels.map((c) => `<li><a href="${c.href}" target="_blank" rel="noreferrer">${c.name}</a></li>`).join('')}</ul>
        </section>
    </main>
    <footer class="footer">${t.footer}</footer>`;

    document.getElementById('langBtn').addEventListener('click', () => {
        const next = lang === 'ar' ? 'en' : 'ar';
        render(next);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    wire();
}

function wire() {
    const nodes = Array.from(document.querySelectorAll('.reveal'));
    if (typeof IntersectionObserver === 'undefined') {
        nodes.forEach((n) => n.classList.add('in'));
    } else {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
        nodes.forEach((n) => io.observe(n));
    }

    const videos = Array.from(document.querySelectorAll('.card-video'));
    videos.forEach((video) => {
        video.addEventListener('play', () => video.classList.add('playing'), { once: true });
        video.addEventListener('click', () => {
            if (video.paused) {
                video.muted = false;
                video.dataset.userPaused = '';
                const p = video.play();
                if (p && p.catch) p.catch(() => {});
            } else {
                video.pause();
                video.dataset.userPaused = '1';
            }
        });
    });
    if (typeof IntersectionObserver !== 'undefined') {
        const vio = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const video = entry.target;
                if (entry.isIntersecting) {
                    const p = video.play();
                    if (p && p.catch) p.catch(() => {});
                } else if (!video.dataset.userPaused) {
                    video.pause();
                }
            });
        }, { threshold: 0.25 });
        videos.forEach((v) => vio.observe(v));
    }
}

render('ar');
