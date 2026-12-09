/**
 * VELOUR STUDIO — site logic
 * Edit CONFIG below for WhatsApp, Facebook, Web3Forms, and project URLs.
 */
const CONFIG = {
  whatsappNumber: '6289606721993',
  whatsappDefaultMsg: {
    en: "Hi Delano, I saw Velour Studio's portfolio and I'd love to claim a free 48-hour homepage concept preview for my business. Here is my venue name / Instagram: ",
    id: 'Halo Delano, saya sudah melihat portofolio Velour Studio dan tertarik klaim pratinjau konsep halaman depan gratis (48 jam) untuk bisnis saya. Nama bisnis / Instagram saya: ',
  },
  facebookUrl: 'https://www.facebook.com/profile.php?id=61597139259005',
  web3formsAccessKey: 'f2f09fcd-ce71-467d-8520-df19ec5ef801',
  projects: {
    viewfood: 'https://seveng630-arch.github.io/VIEWFOOD/',
    mixmatch: 'https://seveng630-arch.github.io/TORTILA/',
    sanctuary: 'https://seveng630-arch.github.io/findng/',
  },
};

const TRANSLATIONS = {
  en: {
    'nav.concepts': 'Concepts',
    'nav.compare': 'Compare',
    'nav.benefits': 'Benefits',
    'nav.studio': 'Studio',
    'nav.process': 'Process',
    'nav.freePreview': 'Free Preview',
    'dock.home': 'Home',
    'dock.concepts': 'Concepts',
    'dock.preview': 'Preview',
    'dock.compare': 'Compare',
    'dock.contact': 'Contact',
    'hero.badge': 'Accepting 3 New Hospitality & Interior Clients This Month',
    'hero.title':
      'Stop Losing Great Guests Because Your Business Only Has an Instagram Link.',
    'hero.typewriter':
      'Guests judge your restaurant, cafe, or interior studio in 3 seconds on their phone. At Velour Studio, we craft fast, atmospheric websites that capture the true soul of your space—and turn browsers into direct bookings with zero app commissions.',
    'hero.ctaPrimary': 'Claim Your Free Homepage Preview →',
    'hero.ctaSecondary': 'Explore Live Venues ↓',
    'hero.metric1': 'First-Impression Window',
    'hero.metric2': 'Booking App Commissions',
    'hero.metric3': 'From Concept to Live Site',
    'concepts.eyebrow': 'SELECTED CONCEPTS',
    'concepts.heading': 'Built to Make Guests Hungry—and Clients Ready to Hire.',
    'concepts.viewLive': 'View Live Site ↗',
    'concepts.tapLive': 'Tap Image to Open Live Site ↗',
    'concepts.p1.tag': 'RESTAURANT & FINE DINING',
    'concepts.p1.title': 'VIEWFOOD — Turning "Just Looking" Into Reserved Tables',
    'concepts.p1.copy':
      'The Leak: Diners searching Google tonight skip venues without a menu or ambiance preview. The Fix: A moody, editorial flagship site with instant dish exploration and 1-tap booking—zero third-party cuts.',
    'concepts.p2.tag': 'SPECIALTY CAFE & ROASTERY',
    'concepts.p2.title': 'MIXMATCH — Built for the 3-Second Mobile Decision',
    'concepts.p2.copy':
      'The Leak: Coffee lovers hate digging through buried Instagram highlights just to check hours, location, or signature drinks. The Fix: A lightning-fast mobile menu hub built for table QR scans and Google Maps traffic.',
    'concepts.p3.tag': 'INTERIOR & ARCHITECTURAL SPACE',
    'concepts.p3.title': 'The Sanctuary — High-Ticket Client Positioning',
    'concepts.p3.copy':
      'The Leak: Instagram compresses your lighting, wood textures, and spatial flow into tiny squares—making premium work look ordinary. The Fix: A quiet-luxury gallery framed like an architectural magazine that attracts serious projects.',
    'comparison.heading': 'What Happens When Guests Search Your Name Tonight?',
    'comparison.beforeLabel': 'BEFORE — Instagram & Maps Only',
    'comparison.afterLabel': 'AFTER — Your Velour Flagship Website',
    'comparison.beforeCaption':
      'Menus buried in Story Highlights · Slow DM replies · Invisible on Google Search.',
    'comparison.afterCaption':
      'Instant menu, pricing & ambiance · 1-click direct WhatsApp booking · Ranked on local Google Searches.',
    'benefits.eyebrow': 'BUSINESS IMPACT',
    'benefits.heading': 'Why a Flagship Website Pays for Itself',
    'benefits.b1':
      'Capture Google Search Traffic — Show up when locals or tourists search "best cafe near me" or "interior studio".',
    'benefits.b2':
      'Keep 100% of Your Revenue — Stop losing 20–30% margins to third-party booking and delivery apps.',
    'benefits.b3':
      'Close High-Ticket Clients Faster — Bespoke design builds instant authority and eliminates price objections.',
    'benefits.b4':
      'Eliminate Repetitive DMs — Hours, parking, menu, and location answered automatically 24/7.',
    'benefits.b5':
      'Built for Thumbs, Not Just Laptops — Opens in under 1.5 seconds on mobile phones and QR scans.',
    'benefits.b6':
      'Atmosphere You Can Almost Feel — Smooth, restrained motion choreography tailored to your physical space.',
    'studio.founderBar': 'Delano — Founder, Velour Studio',
    'studio.quote':
      '"You poured your heart into designing an unforgettable physical space. My job at Velour Studio is to make sure your online presence commands that exact same respect."',
    'studio.quoteAttr': '— Delano, Founder',
    'studio.g1.title': 'See Your Homepage Before Paying a Single Dollar',
    'studio.g1.body':
      'Custom visual preview built with your actual brand & photos first. Love it? We build it. Not for you? You owe nothing.',
    'studio.g2.title': 'Live & Ready for Guests in 5–7 Days',
    'studio.g2.body':
      'Launched within one week instead of waiting two months for a traditional agency.',
    'studio.g3.title': '100% Ownership—Zero Monthly Lock-In',
    'studio.g3.body':
      'Your domain, code, and assets belong entirely to you forever with no recurring agency retainer.',
    'process.eyebrow': 'HOW IT WORKS',
    'process.heading': 'From First Message to Live Website',
    'process.s1': 'Free 48h Concept Preview',
    'process.s2': 'Structure & Menu/Gallery Setup',
    'process.s3': 'Build & Motion Choreography',
    'process.s4': 'Domain Launch & Full Handover',
    'contact.heading': 'Want to See How Your Venue Would Look as a Flagship Website?',
    'contact.sub':
      "Send me your business name or Instagram handle. Within 48 hours, I'll send back a tailored homepage concept idea—zero pressure, zero obligation.",
    'contact.whatsapp': 'Message on WhatsApp',
    'contact.facebook': 'Ciputra Delano on Facebook',
    'form.name': 'Your Name',
    'form.business': 'Business Name & Instagram / Google Maps Link',
    'form.type': 'Business Type',
    'form.typePlaceholder': 'Select your business type',
    'form.typeCafe': 'Cafe / Coffee Roastery',
    'form.typeRestaurant': 'Restaurant / Fine Dining',
    'form.typeInterior': 'Interior Design Studio',
    'form.typeOther': 'Other Hospitality',
    'form.channel': 'How Should I Send Your Preview Back?',
    'form.whatsappLabel': 'Your WhatsApp Number',
    'form.whatsappPh': 'e.g. +62 812... or +61 4XX...',
    'form.facebookLabel': 'Your Facebook Name or Profile Link',
    'form.facebookPh': 'e.g. John Doe or facebook.com/johndoe',
    'form.emailLabel': 'Your Email Address',
    'form.emailPh': 'e.g. hello@yourvenue.com',
    'form.instagramLabel': 'Your Instagram Username',
    'form.instagramPh': 'e.g. @yourvenue',
    'form.note': 'Short Note (Optional)',
    'form.submit': 'Get My Free 48-Hour Concept Preview →',
    'form.success':
      'Thank you! Your concept preview request is in. We will reply via {channel} within 48 hours.',
    'footer.copy': '© 2026 VELOUR STUDIO. Founded by Delano.',
    'footer.sanctuary': 'The Sanctuary',
  },
  id: {
    'nav.concepts': 'Konsep',
    'nav.compare': 'Bandingkan',
    'nav.benefits': 'Manfaat',
    'nav.studio': 'Studio',
    'nav.process': 'Proses',
    'nav.freePreview': 'Pratinjau Gratis',
    'dock.home': 'Beranda',
    'dock.concepts': 'Konsep',
    'dock.preview': 'Pratinjau',
    'dock.compare': 'Bandingkan',
    'dock.contact': 'Kontak',
    'hero.badge': 'Membuka Slot untuk 3 Klien Kafe, Restoran & Studio Interior Bulan Ini',
    'hero.title':
      'Jangan Biarkan Calon Pelanggan Beralih ke Kompetitor Hanya Karena Bisnis Anda Belum Punya Website.',
    'hero.typewriter':
      'Pelanggan menilai kelas restoran, kafe, atau studio interior Anda dalam 3 detik lewat layar HP. Velour Studio merancang website berkelas yang menangkap atmosfer asli ruang Anda—dan mengubah pengunjung menjadi reservasi langsung tanpa potongan komisi.',
    'hero.ctaPrimary': 'Klaim Pratinjau Konsep Gratis →',
    'hero.ctaSecondary': 'Lihat Demo Bisnis ↓',
    'hero.metric1': 'Waktu Penilaian Pelanggan',
    'hero.metric2': 'Potongan Komisi Aplikasi',
    'hero.metric3': 'Dari Konsep Hingga Tayang',
    'concepts.eyebrow': 'KONSEP PILIHAN',
    'concepts.heading': 'Dirancang untuk Menggugah Selera Tamu—dan Meyakinkan Klien.',
    'concepts.viewLive': 'Lihat Situs Live ↗',
    'concepts.tapLive': 'Ketuk Gambar untuk Buka Situs Live ↗',
    'concepts.p1.tag': 'RESTORAN & FINE DINING',
    'concepts.p1.title': 'VIEWFOOD — Mengubah "Cuma Lihat" Menjadi Meja Terpesan',
    'concepts.p1.copy':
      'Masalah: Tamu yang mencari tempat makan malam di Google melewati restoran tanpa daftar menu dan gambaran suasana. Solusi: Website editorial berkelas dengan eksplorasi menu instan dan reservasi 1-klik tanpa komisi.',
    'concepts.p2.tag': 'KAFE SPESIALTI & ROASTERY',
    'concepts.p2.title': 'MIXMATCH — Dibuat untuk Keputusan Mobile 3 Detik',
    'concepts.p2.copy':
      'Masalah: Pelanggan malas menggali Instagram Story hanya untuk mengecek jam buka, lokasi, atau menu andalan. Solusi: Menu mobile super cepat untuk akses QR meja dan pencarian Google Maps.',
    'concepts.p3.tag': 'INTERIOR & RUANG ARSITEKTUR',
    'concepts.p3.title': 'The Sanctuary — Posisi Klien Bernilai Tinggi',
    'concepts.p3.copy':
      'Masalah: Instagram mengompresi pencahayaan, tekstur kayu, dan tata ruang Anda menjadi kotak kecil sehingga karya mahal terlihat biasa saja. Solusi: Galeri quiet-luxury layaknya majalah arsitektur yang menarik klien serius.',
    'comparison.heading': 'Apa yang Terjadi Saat Pelanggan Mencari Nama Bisnis Anda Malam Ini?',
    'comparison.beforeLabel': 'SEBELUM — Hanya Instagram & Maps',
    'comparison.afterLabel': 'SESUDAH — Website Flagship Velour Anda',
    'comparison.beforeCaption':
      'Menu tersembunyi di Story Highlights · Balasan DM lambat · Tidak muncul di Google Search.',
    'comparison.afterCaption':
      'Menu, harga & suasana instan · Reservasi WhatsApp 1-klik · Muncul di pencarian Google lokal.',
    'benefits.eyebrow': 'DAMPAK BISNIS',
    'benefits.heading': 'Mengapa Website Flagship Membayar Dirinya Sendiri',
    'benefits.b1':
      'Tangkap Traffic Google — Muncul saat orang mencari "kafe terdekat" atau "studio interior".',
    'benefits.b2':
      'Simpan 100% Pendapatan — Hentikan kehilangan margin 20–30% ke aplikasi booking & delivery.',
    'benefits.b3':
      'Tutup Klien Bernilai Tinggi Lebih Cepat — Desain bespoke membangun otoritas instan.',
    'benefits.b4':
      'Hilangkan DM Berulang — Jam buka, parkir, menu, dan lokasi terjawab otomatis 24/7.',
    'benefits.b5':
      'Dibuat untuk Jempol, Bukan Hanya Laptop — Buka di bawah 1,5 detik di HP & scan QR.',
    'benefits.b6':
      'Atmosfer yang Hampir Terasa — Koreografi gerak halus yang disesuaikan dengan ruang fisik Anda.',
    'studio.founderBar': 'Delano — Founder, Velour Studio',
    'studio.quote':
      '"Anda mencurahkan hati merancang ruang fisik yang tak terlupakan. Tugas saya di Velour Studio adalah memastikan kehadiran online Anda mendapat rasa hormat yang setara."',
    'studio.quoteAttr': '— Delano, Founder',
    'studio.g1.title': 'Lihat Homepage Sebelum Bayar Sepeser Pun',
    'studio.g1.body':
      'Pratinjau visual kustom dengan brand & foto asli Anda dulu. Cocok? Kita bangun. Tidak cocok? Anda tidak berutang apa pun.',
    'studio.g2.title': 'Live & Siap Tamu dalam 5–7 Hari',
    'studio.g2.body': 'Diluncurkan dalam satu minggu, bukan menunggu dua bulan seperti agensi tradisional.',
    'studio.g3.title': '100% Milik Anda—Tanpa Lock-In Bulanan',
    'studio.g3.body':
      'Domain, kode, dan aset sepenuhnya milik Anda selamanya tanpa retainer agensi berulang.',
    'process.eyebrow': 'CARA KERJA',
    'process.heading': 'Dari Pesan Pertama hingga Website Live',
    'process.s1': 'Pratinjau Konsep Gratis 48 Jam',
    'process.s2': 'Struktur & Setup Menu/Galeri',
    'process.s3': 'Build & Koreografi Gerak',
    'process.s4': 'Launch Domain & Serah Terima Penuh',
    'contact.heading': 'Ingin Lihat Venue Anda Sebagai Website Flagship?',
    'contact.sub':
      'Kirim nama bisnis atau handle Instagram Anda. Dalam 48 jam, saya kirim ide konsep homepage yang disesuaikan—tanpa tekanan, tanpa kewajiban.',
    'contact.whatsapp': 'Chat via WhatsApp',
    'contact.facebook': 'Ciputra Delano di Facebook',
    'form.name': 'Nama Anda',
    'form.business': 'Nama Bisnis & Instagram / Link Google Maps',
    'form.type': 'Jenis Bisnis',
    'form.typePlaceholder': 'Pilih jenis bisnis',
    'form.typeCafe': 'Kafe / Coffee Roastery',
    'form.typeRestaurant': 'Restoran / Fine Dining',
    'form.typeInterior': 'Studio Desain Interior',
    'form.typeOther': 'Hospitality Lainnya',
    'form.channel': 'Hubungi Kembali Lewat Apa?',
    'form.whatsappLabel': 'Nomor WhatsApp Anda',
    'form.whatsappPh': 'mis. +62 812... atau +61 4XX...',
    'form.facebookLabel': 'Nama Facebook atau Link Profil',
    'form.facebookPh': 'mis. John Doe atau facebook.com/johndoe',
    'form.emailLabel': 'Alamat Email Anda',
    'form.emailPh': 'mis. hello@venueanda.com',
    'form.instagramLabel': 'Username Instagram Anda',
    'form.instagramPh': 'mis. @venueanda',
    'form.note': 'Catatan Singkat (Opsional)',
    'form.submit': 'Dapatkan Pratinjau Konsep Gratis 48 Jam →',
    'form.success':
      'Terima kasih! Permintaan pratinjau konsep Anda sudah masuk. Kami akan membalas lewat {channel} dalam 48 jam.',
    'footer.copy': '© 2026 VELOUR STUDIO. Didirikan oleh Delano.',
    'footer.sanctuary': 'The Sanctuary',
  },
};

