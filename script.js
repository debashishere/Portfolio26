/* ═══════════════════════════════════════════
   PORTFOLIO — Main Script
   ═══════════════════════════════════════════ */
(function () {
    'use strict';

    /* ── Loader ── */
    window.addEventListener('load', function () {
        setTimeout(function () {
            var l = document.querySelector('.loader');
            var c = document.querySelector('.loader_container');
            if (l) l.style.opacity = '0';
            if (c) c.classList.add('hidden');
        }, 800);
    });

    /* ── Theme (Dark-only) ── */
    document.documentElement.setAttribute('data-theme', 'dark');
    try { localStorage.setItem('dr-portfolio-theme', 'dark'); } catch (e) {}

    /* ── 3D Glass Card Tilt & Hover Glow ── */
    var heroGlassBox = document.getElementById('heroGlassBox');
    var heroGlassCard = document.getElementById('heroGlassCard');
    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var hasFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (heroGlassBox && heroGlassCard && hasFinePointer && !prefersReducedMotion) {
        heroGlassBox.addEventListener('mousemove', function (e) {
            var rect = heroGlassCard.getBoundingClientRect();
            var x = (e.clientX - rect.left) / rect.width;
            var y = (e.clientY - rect.top) / rect.height;
            var clampedX = Math.max(0, Math.min(1, x));
            var clampedY = Math.max(0, Math.min(1, y));
            var tiltY = (clampedX - 0.5) * 8;
            var tiltX = (0.5 - clampedY) * 8;
            heroGlassCard.style.setProperty('--tilt-x', tiltX.toFixed(2) + 'deg');
            heroGlassCard.style.setProperty('--tilt-y', tiltY.toFixed(2) + 'deg');
            heroGlassCard.style.setProperty('--glow-x', (clampedX * 100).toFixed(1) + '%');
            heroGlassCard.style.setProperty('--glow-y', (clampedY * 100).toFixed(1) + '%');
        });
        heroGlassBox.addEventListener('mouseleave', function () {
            heroGlassCard.style.setProperty('--tilt-x', '0deg');
            heroGlassCard.style.setProperty('--tilt-y', '0deg');
        });
    }

    /* ── Toast Helper ── */
    var toast = document.getElementById('toast'), toastMsg = document.getElementById('toastMsg'), toastTimer;
    function showToast(msg) {
        if (!toast || !toastMsg) return;
        if (toastTimer) clearTimeout(toastTimer);
        toastMsg.textContent = msg;
        toast.classList.add('show');
        toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2400);
    }

    /* ── Font Size Controls (A-, A, A+) ── */
    var FONT_STEP_KEY = 'dr-portfolio-font-step';
    var FONT_MIN_STEP = -3;
    var FONT_MAX_STEP = 4;
    var FONT_STEP_DELTA = 0.06;
    var currentFontStep = 0;

    function updateFontControlsUI() {
        var scale = 1 + currentFontStep * FONT_STEP_DELTA;
        document.documentElement.style.setProperty('--font-scale', scale.toFixed(2));
        document.querySelectorAll('[data-font-action="decrease"]').forEach(function (btn) {
            btn.disabled = currentFontStep <= FONT_MIN_STEP;
            btn.classList.toggle('active', currentFontStep < 0);
        });
        document.querySelectorAll('[data-font-action="reset"]').forEach(function (btn) {
            btn.classList.toggle('active', currentFontStep === 0);
        });
        document.querySelectorAll('[data-font-action="increase"]').forEach(function (btn) {
            btn.disabled = currentFontStep >= FONT_MAX_STEP;
            btn.classList.toggle('active', currentFontStep > 0);
        });
    }

    function setFontStep(nextStep, announce) {
        currentFontStep = Math.max(FONT_MIN_STEP, Math.min(FONT_MAX_STEP, nextStep));
        try { localStorage.setItem(FONT_STEP_KEY, String(currentFontStep)); } catch (e) {}
        updateFontControlsUI();
        if (announce) {
            var pct = Math.round((1 + currentFontStep * FONT_STEP_DELTA) * 100);
            showToast('Text size: ' + pct + '%');
        }
    }

    try {
        var savedFontStep = parseInt(localStorage.getItem(FONT_STEP_KEY), 10);
        if (!isNaN(savedFontStep)) currentFontStep = Math.max(FONT_MIN_STEP, Math.min(FONT_MAX_STEP, savedFontStep));
    } catch (e) {}
    updateFontControlsUI();

    document.querySelectorAll('[data-font-action]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var action = btn.getAttribute('data-font-action');
            if (action === 'decrease') setFontStep(currentFontStep - 1, true);
            else if (action === 'increase') setFontStep(currentFontStep + 1, true);
            else setFontStep(0, true);
        });
    });

    /* ── Multi-Language Switcher ── */
    var LANG_KEY = 'dr-portfolio-lang';
    var I18N = {
        en: {
            _roles: ['Software Engineer', 'Solution Architect', 'Cloud Infrastructure Specialist', 'Product Builder', 'AI-Enhanced Builder'],
            _toast: 'Language: English',
            'util.profile': 'Profile',
            'util.stack': 'Tech Stack',
            'util.work': 'Selected Work',
            'brand.role': 'Software Eng.',
            'nav.home': 'Home',
            'nav.about': 'About',
            'nav.skills': 'Skills',
            'nav.experience': 'Experience',
            'nav.projects': 'Projects',
            'nav.proj1': 'SpoilerAlert — Liquidation OS',
            'nav.proj2': 'Vision Transfer — Visual Search & MCP',
            'nav.proj3': 'NexAd — Agentic Ad Firewall',
            'nav.education': 'Education',
            'nav.contact': 'Contact',
            'nav.github': 'GitHub',
            'nav.hire': 'Hire Me',
            'nav.emailMe': 'Email Me',
            'notif.title': 'Highlights',
            'notif.clear': 'Mark read',
            'notif.item1Title': '4.5+ Years Engineering',
            'notif.item1Desc': 'Backend architecture, cloud scaling & enterprise integrations',
            'notif.item2Title': '3 Featured Production Systems',
            'notif.item2Desc': 'SpoilerAlert, Vision Transfer (MCP), and NexAd',
            'notif.item3Title': 'Open to Opportunities',
            'notif.item3Desc': 'Available for Senior Backend & AI Systems roles',
            'hero.intro': 'Hey, Myself',
            'hero.desc': 'Software Engineer specializing in scalable solution architecture, cloud infrastructure, and building scalable systems that drive enterprise-grade products.',
            'hero.ctaProjects': 'View Projects',
            'hero.ctaContact': 'Get in Touch',
            'about.label': 'About',
            'about.p1': "I'm a <strong>Software Engineer</strong> with deep expertise in backend systems, cloud-native architecture, and product engineering. Over 3+ years at <strong>InsuredMine</strong>, I led the re-architecture of core reporting modules, built automated scaling services, and owned enterprise integrations with platforms like AMS360, Sagitta, and NowCerts.",
            'about.p2': "I thrive at the intersection of <strong>technical depth and cross-functional leadership</strong> — mentoring developers, collaborating with customer success teams, and translating complex client needs into robust, scalable solutions. I'm also passionate about leveraging <strong>AI and modern tooling</strong> to accelerate development workflows.",
            'about.p3': 'Before InsuredMine, I co-built the MVP for an ed-tech learning platform at <strong>Nawvel</strong>, driving the entire backend from ideation to production using NestJS and TypeScript.',
            'about.stat1': 'Years Experience',
            'about.stat2': 'Technologies',
            'about.stat3': 'AMS Integrations',
            'about.stat4': 'Developers Mentored',
            'skills.label': 'Skills',
            'skills.title': 'Technologies & tools',
            'skills.subtitle': 'A curated map of the technologies, platforms, and tools I use to build and ship production-grade software.',
            'exp.label': 'Experience',
            'exp.title': "Where I've worked",
            'proj.label': 'Projects',
            'proj.title': 'Selected work',
            'proj.subtitle': 'Full-stack platforms and distributed systems built from ideation to production.',
            'edu.label': 'Education',
            'edu.title': 'Academic background',
            'edu.btech': 'Bachelor of Technology in Information Technology',
            'edu.kalyani': 'University of Kalyani',
            'edu.kalyaniLoc': 'Kalyani, West Bengal, India',
            'edu.hs': 'Higher Secondary Education',
            'edu.arcadia': 'Arcadia Academy',
            'edu.arcadiaLoc': 'Kota, Rajasthan, India',
            'edu.certLabel': 'Certifications',
            'edu.certTitle': 'Courses & Training',
            'contact.label': 'Contact',
            'contact.title': "Let's work together",
            'contact.subtitle': 'Engineering the backbone of products that businesses depend on.',
            'contact.email': 'Email',
            'contact.phone': 'Phone',
            'contact.phoneVal': "Let's have a Talk",
            'contact.location': 'Location',
            'contact.locationVal': 'CoochBehar, India',
            'contact.reveal': 'Click to reveal',
            'contact.copy': 'Copy',
            'contact.open': 'Open',
            'contact.call': 'Call',
            'contact.map': 'Map',
            'footer.text': 'Designed & built by Debashis Roy'
        },
        hi: {
            _roles: ['सॉफ्टवेयर इंजीनियर', 'सॉल्यूशन आर्किटेक्ट', 'क्लाउड इन्फ्रास्ट्रक्चर विशेषज्ञ', 'प्रोडक्ट बिल्डर', 'AI-सक्षम डेवलपर'],
            _toast: 'भाषा: हिन्दी',
            'util.profile': 'प्रोफ़ाइल',
            'util.stack': 'तकनीकी स्टैक',
            'util.work': 'चयनित कार्य',
            'brand.role': 'सॉफ्टवेयर इंजी.',
            'nav.home': 'होम',
            'nav.about': 'परिचय',
            'nav.skills': 'कौशल',
            'nav.experience': 'अनुभव',
            'nav.projects': 'प्रोजेक्ट्स',
            'nav.proj1': 'SpoilerAlert — लिक्विडेशन OS',
            'nav.proj2': 'Vision Transfer — विज़ुअल सर्च और MCP',
            'nav.proj3': 'NexAd — एजेंटिक विज्ञापन फ़ायरवॉल',
            'nav.education': 'शिक्षा',
            'nav.contact': 'संपर्क',
            'nav.github': 'GitHub',
            'nav.hire': 'संपर्क करें',
            'nav.emailMe': 'ईमेल करें',
            'notif.title': 'मुख्य झलकियां',
            'notif.clear': 'पठित चिह्नित करें',
            'notif.item1Title': '4.5+ वर्षों का अनुभव',
            'notif.item1Desc': 'बैकएंड आर्किटेक्चर, क्लाउड स्केलिंग और एंटरप्राइज इंटीग्रेशन',
            'notif.item2Title': '3 प्रमुख प्रोडक्शन सिस्टम्स',
            'notif.item2Desc': 'SpoilerAlert, Vision Transfer (MCP), और NexAd',
            'notif.item3Title': 'अवसरों के लिए उपलब्ध',
            'notif.item3Desc': 'सीनियर बैकएंड और AI सिस्टम्स भूमिकाओं के लिए तैयार',
            'hero.intro': 'नमस्ते, मैं हूँ',
            'hero.desc': 'स्केलेबल सॉल्यूशन आर्किटेक्चर, क्लाउड इन्फ्रास्ट्रक्चर और एंटरप्राइज-ग्रेड उत्पाद बनाने में विशेषज्ञ सॉफ्टवेयर इंजीनियर।',
            'hero.ctaProjects': 'प्रोजेक्ट्स देखें',
            'hero.ctaContact': 'संपर्क करें',
            'about.label': 'परिचय',
            'about.p1': 'मैं एक <strong>सॉफ्टवेयर इंजीनियर</strong> हूँ, जिसे बैकएंड सिस्टम्स, क्लाउड-नेटिव आर्किटेक्चर और प्रोडक्ट इंजीनियरिंग में गहरा अनुभव है। <strong>InsuredMine</strong> में 3+ वर्षों के दौरान मैंने कोर रिपोर्टिंग मॉड्यूल का पुनः आर्किटेक्चर किया, ऑटोमेटेड स्केलिंग सेवाएँ बनाईं और AMS360, Sagitta व NowCerts जैसे एंटरप्राइज इंटीग्रेशन संभाले।',
            'about.p2': 'मैं <strong>तकनीकी गहराई और क्रॉस-फ़ंक्शनल नेतृत्व</strong> के संगम पर कार्य करता हूँ — डेवलपर्स को मार्गदर्शन देना, कस्टमर सक्सेस टीमों के साथ सहयोग करना और जटिल व्यावसायिक जरूरतों को मजबूत, स्केलेबल समाधानों में बदलना।',
            'about.p3': 'InsuredMine से पहले, मैंने <strong>Nawvel</strong> में एड-टेक लर्निंग प्लेटफ़ॉर्म का MVP सह-निर्मित किया और NestJS व TypeScript का उपयोग करके पूरा बैकएंड तैयार किया।',
            'about.stat1': 'वर्षों का अनुभव',
            'about.stat2': 'तकनीकें',
            'about.stat3': 'AMS इंटीग्रेशन',
            'about.stat4': 'डेवलपर्स को मार्गदर्शन',
            'skills.label': 'कौशल',
            'skills.title': 'तकनीकें और टूल्स',
            'skills.subtitle': 'प्रोडक्शन-ग्रेड सॉफ्टवेयर बनाने और डिप्लॉय करने के लिए उपयोग की जाने वाली तकनीकों व प्लेटफ़ॉर्म्स का संग्रह।',
            'exp.label': 'अनुभव',
            'exp.title': 'कार्य अनुभव',
            'proj.label': 'प्रोजेक्ट्स',
            'proj.title': 'चयनित कार्य',
            'proj.subtitle': 'विचार से प्रोडक्शन तक निर्मित फुल-स्टैक प्लेटफ़ॉर्म और वितरित सिस्टम्स।',
            'edu.label': 'शिक्षा',
            'edu.title': 'शैक्षणिक पृष्ठभूमि',
            'edu.btech': 'इन्फॉर्मेशन टेक्नोलॉजी में बैचलर ऑफ टेक्नोलॉजी (B.Tech)',
            'edu.kalyani': 'कल्याणी विश्वविद्यालय',
            'edu.kalyaniLoc': 'कल्याणी, पश्चिम बंगाल, भारत',
            'edu.hs': 'उच्चतर माध्यमिक शिक्षा',
            'edu.arcadia': 'आर्केडिया एकेडमी',
            'edu.arcadiaLoc': 'कोटा, राजस्थान, भारत',
            'edu.certLabel': 'प्रमाणपत्र',
            'edu.certTitle': 'कोर्स और प्रशिक्षण',
            'contact.label': 'संपर्क',
            'contact.title': 'आइए साथ काम करें',
            'contact.subtitle': 'उन उत्पादों की मजबूत नींव तैयार करना जिन पर व्यवसाय भरोसा करते हैं।',
            'contact.email': 'ईमेल',
            'contact.phone': 'फ़ोन',
            'contact.phoneVal': 'आइए बात करें',
            'contact.location': 'स्थान',
            'contact.locationVal': 'कूचबिहार, भारत',
            'contact.reveal': 'देखने के लिए क्लिक करें',
            'contact.copy': 'कॉपी',
            'contact.open': 'खोलें',
            'contact.call': 'कॉल करें',
            'contact.map': 'मैप',
            'footer.text': 'देबाशीष रॉय द्वारा डिज़ाइन और निर्मित'
        },
        bn: {
            _roles: ['সফটওয়্যার ইঞ্জিনিয়ার', 'সলিউশন আর্কিটেক্ট', 'ক্লাউড ইনফ্রাস্ট্রাকচার বিশেষজ্ঞ', 'প্রোডাক্ট বিল্ডার', 'AI-সক্ষম ডেভেলপার'],
            _toast: 'ভাষা: বাংলা',
            'util.profile': 'প্রোফাইল',
            'util.stack': 'টেক স্ট্যাক',
            'util.work': 'নির্বাচিত কাজ',
            'brand.role': 'সফটওয়্যার ইঞ্জি.',
            'nav.home': 'হোম',
            'nav.about': 'পরিচিতি',
            'nav.skills': 'দক্ষতা',
            'nav.experience': 'অভিজ্ঞতা',
            'nav.projects': 'প্রজেক্ট',
            'nav.proj1': 'SpoilerAlert — লিকুইডেশন OS',
            'nav.proj2': 'Vision Transfer — ভিজ্যুয়াল সার্চ ও MCP',
            'nav.proj3': 'NexAd — এজেন্টিক অ্যাড ফায়ারওয়াল',
            'nav.education': 'শিক্ষা',
            'nav.contact': 'যোগাযোগ',
            'nav.github': 'GitHub',
            'nav.hire': 'যোগাযোগ করুন',
            'nav.emailMe': 'ইমেইল করুন',
            'notif.title': 'মূল বৈশিষ্ট্য',
            'notif.clear': 'পঠিত করুন',
            'notif.item1Title': '৪.৫+ বছরের অভিজ্ঞতা',
            'notif.item1Desc': 'ব্যাকএন্ড আর্কিটেকচার, ক্লাউড স্কেলিং ও এন্টারপ্রাইজ ইন্টিগ্রেশন',
            'notif.item2Title': '৩টি প্রোডাকশন সিস্টেম',
            'notif.item2Desc': 'SpoilerAlert, Vision Transfer (MCP), এবং NexAd',
            'notif.item3Title': 'নতুন সুযোগের জন্য প্রস্তুত',
            'notif.item3Desc': 'সিনিয়র ব্যাকএন্ড ও AI সিস্টেমস পদের জন্য উপলব্ধ',
            'hero.intro': 'নমস্কার, আমি',
            'hero.desc': 'স্কেলেবল সলিউশন আর্কিটেকচার, ক্লাউড ইনফ্রাস্ট্রাকচার এবং এন্টারপ্রাইজ-গ্রেড সফটওয়্যার সিস্টেম নির্মাণে বিশেষজ্ঞ সফটওয়্যার ইঞ্জিনিয়ার।',
            'hero.ctaProjects': 'প্রজেক্ট দেখুন',
            'hero.ctaContact': 'যোগাযোগ করুন',
            'about.label': 'পরিচিতি',
            'about.p1': 'আমি একজন <strong>সফটওয়্যার ইঞ্জিনিয়ার</strong>, ব্যাকএন্ড সিস্টেম, ক্লাউড-নেটিভ আর্কিটেকচার এবং প্রোডাক্ট ইঞ্জিনিয়ারিংয়ে গভীর অভিজ্ঞতাসম্পন্ন। <strong>InsuredMine</strong>-এ ৩+ বছরে আমি কোর রিপোর্টিং মডিউল পুনর্গঠন করেছি, স্বয়ংক্রিয় স্কেলিং সার্ভিস তৈরি করেছি এবং AMS360, Sagitta ও NowCerts-এর মতো এন্টারপ্রাইজ ইন্টিগ্রেশন পরিচালনা করেছি।',
            'about.p2': 'আমি <strong>প্রযুক্তিগত দক্ষতা এবং ক্রস-ফাংশনাল নেতৃত্বের</strong> সমন্বয়ে কাজ করি — ডেভেলপারদের মেন্টরিং করা, কাস্টমার সাকসেস টিমের সাথে কাজ করা এবং জটিল চাহিদাকে নির্ভরযোগ্য ও স্কেলেবল সমাধানে রূপান্তর করা।',
            'about.p3': 'InsuredMine-এর আগে আমি <strong>Nawvel</strong>-এ একটি এড-টেক প্ল্যাটফর্মের MVP সহ-নির্মাণ করেছি, যেখানে NestJS ও TypeScript দিয়ে সম্পূর্ণ ব্যাকএন্ড তৈরি করেছি।',
            'about.stat1': 'বছরের অভিজ্ঞতা',
            'about.stat2': 'প্রযুক্তি',
            'about.stat3': 'AMS ইন্টিগ্রেশন',
            'about.stat4': 'ডেভেলপার মেন্টরিং',
            'skills.label': 'দক্ষতা',
            'skills.title': 'প্রযুক্তি ও টুলস',
            'skills.subtitle': 'প্রোডাকশন-গ্রেড সফটওয়্যার তৈরি ও পরিচালনার জন্য ব্যবহৃত প্রযুক্তি ও প্ল্যাটফর্মের তালিকা।',
            'exp.label': 'অভিজ্ঞতা',
            'exp.title': 'কর্মঅভিজ্ঞতা',
            'proj.label': 'প্রজেক্ট',
            'proj.title': 'নির্বাচিত কাজ',
            'proj.subtitle': 'পরিকল্পনা থেকে প্রোডাকশন পর্যন্ত নির্মিত ফুল-স্ট্যাক প্ল্যাটফর্ম ও ডিস্ট্রিবিউটেড সিস্টেম।',
            'edu.label': 'শিক্ষা',
            'edu.title': 'শিক্ষাগত যোগ্যতা',
            'edu.btech': 'ইনফরমেশন টেকনোলজিতে ব্যাচেলর অফ টেকনোলজি (B.Tech)',
            'edu.kalyani': 'কল্যাণী বিশ্ববিদ্যালয়',
            'edu.kalyaniLoc': 'কল্যাণী, পশ্চিমবঙ্গ, ভারত',
            'edu.hs': 'উচ্চ মাধ্যমিক শিক্ষা',
            'edu.arcadia': 'আর্কেডিয়া অ্যাকাডেমি',
            'edu.arcadiaLoc': 'কোটা, রাজস্থান, ভারত',
            'edu.certLabel': 'সার্টিফিকেশন',
            'edu.certTitle': 'কোর্স ও প্রশিক্ষণ',
            'contact.label': 'যোগাযোগ',
            'contact.title': 'চলুন একসাথে কাজ করি',
            'contact.subtitle': 'ব্যবসার নির্ভরযোগ্য পণ্যের শক্তিশালী ভিত্তি তৈরি করা।',
            'contact.email': 'ইমেইল',
            'contact.phone': 'ফোন',
            'contact.phoneVal': 'কথা বলা যাক',
            'contact.location': 'অবস্থান',
            'contact.locationVal': 'কোচবিহার, ভারত',
            'contact.reveal': 'দেখতে ক্লিক করুন',
            'contact.copy': 'কপি',
            'contact.open': 'খুলুন',
            'contact.call': 'কল করুন',
            'contact.map': 'ম্যাপ',
            'footer.text': 'দেবাশীষ রায় দ্বারা ডিজাইন ও নির্মিত'
        },
        mr: {
            _roles: ['सॉफ्टवेअर अभियंता', 'सोल्यूशन आर्किटेक्ट', 'क्लाउड इन्फ्रास्ट्रक्चर तज्ज्ञ', 'प्रॉडक्ट बिल्डर', 'AI-सक्षम डेव्हलपर'],
            _toast: 'भाषा: मराठी',
            'util.profile': 'प्रोफाइल',
            'util.stack': 'टेक स्टॅक',
            'util.work': 'निवडक कामे',
            'brand.role': 'सॉफ्टवेअर अभि.',
            'nav.home': 'मुख्यपृष्ठ',
            'nav.about': 'माहिती',
            'nav.skills': 'कौशल्ये',
            'nav.experience': 'अनुभव',
            'nav.projects': 'प्रकल्प',
            'nav.proj1': 'SpoilerAlert — लिक्विडेशन OS',
            'nav.proj2': 'Vision Transfer — व्हिज्युअल सर्च व MCP',
            'nav.proj3': 'NexAd — एजेंटिक अ‍ॅड फायरवॉल',
            'nav.education': 'शिक्षण',
            'nav.contact': 'संपर्क',
            'nav.github': 'GitHub',
            'nav.hire': 'संपर्क साधा',
            'nav.emailMe': 'ईमेल करा',
            'notif.title': 'ठळक मुद्दे',
            'notif.clear': 'वाचले म्हणून खूण करा',
            'notif.item1Title': '४.५+ वर्षांचा अनुभव',
            'notif.item1Desc': 'बॅकएंड आर्किटेक्चर, क्लाउड स्केलिंग आणि एंटरप्राइझ इंटिग्रेशन',
            'notif.item2Title': '३ प्रमुख प्रोडक्शन सिस्टिम्स',
            'notif.item2Desc': 'SpoilerAlert, Vision Transfer (MCP), आणि NexAd',
            'notif.item3Title': 'नवीन संधींसाठी उपलब्ध',
            'notif.item3Desc': 'सीनियर बॅकएंड आणि AI सिस्टिम्स भूमिकांसाठी तयार',
            'hero.intro': 'नमस्कार, मी',
            'hero.desc': 'स्केलेबल सोल्यूशन आर्किटेक्चर, क्लाउड इन्फ्रास्ट्रक्चर आणि एंटरप्राइझ-ग्रेड उत्पादने घडवण्यात तज्ज्ञ सॉफ्टवेअर अभियंता.',
            'hero.ctaProjects': 'प्रकल्प पहा',
            'hero.ctaContact': 'संपर्क करा',
            'about.label': 'माहिती',
            'about.p1': 'मी एक <strong>सॉफ्टवेअर अभियंता</strong> असून बॅकएंड सिस्टिम्स, क्लाउड-नेटिव्ह आर्किटेक्चर आणि प्रॉडक्ट इंजिनिअरिंगमध्ये सखोल अनुभव आहे. <strong>InsuredMine</strong> मधील ३+ वर्षांत मी मुख्य रिपोर्टिंग मॉड्यूलची पुनर्रचना केली, स्वयंचलित स्केलिंग सेवा तयार केल्या आणि AMS360, Sagitta व NowCerts सारखी एंटरप्राइझ इंटिग्रेशन हाताळली.',
            'about.p2': 'मी <strong>तांत्रिक कौशल्य आणि क्रॉस-फंक्शनल नेतृत्व</strong> यांच्या संगमावर काम करतो — डेव्हलपर्सना मार्गदर्शन करणे, ग्राहक यश संघांसोबत काम करणे आणि क्लिष्ट गरजांचे भक्कम, स्केलेबल उपायांमध्ये रूपांतर करणे.',
            'about.p3': 'InsuredMine पूर्वी, मी <strong>Nawvel</strong> येथे एज्यु-टेक प्लॅटफॉर्मचा MVP सह-निर्मित केला आणि NestJS व TypeScript वापरून संपूर्ण बॅकएंड तयार केला.',
            'about.stat1': 'वर्षांचा अनुभव',
            'about.stat2': 'तंत्रज्ञान',
            'about.stat3': 'AMS इंटिग्रेशन',
            'about.stat4': 'डेव्हलपर्सना मार्गदर्शन',
            'skills.label': 'कौशल्ये',
            'skills.title': 'तंत्रज्ञान आणि साधने',
            'skills.subtitle': 'प्रोडक्शन-ग्रेड सॉफ्टवेअर तयार करण्यासाठी आणि चालवण्यासाठी वापरल्या जाणाऱ्या तंत्रज्ञानाचा संग्रह.',
            'exp.label': 'अनुभव',
            'exp.title': 'कामाचा अनुभव',
            'proj.label': 'प्रकल्प',
            'proj.title': 'निवडक कामे',
            'proj.subtitle': 'कल्पनेपासून प्रोडक्शनपर्यंत तयार केलेले फुल-स्टॅक प्लॅटफॉर्म आणि वितरित सिस्टिम्स.',
            'edu.label': 'शिक्षण',
            'edu.title': 'शैक्षणिक पार्श्वभूमी',
            'edu.btech': 'माहिती तंत्रज्ञान विषयात बॅचलर ऑफ टेक्नॉलॉजी (B.Tech)',
            'edu.kalyani': 'कल्याणी विद्यापीठ',
            'edu.kalyaniLoc': 'कल्याणी, पश्चिम बंगाल, भारत',
            'edu.hs': 'उच्च माध्यमिक शिक्षण',
            'edu.arcadia': 'आर्केडिया अकादमी',
            'edu.arcadiaLoc': 'कोटा, राजस्थान, भारत',
            'edu.certLabel': 'प्रमाणपत्रे',
            'edu.certTitle': 'कोर्स आणि प्रशिक्षण',
            'contact.label': 'संपर्क',
            'contact.title': 'चला एकत्र काम करूया',
            'contact.subtitle': 'व्यवसाय ज्यावर अवलंबून असतात अशा उत्पादनांचा भक्कम पाया उभारणे.',
            'contact.email': 'ईमेल',
            'contact.phone': 'फोन',
            'contact.phoneVal': 'चला संवाद साधूया',
            'contact.location': 'ठिकाण',
            'contact.locationVal': 'कूचबिहार, भारत',
            'contact.reveal': 'पाहण्यासाठी क्लिक करा',
            'contact.copy': 'कॉपी',
            'contact.open': 'उघडा',
            'contact.call': 'कॉल करा',
            'contact.map': 'नकाशा',
            'footer.text': 'देबाशीष रॉय यांनी डिझाइन आणि निर्मित केले'
        },
        ta: {
            _roles: ['மென்பொருள் பொறியாளர்', 'தீர்வு வடிவமைப்பாளர்', 'கிளவுட் உள்கட்டமைப்பு நிபுணர்', 'தயாரிப்பு உருவாக்குநர்', 'AI-சார்ந்த பொறியாளர்'],
            _toast: 'மொழி: தமிழ்',
            'util.profile': 'சுயவிவரம்',
            'util.stack': 'தொழில்நுட்பங்கள்',
            'util.work': 'தேர்ந்தெடுத்த பணிகள்',
            'brand.role': 'மென்பொருள் பொறி.',
            'nav.home': 'முகப்பு',
            'nav.about': 'என்னைப் பற்றி',
            'nav.skills': 'திறன்கள்',
            'nav.experience': 'அனுபவம்',
            'nav.projects': 'திட்டங்கள்',
            'nav.proj1': 'SpoilerAlert — லிக்விடேஷன் OS',
            'nav.proj2': 'Vision Transfer — காட்சித் தேடல் & MCP',
            'nav.proj3': 'NexAd — ஏஜென்டிக் விளம்பர ஃபயர்வால்',
            'nav.education': 'கல்வி',
            'nav.contact': 'தொடர்பு',
            'nav.github': 'GitHub',
            'nav.hire': 'தொடர்பு கொள்ள',
            'nav.emailMe': 'மின்னஞ்சல் அனுப்பவும்',
            'notif.title': 'முக்கிய அம்சங்கள்',
            'notif.clear': 'படித்ததாகக் குறி',
            'notif.item1Title': '4.5+ ஆண்டுகள் அனுபவம்',
            'notif.item1Desc': 'பின்தள வடிவமைப்பு, கிளவுட் ஸ்கேலிங் மற்றும் நிறுவன ஒருங்கிணைப்பு',
            'notif.item2Title': '3 முக்கிய உற்பத்தி அமைப்புகள்',
            'notif.item2Desc': 'SpoilerAlert, Vision Transfer (MCP), மற்றும் NexAd',
            'notif.item3Title': 'புதிய வாய்ப்புகளுக்கு தயார்',
            'notif.item3Desc': 'சீனியர் பின்தள & AI அமைப்புகள் பணிகளுக்கு தயார்',
            'hero.intro': 'வணக்கம், நான்',
            'hero.desc': 'அளவிடக்கூடிய தீர்வு வடிவமைப்பு, கிளவுட் உள்கட்டமைப்பு மற்றும் நிறுவனத் தர தயாரிப்புகளை உருவாக்குவதில் நிபுணத்துவம் பெற்ற மென்பொருள் பொறியாளர்.',
            'hero.ctaProjects': 'திட்டங்களைப் பார்க்க',
            'hero.ctaContact': 'தொடர்பு கொள்ள',
            'about.label': 'என்னைப் பற்றி',
            'about.p1': 'நான் பின்தள அமைப்புகள், கிளவுட்-நேட்டிவ் வடிவமைப்பு மற்றும் தயாரிப்பு பொறியியலில் ஆழ்ந்த அனுபவம் கொண்ட <strong>மென்பொருள் பொறியாளர்</strong>. <strong>InsuredMine</strong> நிறுவனத்தில் 3+ ஆண்டுகளில் முக்கிய அறிக்கை தொகுதிகளை மறுவடிவமைப்பு செய்து, தானியங்கி ஸ்கேலிங் சேவைகளை உருவாக்கி, AMS360, Sagitta மற்றும் NowCerts ஒருங்கிணைப்புகளை வழிநடத்தினேன்.',
            'about.p2': '<strong>தொழில்நுட்ப ஆழம் மற்றும் குழு தலைமைத்துவத்தின்</strong> சந்திப்பில் பணியாற்றுவதில் நான் சிறந்து விளங்குகிறேன் — டெவலப்பர்களுக்கு வழிகாட்டுதல், வாடிக்கையாளர் குழுக்களுடன் இணைந்து சிக்கலான தேவைகளை வலிமையான தீர்வுகளாக மாற்றுதல்.',
            'about.p3': 'InsuredMine-க்கு முன், <strong>Nawvel</strong> நிறுவனத்தில் NestJS மற்றும் TypeScript பயன்படுத்தி ஒரு கல்வி-தொழில்நுட்ப தளத்தின் MVP-ஐ இணைந்து உருவாக்கினேன்.',
            'about.stat1': 'ஆண்டுகள் அனுபவம்',
            'about.stat2': 'தொழில்நுட்பங்கள்',
            'about.stat3': 'AMS ஒருங்கிணைப்புகள்',
            'about.stat4': 'வழிகாட்டிய பொறியாளர்கள்',
            'skills.label': 'திறன்கள்',
            'skills.title': 'தொழில்நுட்பங்கள் & கருவிகள்',
            'skills.subtitle': 'உற்பத்தித் தர மென்பொருளை உருவாக்கவும் வெளியிடவும் நான் பயன்படுத்தும் தொழில்நுட்பங்களின் தொகுப்பு.',
            'exp.label': 'அனுபவம்',
            'exp.title': 'பணியாற்றிய இடங்கள்',
            'proj.label': 'திட்டங்கள்',
            'proj.title': 'தேர்ந்தெடுத்த பணிகள்',
            'proj.subtitle': 'கருத்திலிருந்து உற்பத்தி வரை உருவாக்கப்பட்ட முழு-அடுக்கு தளங்கள் மற்றும் பரவலாக்கப்பட்ட அமைப்புகள்.',
            'edu.label': 'கல்வி',
            'edu.title': 'கல்விப் பின்னணி',
            'edu.btech': 'தகவல் தொழில்நுட்பத்தில் இளங்கலை பொறியியல் (B.Tech)',
            'edu.kalyani': 'கல்யாணி பல்கலைக்கழகம்',
            'edu.kalyaniLoc': 'கல்யாணி, மேற்கு வங்காளம், இந்தியா',
            'edu.hs': 'மேல்நிலைக் கல்வி',
            'edu.arcadia': 'ஆர்கேடியா அகாடமி',
            'edu.arcadiaLoc': 'கோட்டா, ராஜஸ்தான், இந்தியா',
            'edu.certLabel': 'சான்றிதழ்கள்',
            'edu.certTitle': 'பாடநெறிகள் & பயிற்சி',
            'contact.label': 'தொடர்பு',
            'contact.title': 'இணைந்து பணியாற்றுவோம்',
            'contact.subtitle': 'வணிகங்கள் நம்பியிருக்கும் தயாரிப்புகளின் வலிமையான அடித்தளத்தை உருவாக்குதல்.',
            'contact.email': 'மின்னஞ்சல்',
            'contact.phone': 'தொலைபேசி',
            'contact.phoneVal': 'பேசலாம்',
            'contact.location': 'இடம்',
            'contact.locationVal': 'கூச்பெஹார், இந்தியா',
            'contact.reveal': 'காண கிளிக் செய்க',
            'contact.copy': 'நகலெடு',
            'contact.open': 'திற',
            'contact.call': 'அழை',
            'contact.map': 'வரைபடம்',
            'footer.text': 'தேபாஷிஷ் ராய் வடிவமைத்து உருவாக்கியது'
        }
    };

    var roles = I18N.en._roles.slice();
    var ri = 0, ci = 0, del = false, tEl = document.getElementById('typewriter');
    function tw() {
        if (!tEl) return;
        var c = roles[ri] || roles[0];
        if (del) { tEl.textContent = c.substring(0, ci - 1); ci--; }
        else { tEl.textContent = c.substring(0, ci + 1); ci++; }
        var d = del ? 35 : 75;
        if (!del && ci === c.length) { d = 2000; del = true; }
        else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; d = 350; }
        setTimeout(tw, d);
    }
    setTimeout(tw, 800);

    function applyLanguage(lang, announce) {
        var dict = I18N[lang] || I18N.en;
        var activeLang = I18N[lang] ? lang : 'en';
        document.documentElement.setAttribute('lang', activeLang);
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) el.textContent = dict[key];
        });
        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-html');
            if (dict[key] !== undefined) el.innerHTML = dict[key];
        });
        roles = (dict._roles || I18N.en._roles).slice();
        ri = 0; ci = 0; del = false;
        if (tEl) tEl.textContent = '';

        document.querySelectorAll('.translate-lang-select').forEach(function (sel) {
            sel.value = activeLang;
        });
        try { localStorage.setItem(LANG_KEY, activeLang); } catch (e) {}
        if (announce && dict._toast) showToast(dict._toast);
    }

    var savedLang = 'en';
    try { savedLang = localStorage.getItem(LANG_KEY) || 'en'; } catch (e) {}
    if (savedLang && savedLang !== 'en' && I18N[savedLang]) {
        applyLanguage(savedLang, false);
    }
    document.querySelectorAll('.translate-lang-select').forEach(function (sel) {
        sel.addEventListener('change', function () {
            applyLanguage(sel.value, true);
        });
    });

    /* ── Navigation & Header Interactions ── */
    var nav = document.getElementById('nav'), sp = document.getElementById('scrollProgress'), stb = document.getElementById('scrollTop');
    function getHeaderOffset() {
        return nav ? nav.offsetHeight + 8 : 112;
    }

    window.addEventListener('scroll', function () {
        var sy = window.scrollY, dh = document.documentElement.scrollHeight - window.innerHeight;
        if (nav) nav.classList.toggle('scrolled', sy > 40);
        if (sp && dh > 0) sp.style.width = (sy / dh * 100) + '%';
        if (stb) stb.classList.toggle('visible', sy > 500);
        var secs = document.querySelectorAll('section[id]'), lnks = document.querySelectorAll('#navLinks a[data-section]'), cur = 'hero';
        var offset = getHeaderOffset() + 24;
        secs.forEach(function (s) { if (window.scrollY >= s.offsetTop - offset) cur = s.id; });
        lnks.forEach(function (l) { l.classList.toggle('active', l.getAttribute('data-section') === cur); });
    }, { passive: true });

    var hamb = document.getElementById('hamburger'), ov = document.getElementById('navOverlay');
    var navOverlayClose = document.getElementById('navOverlayClose');
    function setMobileNavOpen(isOpen) {
        if (!hamb || !ov) return;
        hamb.classList.toggle('active', isOpen);
        hamb.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        ov.classList.toggle('active', isOpen);
        ov.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }
    if (hamb && ov) {
        hamb.addEventListener('click', function () {
            var nextOpen = !ov.classList.contains('active');
            setMobileNavOpen(nextOpen);
            if (nextOpen && navOverlayClose) {
                setTimeout(function () { navOverlayClose.focus(); }, 20);
            }
        });
        if (navOverlayClose) {
            navOverlayClose.addEventListener('click', function () {
                setMobileNavOpen(false);
                hamb.focus();
            });
        }
        document.querySelectorAll('.mobile-nav-link').forEach(function (l) {
            l.addEventListener('click', function () {
                setMobileNavOpen(false);
            });
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && ov.classList.contains('active')) {
                setMobileNavOpen(false);
                hamb.focus();
            }
        });
        window.addEventListener('resize', function () {
            if (window.innerWidth > 1024 && ov.classList.contains('active')) {
                setMobileNavOpen(false);
            }
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            var href = this.getAttribute('href');
            if (!href || href === '#') return;
            var t = document.querySelector(href);
            if (t) {
                e.preventDefault();
                window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - getHeaderOffset(), behavior: 'smooth' });
            }
        });
    });
    if (stb) stb.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    /* ── Highlights Bell Popover ── */
    var notifBell = document.getElementById('notifBell');
    var notifPopover = document.getElementById('hdrNotifPopover');
    var notifBadge = document.getElementById('notifBadgeDesktop');
    var notifClear = document.getElementById('notifClearBtn');
    if (notifBell && notifPopover) {
        notifBell.addEventListener('click', function (e) {
            e.stopPropagation();
            var isHidden = notifPopover.hasAttribute('hidden');
            if (isHidden) {
                notifPopover.removeAttribute('hidden');
                notifBell.setAttribute('aria-expanded', 'true');
            } else {
                notifPopover.setAttribute('hidden', '');
                notifBell.setAttribute('aria-expanded', 'false');
            }
        });
        notifPopover.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () {
                notifPopover.setAttribute('hidden', '');
                notifBell.setAttribute('aria-expanded', 'false');
            });
        });
        if (notifClear && notifBadge) {
            notifClear.addEventListener('click', function () {
                notifBadge.classList.add('is-hidden');
                notifPopover.setAttribute('hidden', '');
                notifBell.setAttribute('aria-expanded', 'false');
            });
        }
        document.addEventListener('click', function (e) {
            if (!e.target.closest('.hdr-notif-wrap')) {
                notifPopover.setAttribute('hidden', '');
                notifBell.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /* ── Quick Search Modal ── */
    var searchModal = document.getElementById('hdrSearchModal');
    var searchInput = document.getElementById('hdrSearchInput');
    var searchResults = document.getElementById('hdrSearchResults');
    var searchIndex = [
        { title: 'About Debashis Roy', cat: 'Section', href: '#about', keywords: 'about profile summary software engineer insuredmine nawvel' },
        { title: 'Frontend & Languages (Python, TypeScript, React)', cat: 'Skills', href: '#skills', keywords: 'python typescript javascript sql react html css c++' },
        { title: 'Backend & APIs (FastAPI, Node.js, NestJS, Kafka)', cat: 'Skills', href: '#skills', keywords: 'fastapi nodejs nestjs express kafka rest microservices etl' },
        { title: 'Databases (MongoDB, PostgreSQL, Redis Lua, FAISS)', cat: 'Skills', href: '#skills', keywords: 'mongodb postgresql redis elasticsearch sqlite' },
        { title: 'Cloud & DevOps (AWS, Docker, CI/CD, Jest)', cat: 'Skills', href: '#skills', keywords: 'aws ecs ec2 lambda sqs s3 docker cicd jest git' },
        { title: 'AI & Data Systems (Agentic AI, MCP, RAG, CLIP)', cat: 'Skills', href: '#skills', keywords: 'agentic ai mcp rag faiss clip siglip dinov2 docling ocr scipy' },
        { title: 'InsuredMine — Software Engineer (2022–2026)', cat: 'Experience', href: '#experience', keywords: 'insuredmine reporting sqs ams360 sagitta nowcerts mongodb scaling' },
        { title: 'Nawvel — Backend Engineer (2018–2019)', cat: 'Experience', href: '#experience', keywords: 'nawvel nestjs mvp edtech typescript' },
        { title: 'SpoilerAlert — B2B Surplus Liquidation OS', cat: 'Project 01', href: '#project-spoileralert', keywords: 'spoileralert docling ocr scipy react fastapi liquidation' },
        { title: 'Vision Transfer — Visual Search & MCP Microservice', cat: 'Project 02', href: '#project-vision-transfer', keywords: 'vision transfer faiss clip siglip dinov2 mcp pytorch' },
        { title: 'NexAd — Agentic Ad Write-Execution Firewall', cat: 'Project 03', href: '#project-nexad', keywords: 'nexad google ads redis lua slack hitl aes256 firewall' },
        { title: 'Education & Certifications', cat: 'Education', href: '#education', keywords: 'btech university of kalyani coursera python data science' },
        { title: 'Contact — Email, Phone, GitHub, LinkedIn', cat: 'Contact', href: '#contact', keywords: 'contact email phone github linkedin coochbehar' }
    ];

    function renderSearchResults(q) {
        if (!searchResults) return;
        var term = (q || '').trim().toLowerCase();
        var matches = term
            ? searchIndex.filter(function (item) {
                return item.title.toLowerCase().indexOf(term) !== -1 ||
                    item.cat.toLowerCase().indexOf(term) !== -1 ||
                    item.keywords.indexOf(term) !== -1;
            })
            : searchIndex.slice(0, 6);
        if (!matches.length) {
            searchResults.innerHTML = '<div class="hdr-search-empty">No matching sections found.</div>';
            return;
        }
        searchResults.innerHTML = matches.map(function (m) {
            return '<a class="hdr-search-item" href="' + m.href + '">' +
                '<span class="hdr-search-item-title">' + m.title + '</span>' +
                '<span class="hdr-search-item-cat">' + m.cat + '</span>' +
                '</a>';
        }).join('');
        searchResults.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function (e) {
                var target = document.querySelector(a.getAttribute('href'));
                closeSearchModal();
                if (target) {
                    e.preventDefault();
                    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - getHeaderOffset(), behavior: 'smooth' });
                }
            });
        });
    }

    function openSearchModal() {
        if (!searchModal) return;
        searchModal.removeAttribute('hidden');
        renderSearchResults(searchInput ? searchInput.value : '');
        if (searchInput) setTimeout(function () { searchInput.focus(); }, 20);
    }
    function closeSearchModal() {
        if (!searchModal) return;
        searchModal.setAttribute('hidden', '');
    }

    [document.getElementById('hdrSearchBtn'), document.getElementById('hdrMobileSearchBtn')].forEach(function (btn) {
        if (btn) btn.addEventListener('click', openSearchModal);
    });
    var searchCloseBtn = document.getElementById('hdrSearchClose');
    var searchBackdrop = document.getElementById('hdrSearchBackdrop');
    if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearchModal);
    if (searchBackdrop) searchBackdrop.addEventListener('click', closeSearchModal);
    if (searchInput) searchInput.addEventListener('input', function () { renderSearchResults(searchInput.value); });
    document.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (searchModal && searchModal.hasAttribute('hidden')) openSearchModal();
            else closeSearchModal();
        } else if (e.key === 'Escape' && searchModal && !searchModal.hasAttribute('hidden')) {
            closeSearchModal();
        }
    });

    /* ── Experience Expand/Collapse ── */
    document.querySelectorAll('.exp-header').forEach(function (header) {
        header.addEventListener('click', function () {
            var card = header.closest('.exp-card');
            var wasOpen = card.classList.contains('open');
            document.querySelectorAll('.exp-card.open').forEach(function (c) { c.classList.remove('open'); });
            if (!wasOpen) card.classList.add('open');
        });
    });

    /* ── Project Details Expand/Collapse ── */
    document.querySelectorAll('.project-toggle').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var card = btn.closest('.project-card');
            var details = document.getElementById(btn.getAttribute('aria-controls'));
            var label = btn.querySelector('.project-toggle-label');
            var isOpen = card.classList.toggle('open');
            btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            if (details) details.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
            if (label) label.textContent = isOpen ? 'Hide Architecture & Details' : 'View Architecture & What I Built';
        });
    });

    /* ── Contact Reveal Cards ── */
    document.querySelectorAll('.contact-card').forEach(function (card) {
        card.addEventListener('click', function (e) { if (e.target.closest('.cc-btn')) return; if (card.classList.contains('open')) { card.classList.remove('open'); return; } document.querySelectorAll('.contact-card.open').forEach(function (c) { c.classList.remove('open'); }); card.classList.add('open'); });
    });
    document.querySelectorAll('.cc-copy').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.stopPropagation(); var val = btn.closest('.contact-card').getAttribute('data-value');
            navigator.clipboard.writeText(val).then(function () { btn.classList.add('copied'); btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied'; showToast('Copied to clipboard'); setTimeout(function () { btn.classList.remove('copied'); btn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy'; }, 1800); }).catch(function () { showToast('Copy failed'); });
        });
    });

    /* ── Reveal Observer ── */
    var obs = new IntersectionObserver(function (entries) { entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }); }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { obs.observe(el); });

})();