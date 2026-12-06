// Custom Tailwind Configuration for Pastel Yellow Palette
if (typeof tailwind !== 'undefined') {
    tailwind.config = {
        theme: {
            extend: {
                fontFamily: {
                    sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                    display: ['"Outfit"', 'sans-serif'],
                },
                colors: {
                    pastel: {
                        50: '#FEFCE8',   // Kuning pastel sangat lembut (Card surface)
                        100: '#FEF9C3',  // Kuning pastel utama (Main page background)
                        200: '#FEF08A',  // Kuning pastel cerah (Section & border highlight)
                        300: '#FDE047',  // Aksen kuning pastel (Badge & interactive border)
                        400: '#FACC15',  // Tombol utama kuning cerah
                        500: '#EAB308',  // Aksen emas hangat
                        600: '#CA8A04',  // Kuning amber tua (Teks "ALYSA" & ikon agar kontras jelas)
                        700: '#A16207',  // Kuning kecokelatan gelap (Sub-label)
                        800: '#574314',  // Teks sekunder cokelat hangat
                        900: '#3B2C0A',  // Teks utama (Dark Warm Brown agar nyaman & kontras tinggi)
                    }
                },
                boxShadow: {
                    'soft': '0 10px 30px -5px rgba(202, 138, 4, 0.18)',
                    'card': '0 6px 24px -4px rgba(161, 98, 7, 0.10)',
                }
            }
        }
    };
}

// Initialize Lucide Icons
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

// Bilingual Dictionary (Indonesian & English)
const translations = {
    id: {
        nav_about: "Tentang Saya",
        nav_certs: "Sertifikat",
        nav_skills: "Keahlian",
        nav_contact: "Kontak",
        hero_badge: "SMKN 1 Kota Blitar",
        hero_welcome: "Selamat Datang di Portofolio Saya",
        role_tjkt: "Pelajar Jurusan TJKT",
        role_paskibra: "Ekstrakurikuler Paskibra",
        cta_explore: "Kenali Saya Lebih Dekat",
        cta_certs: "Lihat Sertifikat",
        about_tag: "Profil Singkat",
        about_title: "Tentang Saya",
        about_desc: "Saya pelajar di SMKN 1 Kota Blitar jurusan TJKT (Teknik Jaringan Komputer dan Telekomunikasi) dan aktif di ekstrakurikuler Paskibra di SMKN 1 Kota Blitar.",
        certs_tag: "Pencapaian & Kompetensi",
        certs_title: "Sertifikat",
        certs_subtitle: "Klik pada gambar sertifikat untuk memperbesar dan melihat detail dokumen.",
        utk_title: "Sertifikat UTK",
        utk_desc: "Uji Terampil Kejuruan / Kompetensi Keahlian TJKT",
        utk_card_title: "Sertifikat Uji Terampil Kejuruan (UTK)",
        view_zoom: "Perbesar Sertifikat",
        paskibra_certs_title: "Sertifikat Lomba Kreasi Baris Berbaris (Paskibra)",
        paskibra_certs_desc: "Dokumentasi penghargaan kejuaraan LKBB bersama tim Paskibra SMKN 1 Kota Blitar",
        lkbb_1: "Sertifikat LKBB Paskibra #1",
        lkbb_2: "Sertifikat LKBB Paskibra #2",
        lkbb_3: "Sertifikat LKBB Paskibra #3",
        lkbb_4: "Sertifikat LKBB Paskibra #4",
        lkbb_5: "Sertifikat LKBB Paskibra #5",
        lkbb_6: "Sertifikat LKBB Paskibra #6",
        skills_tag: "Kemampuan & Kompetensi",
        skills_title: "Keahlian",
        skills_subtitle: "Kombinasi keterampilan teknis jaringan komputer (TJKT) dan karakter kepemimpinan dari kegiatan Paskibra.",
        skill_cat_tech: "Keahlian Teknis (TJKT)",
        skill_cat_tech_sub: "Jaringan Komputer & Telekomunikasi",
        sk_t1: "Konfigurasi Jaringan & MikroTik",
        sk_t2: "Instalasi Kabel LAN & Fiber Optik",
        sk_t3: "Troubleshooting Hardware & OS",
        sk_t4: "Administrasi Server Dasar",
        sk_t5: "Manajemen Jaringan Nirkabel (WLAN)",
        skill_cat_soft: "Soft Skills & Kepemimpinan",
        skill_cat_soft_sub: "Pengalaman Organisasi & Paskibra",
        sk_s1: "Kedisiplinan & Ketahanan Mental",
        sk_s2: "Kerja Sama & Kekompakan Tim",
        sk_s3: "Peraturan Baris-Berbaris (PBB)",
        sk_s4: "Manajemen Waktu & Tanggung Jawab",
        sk_s5: "Komunikasi Efektif",
        contact_tag: "Hubungi Saya",
        contact_title: "Kontak",
        contact_subtitle: "Jangan ragu untuk terhubung atau berdiskusi melalui Email maupun Instagram.",
        btn_send_email: "Kirim Email",
        btn_copy: "Salin",
        btn_copied: "Tersalin!",
        btn_visit_ig: "Kunjungi Instagram",
        footer_text: "© 2026 Alysa Nisfi Mauran. Hak cipta dilindungi."
    },
    en: {
        nav_about: "About Me",
        nav_certs: "Certificates",
        nav_skills: "Skills",
        nav_contact: "Contact",
        hero_badge: "SMKN 1 Kota Blitar",
        hero_welcome: "Welcome to My Portfolio",
        role_tjkt: "TJKT Major Student",
        role_paskibra: "Paskibra Extracurricular",
        cta_explore: "Get to Know Me",
        cta_certs: "View Certificates",
        about_tag: "Short Profile",
        about_title: "About Me",
        about_desc: "I am a student at SMKN 1 Kota Blitar majoring in TJKT (Computer Network and Telecommunications Engineering) and active in the Paskibra (Flag Hoisting Troop) extracurricular at SMKN 1 Kota Blitar.",
        certs_tag: "Achievements & Competence",
        certs_title: "Certificates",
        certs_subtitle: "Click on any certificate image to zoom in and inspect the document.",
        utk_title: "UTK Certificate",
        utk_desc: "Vocational Competency Examination (Uji Terampil Kejuruan) — TJKT",
        utk_card_title: "Vocational Competency Certificate (UTK)",
        view_zoom: "Enlarge Certificate",
        paskibra_certs_title: "Marching Creation Competition Certificates (Paskibra)",
        paskibra_certs_desc: "Achievement records from LKBB competitions with SMKN 1 Kota Blitar Paskibra team",
        lkbb_1: "Paskibra LKBB Certificate #1",
        lkbb_2: "Paskibra LKBB Certificate #2",
        lkbb_3: "Paskibra LKBB Certificate #3",
        lkbb_4: "Paskibra LKBB Certificate #4",
        lkbb_5: "Paskibra LKBB Paskibra Certificate #5",
        lkbb_6: "Paskibra LKBB Certificate #6",
        skills_tag: "Capabilities & Competencies",
        skills_title: "Skills",
        skills_subtitle: "A blend of computer network technical skills (TJKT) and leadership values shaped through Paskibra.",
        skill_cat_tech: "Technical Skills (TJKT)",
        skill_cat_tech_sub: "Computer Network & Telecommunications",
        sk_t1: "Network & MikroTik Configuration",
        sk_t2: "LAN & Fiber Optic Cabling Installation",
        sk_t3: "Hardware & OS Troubleshooting",
        sk_t4: "Basic Server Administration",
        sk_t5: "Wireless Network Management (WLAN)",
        skill_cat_soft: "Soft Skills & Leadership",
        skill_cat_soft_sub: "Organization & Paskibra Experience",
        sk_s1: "Discipline & Mental Resilience",
        sk_s2: "Teamwork & Cohesion",
        sk_s3: "Marching Formation & Drill (PBB)",
        sk_s4: "Time Management & Accountability",
        sk_s5: "Effective Communication",
        contact_tag: "Get in Touch",
        contact_title: "Contact",
        contact_subtitle: "Feel free to connect or reach out via Email or Instagram.",
        btn_send_email: "Send Email",
        btn_copy: "Copy",
        btn_copied: "Copied!",
        btn_visit_ig: "Visit Instagram",
        footer_text: "© 2026 Alysa Nisfi Mauran. All rights reserved."
    }
};