const CHANNEL_FIELDS = {
  whatsapp: { labelKey: 'form.whatsappLabel', phKey: 'form.whatsappPh' },
  facebook: { labelKey: 'form.facebookLabel', phKey: 'form.facebookPh' },
  email: { labelKey: 'form.emailLabel', phKey: 'form.emailPh' },
  instagram: { labelKey: 'form.instagramLabel', phKey: 'form.instagramPh' },
};

const CHANNEL_LABELS = {
  en: {
    whatsapp: 'WhatsApp',
    facebook: 'Facebook / Messenger',
    email: 'Email',
    instagram: 'Instagram DM',
  },
  id: {
    whatsapp: 'WhatsApp',
    facebook: 'Facebook / Messenger',
    email: 'Email',
    instagram: 'Instagram DM',
  },
};

let currentLang = localStorage.getItem('velour-lang') || 'en';
let typewriterTimer = null;
let lenisInstance = null;

function t(key) {
  return TRANSLATIONS[currentLang][key] ?? TRANSLATIONS.en[key] ?? key;
}

function formatConceptCopy(text) {
  if (currentLang === 'id') {
    return text
      .replace(/^Masalah:\s*/, '<em>Masalah:</em> ')
      .replace(/\s*Solusi:\s*/, ' <em>Solusi:</em> ');
  }
  return text
    .replace(/^The Leak:\s*/, '<em>The Leak:</em> ')
    .replace(/\s*The Fix:\s*/, ' <em>The Fix:</em> ');
}

function whatsappUrl(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  localStorage.setItem('velour-lang', lang);
  document.documentElement.lang = lang === 'id' ? 'id' : 'en';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = t(key);
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return;
    if (key.startsWith('concepts.p') && key.endsWith('.copy')) {
      el.innerHTML = formatConceptCopy(value);
      return;
    }
    el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  updateReplyChannelFields();
  updateWhatsAppLinks();
  startTypewriter();
}

function updateReplyChannelFields() {
  const channel = document.getElementById('reply-channel')?.value || 'whatsapp';
  const meta = CHANNEL_FIELDS[channel] || CHANNEL_FIELDS.whatsapp;
  const label = document.getElementById('contact-detail-label');
  const input = document.getElementById('contact-detail');
  if (label) {
    label.textContent = t(meta.labelKey);
    label.setAttribute('data-i18n', meta.labelKey);
  }
  if (input) {
    input.placeholder = t(meta.phKey);
    input.setAttribute('data-i18n-placeholder', meta.phKey);
  }
}

function updateWhatsAppLinks() {
  const msg = CONFIG.whatsappDefaultMsg[currentLang];
  const url = whatsappUrl(msg);
  ['whatsapp-direct', 'footer-whatsapp'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = url;
  });
}

function startTypewriter() {
  const el = document.getElementById('typewriter-text');
  if (!el) return;
  const full = t('hero.typewriter');
  if (typewriterTimer) clearInterval(typewriterTimer);
  el.textContent = '';
  let i = 0;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    el.textContent = full;
    return;
  }
  typewriterTimer = setInterval(() => {
    el.textContent = full.slice(0, i);
    i += 1;
    if (i > full.length) clearInterval(typewriterTimer);
  }, 16);
}