let currentLang = 'id';

function getTranslation(key) {
    return translations[currentLang][key] || key;
}

function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    // Update toggle button active styles
    const btnId = document.getElementById('btn-id');
    const btnEn = document.getElementById('btn-en');

    if (lang === 'id') {
        btnId.className = "px-3 py-1 rounded-full text-xs font-bold transition-all bg-pastel-400 text-pastel-900 shadow-sm";
        btnEn.className = "px-3 py-1 rounded-full text-xs font-bold transition-all text-pastel-800 hover:text-pastel-900";
    } else {
        btnEn.className = "px-3 py-1 rounded-full text-xs font-bold transition-all bg-pastel-400 text-pastel-900 shadow-sm";
        btnId.className = "px-3 py-1 rounded-full text-xs font-bold transition-all text-pastel-800 hover:text-pastel-900";
    }

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}

// Mobile Navigation Toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.add('hidden');
}

// Lightbox Functionality for Viewing Certificates
function openLightbox(imageSrc, titleText) {
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    const title = document.getElementById('lightbox-title');

    img.src = imageSrc;
    img.onerror = function() {
        this.onerror = null;
        this.src = `https://placehold.co/800x600/FEF08A/3B2C0A?text=${encodeURIComponent(imageSrc)}`;
    };
    title.textContent = titleText;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = '';
}

// Close Lightbox on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});

// Copy Email to Clipboard
function copyEmail() {
    const emailText = document.getElementById('email-text').textContent.trim();
    const copyLabel = document.getElementById('copy-label');
    
    const tempInput = document.createElement('textarea');
    tempInput.value = emailText;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);

    copyLabel.textContent = getTranslation('btn_copied');
    setTimeout(() => {
        copyLabel.textContent = getTranslation('btn_copy');
    }, 2000);
}