function initLanguage() {
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
  setLanguage(currentLang);
}

function initSmoothScroll() {
  const lenisAvailable = typeof Lenis !== 'undefined';
  const gsapAvailable = typeof gsap !== 'undefined';
  if (!lenisAvailable) return;

  lenisInstance = new Lenis({
    smoothWheel: true,
    smoothTouch: false,
    lerp: 0.09,
  });

  function raf(time) {
    lenisInstance.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  if (gsapAvailable && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    lenisInstance.on('scroll', ScrollTrigger.update);
    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        if (arguments.length) lenisInstance.scrollTo(value);
        return lenisInstance.scroll;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: innerWidth, height: innerHeight };
      },
    });
    ScrollTrigger.addEventListener('refresh', () => lenisInstance.resize());
    ScrollTrigger.refresh();
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenisInstance.scrollTo(target, { offset: -80 });
    });
  });
}

function initScrollReveals() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    document.querySelectorAll('.reveal-up').forEach((el) => el.classList.add('is-visible'));
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  document.querySelectorAll('.reveal-up').forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });
}

function initComparisonSlider() {
  const container = document.getElementById('comparison-container');
  const clip = document.getElementById('comparison-clip');
  const handle = document.getElementById('comparison-handle');
  if (!container || !clip || !handle) return;

  let dragging = false;
  let ratio = 0.5;

  const setRatio = (r) => {
    ratio = Math.min(0.98, Math.max(0.02, r));
    const pct = `${ratio * 100}%`;
    clip.style.width = pct;
    handle.style.left = pct;
    container.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
    container.style.setProperty('--comp-w', `${container.offsetWidth}px`);
  };

  const fromClientX = (clientX) => {
    const rect = container.getBoundingClientRect();
    setRatio((clientX - rect.left) / rect.width);
  };

  const onPointerDown = (e) => {
    dragging = true;
    container.setPointerCapture(e.pointerId);
    fromClientX(e.clientX);
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    fromClientX(e.clientX);
  };

  const onPointerUp = (e) => {
    dragging = false;
    try {
      container.releasePointerCapture(e.pointerId);
    } catch (_) {
      /* noop */
    }
  };

  container.addEventListener('pointerdown', onPointerDown);
  container.addEventListener('pointermove', onPointerMove);
  container.addEventListener('pointerup', onPointerUp);
  container.addEventListener('pointercancel', onPointerUp);

  container.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') setRatio(ratio - 0.03);
    if (e.key === 'ArrowRight') setRatio(ratio + 0.03);
  });

  window.addEventListener('resize', () => setRatio(ratio));
  setRatio(0.5);
}

function initSpotlightCards() {
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--spotlight-x', `${x}%`);
      card.style.setProperty('--spotlight-y', `${y}%`);
    });
  });
}

function initFounderCard() {
  const card = document.getElementById('founder-card');
  const glare = document.getElementById('founder-glare');
  if (!card || !glare) return;
  const maxTilt = 10;

  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${px * maxTilt}deg) rotateX(${-py * maxTilt}deg)`;
    glare.style.setProperty('--glare-x', `${(px + 0.5) * 100}%`);
    glare.style.setProperty('--glare-y', `${(py + 0.5) * 100}%`);
  });

  card.addEventListener('pointerleave', () => {
    card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
  });
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  const toggle = () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  };
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
  btn.addEventListener('click', () => {
    if (lenisInstance) lenisInstance.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function getBusinessTypeLabel(value) {
  const map = {
    cafe: 'form.typeCafe',
    restaurant: 'form.typeRestaurant',
    interior: 'form.typeInterior',
    other: 'form.typeOther',
  };
  return t(map[value] || 'form.typeOther');
}

function buildFormWhatsAppMessage(data) {
  const channel = data.reply_channel;
  const channelName = CHANNEL_LABELS[currentLang][channel] || channel;
  const header =
    currentLang === 'id'
      ? 'Halo Delano, saya ingin klaim pratinjau konsep homepage gratis (48 jam) dari form VELOUR:'
      : 'Hi Delano, I would like to claim a free 48-hour homepage concept preview from the VELOUR form:';
  return [
    header,
    '',
    `${currentLang === 'id' ? 'Nama' : 'Name'}: ${data.name}`,
    `${currentLang === 'id' ? 'Bisnis' : 'Business'}: ${data.business}`,
    `${currentLang === 'id' ? 'Jenis' : 'Type'}: ${getBusinessTypeLabel(data.business_type)}`,
    `${currentLang === 'id' ? 'Balas lewat' : 'Reply via'}: ${channelName}`,
    `${t(CHANNEL_FIELDS[channel].labelKey)}: ${data.contact_detail}`,
    data.note ? `${currentLang === 'id' ? 'Catatan' : 'Note'}: ${data.note}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

function readFormData(form) {
  return {
    name: form.name.value.trim(),
    business: form.business.value.trim(),
    business_type: form.business_type.value,
    reply_channel: form.reply_channel.value,
    contact_detail: form.contact_detail.value.trim(),
    note: form.note.value.trim(),
  };
}

function validateFormData(data) {
  return data.name && data.business && data.business_type && data.reply_channel && data.contact_detail;
}

function showFormSuccess(channel) {
  const box = document.getElementById('form-success');
  if (!box) return;
  const channelName = CHANNEL_LABELS[currentLang][channel] || channel;
  box.textContent = t('form.success').replace('{channel}', channelName);
  box.classList.remove('hidden');
}

async function submitForm(e) {
  e.preventDefault();
  const form = e.target;
  const data = readFormData(form);
  if (!validateFormData(data)) {
    form.reportValidity();
    return;
  }

  const fallback =
    CONFIG.web3formsAccessKey === 'YOUR_WEB3FORMS_ACCESS_KEY' || !CONFIG.web3formsAccessKey;

  if (fallback) {
    window.open(whatsappUrl(buildFormWhatsAppMessage(data)), '_blank', 'noopener,noreferrer');
    showFormSuccess(data.reply_channel);
    return;
  }

  const payload = {
    access_key: CONFIG.web3formsAccessKey,
    subject: 'VELOUR — New Concept Preview Request',
    name: data.name,
    business: data.business,
    business_type: getBusinessTypeLabel(data.business_type),
    reply_channel: CHANNEL_LABELS.en[data.reply_channel],
    contact_detail: data.contact_detail,
    message: data.note || '(no note)',
  };

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!json.success) throw new Error('submit failed');
    showFormSuccess(data.reply_channel);
    form.reset();
    updateReplyChannelFields();
  } catch (err) {
    window.open(whatsappUrl(buildFormWhatsAppMessage(data)), '_blank', 'noopener,noreferrer');
    showFormSuccess(data.reply_channel);
  }
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const channelSelect = document.getElementById('reply-channel');
  const accessKeyField = document.getElementById('access-key-field');
  const waBtn = document.getElementById('whatsapp-form-send');
  if (accessKeyField) accessKeyField.value = CONFIG.web3formsAccessKey;

  channelSelect?.addEventListener('change', updateReplyChannelFields);
  form?.addEventListener('submit', submitForm);

  waBtn?.addEventListener('click', () => {
    if (!form) return;
    const data = readFormData(form);
    if (!validateFormData(data)) {
      form.reportValidity();
      return;
    }
    window.open(whatsappUrl(buildFormWhatsAppMessage(data)), '_blank', 'noopener,noreferrer');
  });
}

function initIcons() {
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initLanguage();
  initSmoothScroll();
  initScrollReveals();
  initComparisonSlider();
  initSpotlightCards();
  initFounderCard();
  initBackToTop();
  initContactForm();
});
