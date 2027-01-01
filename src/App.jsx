import React, { useState, useEffect, useMemo } from 'react';
import {
  Menu, X, CheckCircle, ArrowRight, ShieldCheck, Zap, Sparkles, TrendingUp,
  Users, FileText, Palette, Megaphone, BarChart3, Clock, Award, MessageCircle,
  Copy, QrCode, Search, Upload, CreditCard, Wallet, LogOut, LayoutDashboard,
  Package, Settings, Download, ChevronRight, Star, Building2, Check, AlertCircle,
  RefreshCw, Eye, ExternalLink, Lock, UserCheck
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  AreaChart, Area
} from 'recharts';

// --- KONFIGURASI SISTEM & BRAND ---
const WA_NUMBER = '6281330527967';
const RECEIPT_DRIVE_URL = 'https://drive.google.com/drive/folders/1v-gpH3-9Z5eSsCpcO084D4cLcZo2lQeK?usp=sharing';
const REF_DRIVE_URL = 'https://drive.google.com/drive/folders/1hxaI6iE93ruMsa-_KJPaKh4GK0EVCHBr?usp=sharing';
const WA_GROUP_KONSULTASI = 'https://chat.whatsapp.com/F1GwPLvpkXKKo9O9qOtgkA';

const BANKS = [
  { bank: 'BCA', an: 'Yulyani Dewi', rek: '5120706537' },
  { bank: 'BSI', an: 'Yulyani Dewi', rek: '7110525944' },
  { bank: 'MANDIRI', an: 'Yulyani Dewi', rek: '1420004113154' },
  { bank: 'BRI', an: 'Yulyani Dewi', rek: '202901001339535' },
  { bank: 'BNI', an: 'Yulyani Dewi', rek: '0050539906' },
];

const INITIAL_SERVICES = [
  {
    id: 'srv-1',
    category: 'AI Creative Studio',
    name: 'Desain Logo & Branding',
    desc: 'Identitas visual profesional lengkap dengan panduan warna dan tipografi.',
    price: 149000,
    duration: '2-3 Hari Kerja',
    revisions: 2,
    tier: 'Basic',
    features: ['3 Konsep Desain Logo', 'File Master HD (PNG/PDF)', 'Panduan Warna & Font', 'Gratis Mockup'],
  },
  {
    id: 'srv-2',
    category: 'AI Creative Studio',
    name: 'Company Profile Profesional',
    desc: 'Profil usaha modern dan meyakinkan untuk presentasi klien maupun tender.',
    price: 249000,
    duration: '3-5 Hari Kerja',
    revisions: 3,
    tier: 'Professional',
    features: ['Hingga 12 Halaman', 'Copywriting Profesional', 'Layout Premium Corporate', 'Format PDF Siap Cetak'],
  },
  {
    id: 'srv-3',
    category: 'AI Creative Studio',
    name: 'Konten Media Sosial & Video AI',
    desc: 'Desain feed, story, dan video promosi berbasis AI untuk meningkatkan engagement.',
    price: 249000,
    duration: '3-4 Hari Kerja',
    revisions: 2,
    tier: 'Professional',
    features: ['8 Desain Feed/Story', '1 Video Promosi AI 30s', 'Caption & Riset Hashtag', 'Kalender Konten'],
  },
  {
    id: 'srv-4',
    category: 'AI Smart Office',
    name: 'Proposal Bisnis & Dokumen Administrasi',
    desc: 'Penyusunan proposal kerjasama, SOP, surat resmi, dan laporan kegiatan rapi.',
    price: 149000,
    duration: '2-3 Hari Kerja',
    revisions: 2,
    tier: 'Basic',
    features: ['Struktur Bahasa Korporat', 'Desain Cover Profesional', 'Format Word & PDF', 'Revisi Ringan 2x'],
  },
  {
    id: 'srv-5',
    category: 'AI Smart Office',
    name: 'Pengolahan Data & Dashboard Excel',
    desc: 'Otomatisasi laporan keuangan, rekap penjualan, dan dashboard visual interaktif.',
    price: 249000,
    duration: '3-5 Hari Kerja',
    revisions: 2,
    tier: 'Professional',
    features: ['Rumus Otomatis & Pivot', 'Dashboard Grafik Interaktif', 'Panduan Penggunaan', 'Keamanan Data'],
  },
  {
    id: 'srv-6',
    category: 'Digital Business Support',
    name: 'Strategi Pemasaran & Digital Campaign',
    desc: 'Perencanaan bisnis, copywriting promosi, dan eksekusi kampanye digital UMKM.',
    price: 399000,
    duration: '5 Hari Kerja',
    revisions: 3,
    tier: 'Premium',
    features: ['Audit Bisnis & Kompetitor', 'Strategi Funnel 30 Hari', '10 Copywriting Promosi', 'Konsultasi 1-on-1'],
  },
  // --- PRODUK KATALOG PAKET HEMAT (TURUN 50%) ---
  {
    id: 'ph-katalog',
    category: 'AI Creative Studio',
    name: 'Desain Katalog Produk (Paket Hemat)',
    desc: 'Katalog promosi profesional & menarik.',
    originalPrice: 25000,
    price: 12500,
    duration: '1-2 Hari Kerja',
    revisions: 1,
    tier: 'Basic',
    features: ['Desain Katalog Digital', 'File HD Siap Sebar', '1x Revisi Ringan'],
  },
  {
    id: 'ph-flyer',
    category: 'AI Creative Studio',
    name: 'Desain Flyer / E-Flyer (Paket Hemat)',
    desc: 'Poster promosi untuk media cetak dan online (IG, FB, WA, TikTok).',
    originalPrice: 25000,
    price: 12500,
    duration: '1 Hari Kerja',
    revisions: 1,
    tier: 'Basic',
    features: ['Ukuran Feed/Story/Cetak', 'File HD PNG/JPG', '1x Revisi Ringan'],
  },
  {
    id: 'ph-proposal',
    category: 'AI Smart Office',
    name: 'Pembuatan Proposal (Paket Hemat)',
    desc: 'Proposal bisnis, kerja sama, kegiatan, atau pengajuan dana.',
    originalPrice: 50000,
    price: 25000,
    duration: '2 Hari Kerja',
    revisions: 1,
    tier: 'Basic',
    features: ['Struktur Bahasa Rapi', 'Format Word & PDF', '1x Revisi Ringan'],
  },
  {
    id: 'ph-compro',
    category: 'AI Creative Studio',
    name: 'Company Profile (Paket Hemat)',
    desc: 'Profil usaha/instansi yang profesional, modern, dan meyakinkan.',
    originalPrice: 75000,
    price: 37500,
    duration: '2-3 Hari Kerja',
    revisions: 1,
    tier: 'Basic',
    features: ['Desain Modern & Elegan', 'Format PDF Siap Kirim', '1x Revisi Ringan'],
  },
  {
    id: 'ph-ppt',
    category: 'AI Smart Office',
    name: 'Presentasi PPT Profesional (Paket Hemat)',
    desc: 'Desain slide presentasi menarik, rapi, dan siap pakai.',
    originalPrice: 50000,
    price: 25000,
    duration: '1-2 Hari Kerja',
    revisions: 1,
    tier: 'Basic',
    features: ['Slide Rapi & Informatif', 'Format PPTX & PDF', '1x Revisi Ringan'],
  },
  {
    id: 'ph-video-ai',
    category: 'AI Creative Studio',
    name: 'Video Promosi & Konten AI (Paket Hemat)',
    desc: 'Video marketing, video pendek (15–60 detik), & konten berbasis AI.',
    originalPrice: 50000,
    price: 25000,
    duration: '1-2 Hari Kerja',
    revisions: 1,
    tier: 'Basic',
    features: ['Durasi 15–60 Detik', 'Kualitas HD MP4', '1x Revisi Ringan'],
  },
  {
    id: 'ph-logo',
    category: 'AI Creative Studio',
    name: 'Desain Logo & Branding (Paket Hemat)',
    desc: 'Pembuatan logo, identitas visual, dan branding lengkap usaha Anda.',
    originalPrice: 50000,
    price: 25000,
    duration: '1-2 Hari Kerja',
    revisions: 1,
    tier: 'Basic',
    features: ['Konsep Logo Modern', 'File PNG Transparan & JPG', '1x Revisi Ringan'],
  },
  {
    id: 'ph-socmed',
    category: 'Digital Business Support',
    name: 'Social Media Management (Paket Hemat)',
    desc: 'Kelola konten, desain, format posting, dan jadwal tayang media sosial.',
    originalPrice: 149000,
    price: 74500,
    duration: 'Bulanan',
    revisions: 2,
    tier: 'Basic',
    features: ['Jadwal Tayang Rutin', 'Desain & Caption Konten', 'Laporan Singkat'],
  },
  {
    id: 'ph-konsultasi',
    category: 'AI Smart Office',
    name: 'Konsultasi & Pendampingan AI (Paket Hemat)',
    desc: 'Pelatihan, konsultasi, dan penerapan AI untuk bisnis/UMKM.',
    originalPrice: 50000,
    price: 10000,
    duration: 'Per Sesi',
    revisions: 1,
    tier: 'Basic',
    isConsultation: true,
    features: ['Sesi Konsultasi AI', 'Panduan Prompt Bisnis', 'Masuk Grup WA ISB'],
  },
  // --- PRODUKSI VIDEO AI KORPORAT & BISNIS ---
  {
    id: 'vid-corp-30',
    category: 'AI Creative Studio',
    name: 'Video AI Korporat & Company Profile (30 Detik)',
    desc: 'Produksi video profil perusahaan, dokumentasi resmi, atau promosi bisnis berbasis AI berdurasi 30 detik dengan visual sinematik profesional.',
    price: 25000,
    duration: '1-2 Hari Kerja',
    revisions: 1,
    tier: 'Basic',
    features: ['Durasi 30 Detik HD', 'Konsep Visual Korporat', 'Voice Over & Musik AI', 'Pemesanan > 1 video diskon 25%'],
  },
  {
    id: 'vid-corp-60',
    category: 'AI Creative Studio',
    name: 'Video AI Korporat & Company Profile (60 Detik)',
    desc: 'Layanan pembuatan video presentasi bisnis, dokumentasi kegiatan, dan company profile berdurasi 60 detik untuk meningkatkan kredibilitas brand.',
    price: 50000,
    duration: '2 Hari Kerja',
    revisions: 1,
    tier: 'Basic',
    features: ['Durasi 60 Detik HD', 'Storytelling Bisnis Profesional', 'Voice Over & Musik AI', 'Pemesanan > 1 video diskon 25%'],
  },
  {
    id: 'vid-corp-120',
    category: 'AI Creative Studio',
    name: 'Video AI Korporat & Company Profile (± 120 Detik)',
    desc: 'Paket komprehensif video company profile, dokumentasi perusahaan, atau kampanye bisnis durasi kurang/lebih 120 detik. Diskon 25% untuk setiap pemesanan.',
    originalPrice: 120000,
    price: 90000,
    duration: '2-3 Hari Kerja',
    revisions: 2,
    tier: 'Basic',
    features: ['Durasi ± 120 Detik Full HD', 'Diskon 25% (Hemat Rp30.000)', 'Pemesanan > 1 video diskon 25%', 'Voice Over & Musik AI'],
  },
  // --- PRODUKSI FILM & ANIMASI ---
  {
    id: 'film-30',
    category: 'AI Creative Studio',
    name: 'Film Dracin / Horor / Drakor / Animasi (30 Detik)',
    desc: 'Produksi konten film pendek atau animasi AI berdurasi 30 detik siap tayang.',
    price: 35000,
    duration: '1-2 Hari Kerja',
    revisions: 1,
    tier: 'Basic',
    features: ['Durasi 30 Detik HD', 'Visual Sinematik AI', 'Audio & Efek Suara'],
  },
  {
    id: 'film-60',
    category: 'AI Creative Studio',
    name: 'Film Dracin / Horor / Drakor / Animasi (60 Detik)',
    desc: 'Produksi konten film pendek atau animasi AI berdurasi 60 detik siap tayang.',
    price: 70000,
    duration: '2 Hari Kerja',
    revisions: 1,
    tier: 'Basic',
    features: ['Durasi 60 Detik HD', 'Visual Sinematik AI', 'Audio & Efek Suara'],
  },
  {
    id: 'film-120',
    category: 'AI Creative Studio',
    name: 'Film Dracin / Horor / Drakor / Animasi (120 Detik)',
    desc: 'Produksi konten film pendek atau animasi AI berdurasi 120 detik siap tayang.',
    price: 140000,
    duration: '2-3 Hari Kerja',
    revisions: 2,
    tier: 'Basic',
    features: ['Durasi 120 Detik Full HD', 'Alur Cerita Terstruktur', 'Audio & Efek Suara'],
  },
  {
    id: 'film-amatir-10',
    category: 'AI Creative Studio',
    name: 'Paket Film Amatir (10 Episode)',
    desc: 'Produksi serial film AI 10 episode lengkap dengan bonus ide/skenario, cover movie, dan storyboard.',
    price: 500000,
    duration: '7-10 Hari Kerja',
    revisions: 2,
    tier: 'Custom',
    features: ['10 Episode Film AI', 'Bonus Ide & Skenario', 'Bonus Cover Movie', 'Bonus Storyboard'],
  },
  {
    id: 'film-eksklusif-10',
    category: 'AI Creative Studio',
    name: 'Paket Film Eksklusif (10 Episode)',
    desc: 'Produksi serial film AI eksklusif 10 episode kualitas sinematik tinggi dengan arahan visual detail.',
    price: 1500000,
    duration: '14 Hari Kerja',
    revisions: 3,
    tier: 'Custom',
    features: ['10 Episode Kualitas Eksklusif', 'Karakter & Scene Konsisten', 'Full Audio & Mastering', 'Prioritas Pengerjaan'],
  },
  // --- DESAIN ARSITEKTUR & PROPERTI ---
  {
    id: 'ars-lengkap',
    category: 'AI Creative Studio',
    name: 'Paket Desain Rumah Lengkap',
    desc: 'Paket lengkap meliputi Proposal, RAB, desain denah 1 dimensi, visual 3D, desain interior, dan eksterior.',
    price: 250000,
    duration: '3-5 Hari Kerja',
    revisions: 2,
    tier: 'Professional',
    features: ['Proposal & RAB Lengkap', 'Desain Denah 1 Dimensi', 'Visualisasi 3D', 'Desain Interior & Eksterior'],
  },
  {
    id: 'ars-lengkap-video',
    category: 'AI Creative Studio',
    name: 'Paket Desain Rumah Lengkap + Video 3D',
    desc: 'Seluruh fasilitas desain rumah lengkap ditambah video animasi 3D walkthrough yang realistis.',
    price: 1500000,
    duration: '7-10 Hari Kerja',
    revisions: 3,
    tier: 'Custom',
    features: ['Proposal, RAB & Denah 1D', '3D Interior & Eksterior', 'Video Animasi 3D Walkthrough', 'File Master HD'],
  },
  // --- PEMBUATAN WEBDESIGN (PROMO JAN - FEB 2027) ---
  {
    id: 'web-promo',
    category: 'Digital Business Support',
    name: 'Pembuatan Webdesign (Promo Jan–Feb 2027)',
    desc: 'Jasa pembuatan desain website profesional & responsif tanpa pembelian hosting. Diskon 50% selama promo Januari – Februari 2027.',
    originalPrice: 300000,
    price: 150000,
    duration: '3-5 Hari Kerja',
    revisions: 2,
    tier: 'Basic',
    features: ['Desain Responsif Mobile & Desktop', 'Tanpa Pembelian Hosting', 'Promo Diskon 50% Jan–Feb 2027', 'Siap Online'],
  },
  {
    id: 'ph-custom',
    category: 'Digital Business Support',
    name: 'Paket Custom Sesuai Kebutuhan',
    desc: 'Layanan desain & konten digital fleksibel sesuai permintaan Anda.',
    price: 0,
    isCustom: true,
    duration: 'Fleksibel',
    revisions: 2,
    tier: 'Custom',
    features: ['Kebutuhan Fleksibel', 'Diskusi Langsung Admin', 'Penawaran Terbaik'],
  },
  // --- JASA PEMBUATAN E-BOOK ---
  {
    id: 'ebook-service',
    category: 'AI Smart Office',
    name: 'Jasa Pembuatan E-Book Profesional',
    desc: 'Dari Ide Menjadi Karya Digital Profesional. Tersedia Paket Basic (Rp99.000), Standard (Rp199.000 - Paling Diminati), dan Premium (Rp399.000).',
    price: 99000,
    duration: '3-7 Hari Kerja',
    revisions: 2,
    tier: 'Basic',
    isEbook: true,
    features: ['Basic (Rp99.000) – Maks. 10 Hal', 'Standard (Rp199.000) – Paling Diminati', 'Premium (Rp399.000) – Maks. 40 Hal', 'Tersedia 10 Layanan Tambahan (Add-On)'],
  },
];

const EBOOK_PACKAGES = [
  {
    id: 'Basic',
    name: 'Basic',
    price: 99000,
    popular: false,
    desc: 'Solusi ekonomis untuk pembuatan e-book sederhana dan menarik. Maks. 10 halaman, 1x revisi.',
    note: 'Pelanggan menyediakan naskah atau materi utama.',
    features: [
      'Maksimal 10 halaman',
      'Konsultasi konsep dan tema',
      'Editing dan proofreading dasar',
      'Desain cover sederhana',
      'Layout dan tata letak halaman',
      'Penyesuaian font dan warna',
      'Daftar isi dan nomor halaman',
      'File PDF berkualitas',
      '1 kali revisi',
    ],
  },
  {
    id: 'Standard',
    name: 'Standard',
    price: 199000,
    popular: true,
    desc: 'Solusi profesional untuk e-book pendidikan, bisnis, panduan, dan personal branding. Maks. 20 halaman, 2x revisi.',
    note: '',
    features: [
      'Maksimal 20 halaman',
      'Konsultasi konsep dan tema',
      'Penyusunan judul dan outline',
      'Penulisan & pengembangan materi dari bahan pelanggan',
      'Editing dan proofreading',
      'Desain cover profesional',
      'Layout halaman profesional',
      'Ilustrasi dan ikon',
      'Tabel dan elemen visual',
      'Daftar isi dan nomor halaman',
      'File PDF berkualitas tinggi',
      'Mockup 3D e-book',
      '2 kali revisi',
    ],
  },
  {
    id: 'Premium',
    name: 'Premium',
    price: 399000,
    popular: false,
    desc: 'Solusi eksklusif untuk kebutuhan bisnis, profesional, lembaga, dan produk digital. Maks. 40 halaman, 3x revisi.',
    note: '',
    features: [
      'Maksimal 40 halaman',
      'Konsultasi konsep & pengembangan ide',
      'Penyusunan judul, outline & struktur bab',
      'Penulisan & pengembangan materi dari bahan pelanggan',
      'Editing dan proofreading menyeluruh',
      'Desain cover premium',
      'Layout profesional dan eksklusif',
      'Ilustrasi dan ikon pendukung',
      'Infografis sederhana, tabel & diagram',
      'Daftar isi otomatis & identitas visual e-book',
      'File PDF berkualitas tinggi & Konversi EPUB',
      'Mockup 3D profesional',
      '3 kali revisi',
    ],
  },
];

const EBOOK_ADDONS = [
  { id: 'Tidak ada', name: 'Tidak ada', price: 0, label: 'Tidak ada' },
  { id: 'Tambahan 5 halaman', name: 'Tambahan 5 halaman', price: 25000, label: 'Tambahan 5 halaman (+Rp25.000)' },
  { id: 'Desain cover premium', name: 'Desain cover premium', price: 50000, label: 'Desain cover premium (+Rp50.000)' },
  { id: 'Mockup 3D e-book', name: 'Mockup 3D e-book', price: 25000, label: 'Mockup 3D e-book (+Rp25.000)' },
  { id: 'Konversi PDF ke EPUB', name: 'Konversi PDF ke EPUB', price: 50000, label: 'Konversi PDF ke EPUB (+Rp50.000)' },
  { id: 'Pembuatan infografis', name: 'Pembuatan infografis', price: 25000, label: 'Pembuatan infografis (+Rp25.000/gambar)' },
  { id: 'Penulisan materi tambahan', name: 'Penulisan materi tambahan', price: 10000, label: 'Penulisan materi tambahan (+Rp10.000/halaman)' },
  { id: 'Revisi tambahan', name: 'Revisi tambahan', price: 15000, label: 'Revisi tambahan (+Rp15.000)' },
  { id: 'Materi promosi e-book', name: 'Materi promosi e-book', price: 50000, label: 'Materi promosi e-book (+Rp50.000)' },
  { id: 'Desain banner promosi', name: 'Desain banner promosi', price: 35000, label: 'Desain banner promosi (+Rp35.000)' },
  { id: 'Pembuatan QR Code e-book', name: 'Pembuatan QR Code e-book', price: 10000, label: 'Pembuatan QR Code e-book (+Rp10.000)' },
];

const INITIAL_PACKAGES = [
  {
    id: 'starter',
    name: 'ISB Starter Business',
    tier: 'Basic',
    price: 149000,
    commissionRate: 0.10,
    popular: false,
    desc: 'Cocok untuk UMKM baru yang ingin mulai tampil profesional.',
    features: ['1 Flyer promosi', '5 Caption pemasaran', '1 Desain profil bisnis sederhana', '1 Kali revisi ringan'],
  },
  {
    id: 'growth',
    name: 'ISB Business Growth',
    tier: 'Professional',
    price: 249000,
    commissionRate: 0.12,
    popular: true,
    desc: 'Untuk bisnis yang aktif berpromosi dan butuh konten rutin.',
    features: ['5 Desain konten', '1 Video AI 15 detik', '10 Caption promosi', 'Kalender konten 14 hari', '2 Kali revisi ringan'],
  },
  {
    id: 'premium',
    name: 'ISB Smart Business Premium',
    tier: 'Premium',
    price: 399000,
    commissionRate: 0.15,
    popular: false,
    desc: 'Solusi lengkap untuk UMKM dan perusahaan yang butuh dukungan penuh.',
    features: ['8 Desain konten', '2 Video promosi AI', '15 Caption promosi', 'Kalender konten bulanan', 'Laporan pekerjaan bulanan'],
  },
  {
    id: 'custom',
    name: 'ISB Custom Enterprise',
    tier: 'Custom',
    price: 500000,
    commissionRate: 0.15,
    popular: false,
    desc: 'Paket fleksibel maksimal sesuai kebutuhan spesifik bisnis Anda.',
    features: ['Kombinasi layanan kreatif & kantor', 'Prioritas pengerjaan', 'Konsultasi bisnis AI', 'Revisi fleksibel'],
  },
];

const PORTFOLIO_ITEMS = [
  { id: 1, title: 'Kopi Nusantara', category: 'Social Media Design', desc: 'Flyer & kampanye promo coffee shop lokal.', color: 'from-amber-900 to-stone-900' },
  { id: 2, title: 'GlowSkin Skincare', category: 'Branding', desc: 'Konten visual & identitas produk skincare alami.', color: 'from-rose-900 to-slate-900' },
  { id: 3, title: 'Catering Nusantara', category: 'Logo Design', desc: 'Brosur, katalog menu, dan branding kuliner.', color: 'from-emerald-900 to-slate-900' },
  { id: 4, title: 'Alya Fashion', category: 'Fashion Catalogue', desc: 'Katalog busana muslim modern & lookbook.', color: 'from-indigo-900 to-slate-900' },
  { id: 5, title: 'PT Maju Bersama', category: 'Company Profile', desc: 'Company profile korporat 16 halaman siap tender.', color: 'from-blue-950 to-slate-900' },
  { id: 6, title: 'Proposal UMKM Berdaya', category: 'Business Document', desc: 'Proposal pengajuan kemitraan & RAB lengkap.', color: 'from-slate-800 to-slate-950' },
];

const TESTIMONIALS = [
  { name: 'Rina Wijaya', role: 'Owner Kopi Nusantara', text: 'Desain cepat, modern, dan harga sangat bersahabat untuk UMKM. Penjualan promo kami naik drastis!' },
  { name: 'Budi Santoso', role: 'Direktur CV Maju Jaya', text: 'Company profile dan proposal dari ISB Smart Office sangat rapi dan profesional. Membantu kami lolos tender.' },
  { name: 'Siti Aminah', role: 'Mitra Marketing (ISB001)', text: 'Sistem referralnya transparan, komisi otomatis terhitung dan pencairannya sangat mudah.' },
];

const INITIAL_MARKETING_PARTNERS = [
  { id: 'MKT-001', refCode: 'ISB001', name: 'Siti Aminah', email: 'siti@isbpartner.com', phone: '081234567890', bank: 'BCA - 1234567890 a.n. Siti Aminah', status: 'ACTIVE', joinedAt: '2026-10-12' },
  { id: 'MKT-002', refCode: 'ISB002', name: 'Ahmad Fauzi', email: 'ahmad@isbpartner.com', phone: '085678901234', bank: 'BRI - 9876543210 a.n. Ahmad Fauzi', status: 'PENDING', joinedAt: '2026-12-20' },
];

const INITIAL_ORDERS = [
  {
    id: 'ISB-202612-101',
    date: '2026-12-28',
    customerName: 'Budi Santoso',
    customerPhone: '081299998888',
    customerEmail: 'budi@customer.com',
    companyName: 'CV Maju Jaya',
    packageId: 'growth',
    packageName: 'ISB Business Growth',
    tier: 'Professional',
    amount: 249000,
    commissionRate: 0.12,
    commissionAmount: 29880,
    commissionStatus: 'PAYABLE', // PENDING | APPROVED | PAYABLE | PAID
    paymentMethod: 'Transfer Bank (BCA)',
    paymentStatus: 'VERIFIED', // UNPAID | WAITING | VERIFIED
    orderStatus: 'Selesai',
    referralCode: 'ISB001',
    description: 'Kebutuhan konten IG 14 hari & video AI promo produk akhir tahun.',
    deadline: '2027-01-02',
  },
  {
    id: 'ISB-202612-102',
    date: '2026-12-30',
    customerName: 'Rina Wijaya',
    customerPhone: '081311112222',
    customerEmail: 'rina@kopi.id',
    companyName: 'Kopi Nusantara',
    packageId: 'starter',
    packageName: 'ISB Starter Business',
    tier: 'Basic',
    amount: 149000,
    commissionRate: 0.10,
    commissionAmount: 14900,
    commissionStatus: 'APPROVED',
    paymentMethod: 'QRIS',
    paymentStatus: 'VERIFIED',
    orderStatus: 'Dalam Proses',
    referralCode: 'ISB001',
    description: 'Flyer promo tahun baru & 5 caption Instagram.',
    deadline: '2027-01-03',
  },
];

const INITIAL_WITHDRAWALS = [
  { id: 'WD-001', partnerId: 'MKT-001', refCode: 'ISB001', partnerName: 'Siti Aminah', amount: 50000, bank: 'BCA - 1234567890', status: 'Paid', date: '2026-12-15' },
];

const CHART_DATA = [
  { name: 'Agu', omzet: 1200000, komisi: 144000 },
  { name: 'Sep', omzet: 1850000, komisi: 222000 },
  { name: 'Okt', omzet: 2400000, komisi: 288000 },
  { name: 'Nov', omzet: 3100000, komisi: 372000 },
  { name: 'Des', omzet: 4250000, komisi: 510000 },
];

const formatIDR = (num) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num || 0);

const exportCSV = (filename, rows) => {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(','),
    ...rows.map(r => headers.map(h => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(','))
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
};

export default function App() {
  // Navigation & Auth State
  const [activePage, setActivePage] = useState('home'); // home | about | services | pricing | portfolio | howto | marketing | order | track | contact | dashboard
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [adminEmailInput, setAdminEmailInput] = useState('');
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [currentUser, setCurrentUser] = useState(null); // { role: 'ADMIN'|'MARKETING'|'CUSTOMER', name, email, refCode? }
  const [toast, setToast] = useState(null);

  // Core Data State
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [packages, setPackages] = useState(INITIAL_PACKAGES);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [partners, setPartners] = useState(INITIAL_MARKETING_PARTNERS);
  const [withdrawals, setWithdrawals] = useState(INITIAL_WITHDRAWALS);
  const [adminTab, setAdminTab] = useState('overview'); // overview | orders | partners | withdrawals | packages

  // Order Form State
  const [orderForm, setOrderForm] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    packageId: 'starter',
    paymentMethod: 'Transfer Bank (BCA)',
    description: '',
    deadline: '',
    referralCode: '',
  });
  const [hasUploadedReceipt, setHasUploadedReceipt] = useState(false);

  // E-Book Order Form State
  const [ebookForm, setEbookForm] = useState({
    name: '',
    phone: '',
    email: '',
    title: '',
    category: 'Bisnis & UMKM',
    packageTier: 'Basic',
    targetAudience: '',
    pageCount: '',
    description: '',
    existingMaterial: 'Belum ada (disusun oleh tim ISB)',
    designStyle: 'Modern & Minimalis',
    designColor: 'Navy Blue & Gold',
    addOn: 'Tidak ada',
    specialRequest: '',
    paymentMethod: 'Transfer Bank (BCA)',
    referralCode: '',
  });
  const [hasUploadedEbookReceipt, setHasUploadedEbookReceipt] = useState(false);

  // Track Order State
  const [trackQuery, setTrackQuery] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(null);

  // Partner Registration Form
  const [partnerForm, setPartnerForm] = useState({
    name: '', phone: '', email: '', bank: '',
  });

  // Withdrawal Modal/Input
  const [withdrawAmount, setWithdrawAmount] = useState('');

  // Auto-detect referral from URL ?ref=ISB001
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get('ref');
      if (ref) {
        setOrderForm(prev => ({ ...prev, referralCode: ref.toUpperCase() }));
      }
    } catch {
      // ignore
    }
  }, []);

  const notify = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const navigate = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openOrderWithPackage = (pkgId) => {
    if (pkgId === 'ebook-service') {
      navigate('ebook-order');
      return;
    }
    setOrderForm(prev => ({ ...prev, packageId: pkgId }));
    navigate('order');
  };

  const selectedEbookPkg = useMemo(() => {
    return EBOOK_PACKAGES.find(p => p.id === ebookForm.packageTier) || EBOOK_PACKAGES[0];
  }, [ebookForm.packageTier]);

  const selectedEbookAddOn = useMemo(() => {
    return EBOOK_ADDONS.find(a => a.id === ebookForm.addOn) || EBOOK_ADDONS[0];
  }, [ebookForm.addOn]);

  const totalEbookPrice = selectedEbookPkg.price + selectedEbookAddOn.price;

  const selectedPkg = useMemo(() => {
    const foundPkg = packages.find(p => p.id === orderForm.packageId);
    if (foundPkg) return foundPkg;
    const foundSrv = services.find(s => s.id === orderForm.packageId);
    if (foundSrv) {
      return {
        id: foundSrv.id,
        name: foundSrv.name,
        tier: foundSrv.tier,
        price: foundSrv.price,
        commissionRate: foundSrv.tier === 'Premium' ? 0.15 : foundSrv.tier === 'Professional' ? 0.12 : 0.10,
      };
    }
    return packages[0];
  }, [orderForm.packageId, packages, services]);

  const handleLoginDemo = (role) => {
    if (role === 'ADMIN') {
      if (adminEmailInput.trim().toLowerCase() !== 'isbsmartoffice@gmail.com') {
        notify('Akses ditolak! Hanya email isbsmartoffice@gmail.com yang diizinkan masuk sebagai Owner.', 'error');
        return;
      }
      if (adminPasswordInput !== 'b1sm1ll4h') {
        notify('Akses ditolak! Password Owner salah.', 'error');
        return;
      }
      setCurrentUser({ role: 'ADMIN', name: 'Owner ISB (Super Admin)', email: 'isbsmartoffice@gmail.com' });
      setAdminEmailInput('');
      setAdminPasswordInput('');
    } else if (role === 'MARKETING') {
      setCurrentUser({ role: 'MARKETING', name: 'Siti Aminah', email: 'siti@isbpartner.com', refCode: 'ISB001', partnerId: 'MKT-001' });
    } else {
      setCurrentUser({ role: 'CUSTOMER', name: 'Budi Santoso', email: 'budi@customer.com' });
    }
    setLoginModalOpen(false);
    navigate('dashboard');
    notify(`Berhasil login sebagai ${role}`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('home');
    notify('Anda telah keluar dari akun.', 'info');
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!hasUploadedReceipt) {
      notify('Wajib klik tombol Upload Bukti Pembayaran terlebih dahulu!', 'error');
      return;
    }

    const validPartner = partners.find(
      p => p.refCode.toUpperCase() === orderForm.referralCode.trim().toUpperCase() && p.status === 'ACTIVE'
    );
    const commRate = validPartner ? (selectedPkg.commissionRate || 0.10) : 0;
    const commAmount = validPartner ? Math.round(selectedPkg.price * commRate) : 0;
    const newId = `ISB-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${Math.floor(100 + Math.random() * 900)}`;

    const newOrder = {
      id: newId,
      date: new Date().toISOString().slice(0, 10),
      customerName: orderForm.name,
      customerPhone: orderForm.phone,
      customerEmail: orderForm.email,
      companyName: orderForm.company || '-',
      packageId: selectedPkg.id,
      packageName: selectedPkg.name,
      tier: selectedPkg.tier || 'Basic',
      amount: selectedPkg.price,
      commissionRate: commRate,
      commissionAmount: commAmount,
      commissionStatus: validPartner ? 'PENDING' : '-',
      paymentMethod: orderForm.paymentMethod,
      paymentStatus: 'WAITING',
      orderStatus: 'Menunggu Verifikasi',
      referralCode: validPartner ? validPartner.refCode : '',
      description: orderForm.description,
      deadline: orderForm.deadline || '-',
    };

    setOrders(prev => [newOrder, ...prev]);
    setHasUploadedReceipt(false);
    setTrackedOrder(newOrder);
    setTrackQuery(newId);

    const waText =
      `Halo ISB Smart Office, saya konfirmasi pesanan baru:\n` +
      `No. Order: ${newId}\n` +
      `Nama: ${newOrder.customerName}\n` +
      `No. WA: ${newOrder.customerPhone}\n` +
      `Email: ${newOrder.customerEmail}\n` +
      `Paket: ${newOrder.packageName} (${formatIDR(newOrder.amount)})\n` +
      `Metode Bayar: ${newOrder.paymentMethod}\n` +
      `Referral: ${newOrder.referralCode || '-'}\n` +
      `Deskripsi: ${newOrder.description}\n` +
      `Bukti Bayar: ${RECEIPT_DRIVE_URL}\n` +
      `File Referensi: ${REF_DRIVE_URL}` +
      (selectedPkg.isConsultation ? `\n\nLink Group WA Konsultasi: ${WA_GROUP_KONSULTASI}` : '');

    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`, '_blank');
    if (selectedPkg.isConsultation) {
      window.open(WA_GROUP_KONSULTASI, '_blank');
    }
    notify(`Pesanan ${newId} berhasil dibuat!`);
    navigate('track');
  };

  const handleSubmitEbookOrder = (e) => {
    e.preventDefault();
    if (!hasUploadedEbookReceipt) {
      notify('Wajib klik tombol Upload Bukti Pembayaran terlebih dahulu!', 'error');
      return;
    }

    const validPartner = partners.find(
      p => p.refCode.toUpperCase() === ebookForm.referralCode.trim().toUpperCase() && p.status === 'ACTIVE'
    );
    const commRate = validPartner ? (ebookForm.packageTier === 'Premium' ? 0.15 : ebookForm.packageTier === 'Standard' ? 0.12 : 0.10) : 0;
    const commAmount = validPartner ? Math.round(totalEbookPrice * commRate) : 0;
    const newId = `ISB-EB-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${Math.floor(100 + Math.random() * 900)}`;

    const newOrder = {
      id: newId,
      date: new Date().toISOString().slice(0, 10),
      customerName: ebookForm.name,
      customerPhone: ebookForm.phone,
      customerEmail: ebookForm.email,
      companyName: `E-Book: ${ebookForm.title}`,
      packageId: 'ebook-service',
      packageName: `Jasa Pembuatan E-Book (${ebookForm.packageTier})${selectedEbookAddOn.price > 0 ? ` + ${selectedEbookAddOn.name}` : ''}`,
      tier: ebookForm.packageTier,
      amount: totalEbookPrice,
      commissionRate: commRate,
      commissionAmount: commAmount,
      commissionStatus: validPartner ? 'PENDING' : '-',
      paymentMethod: ebookForm.paymentMethod,
      paymentStatus: 'WAITING',
      orderStatus: 'Menunggu Verifikasi',
      referralCode: validPartner ? validPartner.refCode : '',
      description: `Judul: ${ebookForm.title} | Kategori: ${ebookForm.category} | Hal: ${ebookForm.pageCount} | Target: ${ebookForm.targetAudience} | Gaya: ${ebookForm.designStyle} (${ebookForm.designColor}) | Add-On: ${selectedEbookAddOn.label} | ${ebookForm.description}`,
      deadline: '-',
    };

    setOrders(prev => [newOrder, ...prev]);
    setHasUploadedEbookReceipt(false);
    setTrackedOrder(newOrder);
    setTrackQuery(newId);

    const waText =
      `Halo ISB Smart Office, saya konfirmasi pesanan KHUSUS E-BOOK:\n` +
      `No. Order: ${newId}\n` +
      `1. Nama Lengkap: ${ebookForm.name}\n` +
      `2. No. WhatsApp: ${ebookForm.phone}\n` +
      `3. Email: ${ebookForm.email}\n` +
      `4. Judul/Tema: ${ebookForm.title}\n` +
      `5. Kategori: ${ebookForm.category}\n` +
      `6. Paket: ${ebookForm.packageTier} (${formatIDR(selectedEbookPkg.price)})\n` +
      `7. Target Pembaca: ${ebookForm.targetAudience}\n` +
      `8. Jumlah Halaman: ${ebookForm.pageCount}\n` +
      `9. Deskripsi Isi: ${ebookForm.description}\n` +
      `10. Materi/Naskah: ${ebookForm.existingMaterial}\n` +
      `11. Gaya Desain: ${ebookForm.designStyle}\n` +
      `12. Warna Desain: ${ebookForm.designColor}\n` +
      `13. Add-On: ${selectedEbookAddOn.label}\n` +
      `Total Biaya: ${formatIDR(totalEbookPrice)}\n` +
      `14. Permintaan Khusus: ${ebookForm.specialRequest || '-'}\n` +
      `Metode Bayar: ${ebookForm.paymentMethod}\n` +
      `Referral: ${ebookForm.referralCode || '-'}\n` +
      `15. File Naskah/Referensi: ${REF_DRIVE_URL}\n` +
      `Bukti Bayar: ${RECEIPT_DRIVE_URL}`;

    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`, '_blank');
    notify(`Pesanan E-Book ${newId} berhasil dibuat!`);
    navigate('track');
  };

  const handleTrackSearch = (e) => {
    e.preventDefault();
    const found = orders.find(o => o.id.toLowerCase() === trackQuery.trim().toLowerCase());
    if (found) {
      setTrackedOrder(found);
    } else {
      setTrackedOrder(null);
      notify('Nomor order tidak ditemukan.', 'error');
    }
  };

  const handleRegisterPartner = (e) => {
    e.preventDefault();
    const newCode = `ISB00${partners.length + 1}`;
    const newPartner = {
      id: `MKT-00${partners.length + 1}`,
      refCode: newCode,
      name: partnerForm.name,
      phone: partnerForm.phone,
      email: partnerForm.email,
      bank: partnerForm.bank,
      status: 'PENDING',
      joinedAt: new Date().toISOString().slice(0, 10),
    };
    setPartners(prev => [newPartner, ...prev]);
    setPartnerForm({ name: '', phone: '', email: '', bank: '' });
    notify(`Pendaftaran berhasil! Kode referral Anda (${newCode}) menunggu persetujuan Admin.`);
  };

  // Admin Actions
  const handleVerifyPayment = (orderId) => {
    setOrders(prev => prev.map(o => {
      if (o.id !== orderId) return o;
      return {
        ...o,
        paymentStatus: 'VERIFIED',
        orderStatus: 'Dalam Proses',
        commissionStatus: o.referralCode ? 'APPROVED' : '-',
      };
    }));
    notify(`Pembayaran ${orderId} diverifikasi! Komisi (jika ada) menjadi APPROVED.`);
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => {
      if (o.id !== orderId) return o;
      let commStatus = o.commissionStatus;
      if (newStatus === 'Selesai' && o.referralCode && o.paymentStatus === 'VERIFIED') {
        commStatus = 'PAYABLE';
      } else if (newStatus === 'Dibatalkan') {
        commStatus = 'CANCELLED';
      }
      return { ...o, orderStatus: newStatus, commissionStatus: commStatus };
    }));
    notify(`Status order ${orderId} diubah ke "${newStatus}".`);
  };

  const handleApprovePartner = (partnerId) => {
    setPartners(prev => prev.map(p => p.id === partnerId ? { ...p, status: 'ACTIVE' } : p));
    notify('Akun mitra marketing berhasil diaktifkan!');
  };

  const handleUpdatePackagePrice = (pkgId, newPrice) => {
    const val = Math.max(0, Number(newPrice) || 0);
    setPackages(prev => prev.map(p => p.id === pkgId ? { ...p, price: val } : p));
  };

  const handleUpdateServicePrice = (srvId, field, value) => {
    const val = value === '' ? '' : Math.max(0, Number(value) || 0);
    setServices(prev => prev.map(s => s.id === srvId ? { ...s, [field]: val === '' ? undefined : val } : s));
  };

  const handleRequestWithdrawal = (e) => {
    e.preventDefault();
    const amt = Number(withdrawAmount);
    if (!amt || amt < 50000) {
      notify('Minimal pencairan komisi adalah Rp50.000.', 'error');
      return;
    }
    const partnerOrders = orders.filter(o => o.referralCode === currentUser.refCode && o.commissionStatus === 'PAYABLE');
    const available = partnerOrders.reduce((sum, o) => sum + o.commissionAmount, 0);
    if (amt > available) {
      notify(`Saldo siap cair Anda hanya ${formatIDR(available)}.`, 'error');
      return;
    }
    const newWd = {
      id: `WD-00${withdrawals.length + 1}`,
      partnerId: currentUser.partnerId,
      refCode: currentUser.refCode,
      partnerName: currentUser.name,
      amount: amt,
      bank: 'BCA - 1234567890',
      status: 'Requested',
      date: new Date().toISOString().slice(0, 10),
    };
    setWithdrawals(prev => [newWd, ...prev]);
    setWithdrawAmount('');
    notify('Pengajuan pencairan komisi berhasil dikirim ke Admin.');
  };

  const handlePayWithdrawal = (wdId) => {
    setWithdrawals(prev => prev.map(w => w.id === wdId ? { ...w, status: 'Paid' } : w));
    notify(`Pencairan ${wdId} ditandai PAID!`);
  };

  // Computed Admin Stats
  const adminStats = useMemo(() => {
    const totalOmzet = orders.filter(o => o.paymentStatus === 'VERIFIED').reduce((s, o) => s + o.amount, 0);
    const totalKomisi = orders.filter(o => o.paymentStatus === 'VERIFIED').reduce((s, o) => s + o.commissionAmount, 0);
    const activeOrders = orders.filter(o => ['Menunggu Verifikasi', 'Dalam Proses', 'Revisi'].includes(o.orderStatus)).length;
    const completedOrders = orders.filter(o => o.orderStatus === 'Selesai').length;
    return {
      totalOmzet,
      totalKomisi,
      netRevenue: totalOmzet - totalKomisi,
      activeOrders,
      completedOrders,
      totalOrders: orders.length,
    };
  }, [orders]);

  // --- UI SECTIONS ---
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'Tentang ISB' },
    { id: 'services', label: 'Layanan' },
    { id: 'pricing', label: 'Paket & Harga' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'howto', label: 'Cara Pesan' },
    { id: 'marketing', label: 'Mitra Marketing' },
    { id: 'track', label: 'Track Order' },
    { id: 'contact', label: 'Hubungi Kami' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col">
      {/* TOAST */}
      {toast && (
        <div className={`fixed top-5 right-5 z-[60] px-5 py-3 rounded-xl shadow-xl text-white text-sm font-semibold flex items-center gap-2 transition-all ${toast.type === 'error' ? 'bg-red-600' : toast.type === 'info' ? 'bg-[#101D35]' : 'bg-emerald-600'}`}>
          {toast.type === 'error' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4 text-[#D4AF62]" />}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* HEADER */}
      <header className="bg-[#101D35] text-white sticky top-0 z-50 border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-4">
          <button onClick={() => navigate('home')} className="flex items-center gap-3 text-left">
            <img
              src="/logo-isb.png"
              alt="ISB Smart Office Logo"
              className="h-11 w-auto object-contain rounded-lg"
            />
            <div>
              <div className="font-extrabold text-base sm:text-lg tracking-wide text-white leading-tight">
                ISB <span className="text-[#D4AF62]">SMART OFFICE</span>
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-300 tracking-wide">
                Work Smarter. Create Better. Grow Faster.
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-1 text-xs font-semibold">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`px-3 py-2 rounded-lg transition ${activePage === item.id ? 'text-[#D4AF62] bg-white/10' : 'text-slate-200 hover:text-white hover:bg-white/5'}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-2">
            {currentUser ? (
              <button
                onClick={() => navigate('dashboard')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold border border-[#D4AF62]/40 transition"
              >
                <LayoutDashboard className="w-4 h-4 text-[#D4AF62]" />
                Dashboard ({currentUser.role})
              </button>
            ) : (
              <button
                onClick={() => setLoginModalOpen(true)}
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold transition"
              >
                Login
              </button>
            )}
            <button
              onClick={() => navigate('order')}
              className="px-4 py-2 rounded-lg bg-[#D4AF62] hover:bg-[#c29b4d] text-[#101D35] text-xs font-extrabold shadow-md transition"
            >
              PESAN SEKARANG
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="xl:hidden p-2 rounded-lg hover:bg-white/10">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#0c1629] border-t border-white/10 px-4 py-4 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`text-left px-3 py-2.5 rounded-lg text-sm font-semibold ${activePage === item.id ? 'bg-[#D4AF62] text-[#101D35]' : 'text-slate-200 bg-white/5'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="pt-3 flex gap-2 border-t border-white/10">
              {currentUser ? (
                <button onClick={() => navigate('dashboard')} className="flex-1 py-2.5 rounded-lg bg-white/10 text-sm font-bold">
                  Dashboard ({currentUser.role})
                </button>
              ) : (
                <button onClick={() => { setLoginModalOpen(true); setMobileMenuOpen(false); }} className="flex-1 py-2.5 rounded-lg bg-white/10 text-sm font-bold">
                  Login
                </button>
              )}
              <button onClick={() => navigate('order')} className="flex-1 py-2.5 rounded-lg bg-[#D4AF62] text-[#101D35] text-sm font-extrabold">
                Pesan Sekarang
              </button>
            </div>
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1">
        {/* HOME PAGE */}
        {activePage === 'home' && (
          <div>
            {/* Hero */}
            <section className="bg-[#101D35] text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,98,0.18),transparent_55%)]" />
              <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#D4AF62]/40 text-[#D4AF62] text-xs font-bold tracking-wider uppercase">
                    <Sparkles className="w-3.5 h-3.5" /> AI Creative Studio & Smart Office
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
                    Solusi Digital Cerdas untuk Mengembangkan <span className="text-[#D4AF62]">Bisnis Anda.</span>
                  </h1>
                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                    ISB Smart Office membantu bisnis Anda melalui layanan AI Creative, Digital Marketing, Business Administration, Branding, Document Creation, dan Smart Office Solutions.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button onClick={() => navigate('order')} className="px-6 py-3.5 rounded-xl bg-[#D4AF62] hover:bg-[#c29b4d] text-[#101D35] font-extrabold text-sm shadow-lg flex items-center gap-2 transition">
                      PESAN SEKARANG <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo ISB Smart Office, saya ingin konsultasi gratis.')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center gap-2 transition"
                    >
                      <MessageCircle className="w-4 h-4" /> KONSULTASI GRATIS
                    </a>
                    <button onClick={() => navigate('marketing')} className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition">
                      GABUNG MITRA MARKETING
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="bg-white/5 border border-white/10 backdrop-blur rounded-3xl p-6 space-y-5 shadow-2xl">
                    <div className="flex justify-center">
                      <img
                        src="/profil-isb.jpeg"
                        alt="Profil ISB Smart Office"
                        className="w-40 h-40 sm:w-48 sm:h-48 rounded-full object-cover border-4 border-[#D4AF62] shadow-xl"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-[#0c1629] p-4 rounded-2xl border border-white/5">
                        <div className="text-2xl sm:text-3xl font-black text-[#D4AF62]">500+</div>
                        <div className="text-xs text-slate-300 mt-1">Proyek Digital Selesai</div>
                      </div>
                      <div className="bg-[#0c1629] p-4 rounded-2xl border border-white/5">
                        <div className="text-2xl sm:text-3xl font-black text-[#D4AF62]">120+</div>
                        <div className="text-xs text-slate-300 mt-1">UMKM & Perusahaan</div>
                      </div>
                      <div className="bg-[#0c1629] p-4 rounded-2xl border border-white/5">
                        <div className="text-2xl sm:text-3xl font-black text-[#D4AF62]">15%</div>
                        <div className="text-xs text-slate-300 mt-1">Komisi Mitra Hingga</div>
                      </div>
                      <div className="bg-[#0c1629] p-4 rounded-2xl border border-white/5">
                        <div className="text-2xl sm:text-3xl font-black text-[#D4AF62]">4.9/5</div>
                        <div className="text-xs text-slate-300 mt-1">Kepuasan Pelanggan</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-[#0c1629] p-3.5 rounded-2xl border border-white/5">
                        <div className="text-xl sm:text-2xl font-black text-[#D4AF62]">500+</div>
                        <div className="text-[11px] text-slate-300 mt-0.5">Proyek Digital Selesai</div>
                      </div>
                      <div className="bg-[#0c1629] p-3.5 rounded-2xl border border-white/5">
                        <div className="text-xl sm:text-2xl font-black text-[#D4AF62]">120+</div>
                        <div className="text-[11px] text-slate-300 mt-0.5">UMKM & Perusahaan</div>
                      </div>
                      <div className="bg-[#0c1629] p-3.5 rounded-2xl border border-white/5">
                        <div className="text-xl sm:text-2xl font-black text-[#D4AF62]">15%</div>
                        <div className="text-[11px] text-slate-300 mt-0.5">Komisi Mitra Hingga</div>
                      </div>
                      <div className="bg-[#0c1629] p-3.5 rounded-2xl border border-white/5">
                        <div className="text-xl sm:text-2xl font-black text-[#D4AF62]">4.9/5</div>
                        <div className="text-[11px] text-slate-300 mt-0.5">Kepuasan Pelanggan</div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-[#D4AF62]/20 to-transparent p-4 rounded-2xl border border-[#D4AF62]/30 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-[#D4AF62]">Punya Nomor Order?</div>
                        <div className="text-sm font-semibold">Pantau progres pekerjaan Anda real-time</div>
                      </div>
                      <button onClick={() => navigate('track')} className="px-4 py-2 rounded-lg bg-[#D4AF62] text-[#101D35] text-xs font-extrabold">
                        Track
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Keunggulan */}
            <section className="max-w-7xl mx-auto px-4 py-16">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101D35]">Mengapa Memilih ISB Smart Office?</h2>
                <p className="text-slate-600 mt-2 text-sm sm:text-base">Standar kerja korporat modern didukung teknologi AI terkini.</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { icon: Zap, title: 'Cepat & Efisien', desc: 'Proses pengerjaan terukur dengan bantuan workflow AI profesional.' },
                  { icon: Palette, title: 'Kreatif & Modern', desc: 'Desain elegan berstandar korporat yang meningkatkan citra brand Anda.' },
                  { icon: ShieldCheck, title: 'Terpercaya & Aman', desc: 'Sistem pemesanan transparan dengan pelacakan status order real-time.' },
                  { icon: TrendingUp, title: 'Program Kemitraan', desc: 'Peluang penghasilan pasif dengan komisi otomatis 10% – 15%.' },
                ].map((f, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
                    <div className="w-12 h-12 rounded-xl bg-[#101D35] text-[#D4AF62] flex items-center justify-center mb-4">
                      <f.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-[#101D35] text-lg">{f.title}</h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Kategori Layanan Preview */}
            <section className="bg-slate-100 py-16">
              <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101D35]">Kategori Layanan Utama</h2>
                    <p className="text-slate-600 text-sm mt-1">Solusi menyeluruh untuk kebutuhan kreatif & operasional bisnis.</p>
                  </div>
                  <button onClick={() => navigate('services')} className="text-sm font-bold text-[#101D35] flex items-center gap-1 hover:text-[#b0893e]">
                    Lihat Semua Katalog <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { icon: Palette, title: 'AI Creative Studio', items: ['Desain Logo & Branding', 'Company Profile & Katalog', 'Konten Medsos & Video AI', 'Desain Presentasi'] },
                    { icon: FileText, title: 'AI Smart Office', items: ['Proposal & Surat Bisnis', 'SOP & Dokumen Administrasi', 'Pengolahan Data & Excel', 'Konsultasi Produktivitas AI'] },
                    { icon: Megaphone, title: 'Digital Business Support', items: ['Strategi Pemasaran', 'Copywriting Promosi', 'Manajemen Konten', 'Digital Campaign'] },
                  ].map((cat, idx) => (
                    <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col">
                      <div className="w-12 h-12 rounded-xl bg-[#D4AF62]/20 text-[#101D35] flex items-center justify-center mb-4">
                        <cat.icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-extrabold text-[#101D35] mb-3">{cat.title}</h3>
                      <ul className="space-y-2 text-sm text-slate-600 flex-1 mb-6">
                        {cat.items.map((it, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-[#D4AF62] shrink-0" /> {it}
                          </li>
                        ))}
                      </ul>
                      <button onClick={() => navigate('services')} className="w-full py-2.5 rounded-xl bg-[#101D35] text-white text-sm font-bold hover:bg-[#1a2e52] transition">
                        Jelajahi Layanan
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Testimoni */}
            <section className="max-w-7xl mx-auto px-4 py-16">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101D35] text-center mb-10">Kata Pelanggan & Mitra Kami</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {TESTIMONIALS.map((t, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                    <div className="flex text-[#D4AF62] gap-0.5">
                      {[...Array(5)].map((_, s) => <Star key={s} className="w-4 h-4 fill-current" />)}
                    </div>
                    <p className="text-sm text-slate-600 italic leading-relaxed">"{t.text}"</p>
                    <div>
                      <div className="font-bold text-[#101D35] text-sm">{t.name}</div>
                      <div className="text-xs text-slate-500">{t.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ABOUT PAGE */}
        {activePage === 'about' && (
          <section className="max-w-5xl mx-auto px-4 py-14 space-y-8">
            <div className="bg-[#101D35] text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center gap-8">
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1 bg-gradient-to-tr from-[#9a7128] via-[#fff2b2] to-[#D4AF62] shadow-xl shrink-0">
                <img
                  src="/profil-isb.jpg"
                  alt="Profil ISB Smart Office"
                  className="w-full h-full rounded-full object-cover bg-[#0c1629]"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <div>
                <div className="text-[#D4AF62] font-bold text-xs uppercase tracking-widest mb-2">Tentang Kami</div>
                <h2 className="text-3xl font-extrabold mb-4">ISB SMART OFFICE</h2>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  ISB Smart Office adalah platform jasa digital terintegrasi yang menggabungkan keahlian kreatif, administrasi bisnis modern, serta kecerdasan buatan (AI) untuk membantu UMKM, perusahaan, dan organisasi bekerja lebih cerdas, menghasilkan karya lebih baik, dan bertumbuh lebih cepat. Contoh portofolio karya kami juga dapat dilihat langsung pada media sosial resmi **ISB SMART OFFICE**.
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200">
                <h3 className="font-extrabold text-[#101D35] text-lg mb-2">Visi</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Menjadi mitra transformasi digital dan Smart Office terdepan yang memberdayakan bisnis lokal hingga skala nasional.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200">
                <h3 className="font-extrabold text-[#101D35] text-lg mb-2">Misi</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Menyediakan layanan kreatif & administrasi berkualitas dengan harga terjangkau serta membuka ekosistem kemitraan marketing yang transparan.</p>
              </div>
            </div>
          </section>
        )}

        {/* SERVICES PAGE */}
        {activePage === 'services' && (
          <section className="max-w-7xl mx-auto px-4 py-14">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl font-extrabold text-[#101D35]">Katalog Layanan ISB</h2>
              <p className="text-slate-600 text-sm mt-2">Pilih layanan sesuai kebutuhan bisnis Anda dan pesan langsung secara online.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map(srv => (
                <div key={srv.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition p-6 flex flex-col">
                  <span className="inline-block w-fit text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#101D35]/10 text-[#101D35] mb-3">
                    {srv.category}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#101D35]">{srv.name}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 mb-4">{srv.desc}</p>
                  <div className="mb-3">
                    {srv.originalPrice && (
                      <div className="text-xs line-through text-slate-400">{formatIDR(srv.originalPrice)}</div>
                    )}
                    <div className="text-2xl font-black text-[#101D35]">
                      {srv.isCustom ? 'Hubungi Admin' : formatIDR(srv.price)}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-4 pb-4 border-b">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {srv.duration}</span>
                    <span className="flex items-center gap-1"><RefreshCw className="w-3.5 h-3.5" /> {srv.revisions}x Revisi</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700 mb-6 flex-1">
                    {srv.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#D4AF62]" /> {f}</li>
                    ))}
                  </ul>
                  <button
                    onClick={() => openOrderWithPackage(srv.id)}
                    className="w-full py-2.5 rounded-xl bg-[#101D35] hover:bg-[#1a2e52] text-[#D4AF62] text-sm font-extrabold transition"
                  >
                    PESAN PAKET
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PRICING PAGE */}
        {activePage === 'pricing' && (
          <section className="max-w-7xl mx-auto px-4 py-14">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl font-extrabold text-[#101D35]">Paket & Harga Unggulan</h2>
              <p className="text-slate-600 text-sm mt-2">Harga transparan dan dapat dikelola langsung melalui Dashboard Admin.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {packages.map(pkg => (
                <div key={pkg.id} className={`rounded-2xl p-6 flex flex-col border relative ${pkg.popular ? 'bg-[#101D35] text-white border-[#D4AF62] shadow-xl scale-[1.02]' : 'bg-white text-slate-800 border-slate-200 shadow-sm'}`}>
                  {pkg.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#D4AF62] text-[#101D35] text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                      Paling Diminati
                    </span>
                  )}
                  <div className={`text-xs font-bold uppercase tracking-wider mb-1 ${pkg.popular ? 'text-[#D4AF62]' : 'text-slate-500'}`}>
                    {pkg.tier} • Komisi {(pkg.commissionRate * 100).toFixed(0)}%
                  </div>
                  <h3 className="text-lg font-extrabold">{pkg.name}</h3>
                  <p className={`text-xs mt-1.5 mb-4 ${pkg.popular ? 'text-slate-300' : 'text-slate-600'}`}>{pkg.desc}</p>
                  <div className="mb-5">
                    {pkg.originalPrice && (
                      <div className="text-xs line-through text-slate-400">{formatIDR(pkg.originalPrice)}</div>
                    )}
                    <div className={`text-2xl font-black ${pkg.popular ? 'text-[#D4AF62]' : 'text-[#101D35]'}`}>
                      {formatIDR(pkg.price)}
                    </div>
                  </div>
                  <ul className="space-y-2 text-xs mb-6 flex-1">
                    {pkg.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#D4AF62] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => openOrderWithPackage(pkg.id)}
                    className={`w-full py-3 rounded-xl font-extrabold text-sm transition ${pkg.popular ? 'bg-[#D4AF62] text-[#101D35] hover:bg-[#c29b4d]' : 'bg-[#101D35] text-white hover:bg-[#1a2e52]'}`}
                  >
                    PESAN SEKARANG
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PORTFOLIO PAGE */}
        {activePage === 'portfolio' && (
          <section className="max-w-7xl mx-auto px-4 py-14">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <h2 className="text-3xl font-extrabold text-[#101D35]">Portfolio Unggulan ISB</h2>
              <p className="text-slate-600 text-sm">Contoh karya desain, branding, company profile, dan dokumen bisnis kami.</p>
              <div className="inline-block mt-2 px-4 py-2 rounded-xl bg-[#101D35]/5 border border-[#D4AF62]/40 text-xs text-[#101D35]">
                Contoh portofolio lengkap lainnya dapat dilihat pada media sosial resmi <strong>ISB SMART OFFICE</strong> (IG &amp; @thread: <strong>isbsm4rtoffice</strong> • FB &amp; YouTube: <strong>Iweddudul Serba Bisa</strong> • TikTok: <strong>smart saham syariah</strong>).
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PORTFOLIO_ITEMS.map(item => (
                <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm group">
                  <div className={`h-44 bg-gradient-to-br ${item.color} p-6 flex flex-col justify-between text-white`}>
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-white/15 w-fit px-2.5 py-1 rounded-full">
                      {item.category}
                    </span>
                    <div className="text-2xl font-black tracking-tight">{item.title}</div>
                  </div>
                  <div className="p-5 flex items-center justify-between gap-4">
                    <p className="text-xs text-slate-600">{item.desc}</p>
                    <a
                      href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Halo ISB, saya tertarik dengan portfolio: ${item.title}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 px-3 py-1.5 rounded-lg bg-[#101D35] text-[#D4AF62] text-xs font-bold"
                    >
                      Konsultasi
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* HOW TO ORDER */}
        {activePage === 'howto' && (
          <section className="max-w-5xl mx-auto px-4 py-14">
            <h2 className="text-3xl font-extrabold text-[#101D35] text-center mb-10">Alur Pemesanan Mudah</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { step: '01', title: 'Pilih Paket', desc: 'Tentukan layanan atau paket sesuai kebutuhan bisnis Anda.' },
                { step: '02', title: 'Isi Formulir', desc: 'Lengkapi data diri, deskripsi kebutuhan, dan kode referral jika ada.' },
                { step: '03', title: 'Pembayaran', desc: 'Transfer via Bank resmi atau QRIS lalu unggah bukti pembayaran.' },
                { step: '04', title: 'Pantau Order', desc: 'Admin memverifikasi & Anda dapat melacak progres di Track Order.' },
              ].map((s, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative">
                  <div className="text-3xl font-black text-[#D4AF62]/40 mb-2">{s.step}</div>
                  <h3 className="font-extrabold text-[#101D35] mb-1">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <button onClick={() => navigate('order')} className="px-8 py-3.5 rounded-xl bg-[#101D35] text-[#D4AF62] font-extrabold text-sm shadow-lg">
                MULAI PEMESANAN SEKARANG
              </button>
            </div>
          </section>
        )}

        {/* MARKETING PARTNER PROGRAM */}
        {activePage === 'marketing' && (
          <section className="max-w-6xl mx-auto px-4 py-14 space-y-10">
            <div className="bg-[#101D35] text-white rounded-3xl p-8 sm:p-12 grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <div className="text-[#D4AF62] text-xs font-bold uppercase tracking-widest">ISB Marketing Partner Program</div>
                <h2 className="text-3xl font-extrabold leading-tight">Dapatkan Komisi Otomatis Hingga 15% dari Setiap Transaksi</h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Daftar sebagai mitra marketing resmi, bagikan link referral pribadi Anda, dan pantau setiap order serta pencairan komisi langsung dari dashboard.
                </p>
                <div className="grid grid-cols-3 gap-3 pt-2 text-center">
                  <div className="bg-white/10 p-3 rounded-xl">
                    <div className="text-xl font-black text-[#D4AF62]">10%</div>
                    <div className="text-[11px] text-slate-300">Paket Basic</div>
                  </div>
                  <div className="bg-white/10 p-3 rounded-xl">
                    <div className="text-xl font-black text-[#D4AF62]">12%</div>
                    <div className="text-[11px] text-slate-300">Professional</div>
                  </div>
                  <div className="bg-white/10 p-3 rounded-xl">
                    <div className="text-xl font-black text-[#D4AF62]">15%</div>
                    <div className="text-[11px] text-slate-300">Premium</div>
                  </div>
                </div>
              </div>
              <form onSubmit={handleRegisterPartner} className="bg-white text-slate-800 p-6 rounded-2xl space-y-4 shadow-xl">
                <h3 className="font-extrabold text-lg text-[#101D35]">Form Registrasi Mitra Marketing</h3>
                <input required placeholder="Nama Lengkap" value={partnerForm.name} onChange={e => setPartnerForm({ ...partnerForm, name: e.target.value })}
                  className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                <input required placeholder="Nomor WhatsApp" value={partnerForm.phone} onChange={e => setPartnerForm({ ...partnerForm, phone: e.target.value })}
                  className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                <input required type="email" placeholder="Email Aktif" value={partnerForm.email} onChange={e => setPartnerForm({ ...partnerForm, email: e.target.value })}
                  className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                <input required placeholder="Bank & No. Rekening Pencairan" value={partnerForm.bank} onChange={e => setPartnerForm({ ...partnerForm, bank: e.target.value })}
                  className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                <button type="submit" className="w-full py-3 rounded-xl bg-[#101D35] hover:bg-[#1a2e52] text-[#D4AF62] font-extrabold text-sm">
                  DAFTAR SEKARANG
                </button>
              </form>
            </div>
          </section>
        )}

        {/* ORDER PAGE */}
        {activePage === 'order' && (
          <section className="max-w-4xl mx-auto px-4 py-12">
            <form onSubmit={handleSubmitOrder} className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#101D35]">Formulir Pemesanan Online</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Nomor order otomatis dibuat & terkirim ke WhatsApp Admin.</p>
                </div>
                <div className="bg-[#101D35] text-[#D4AF62] px-4 py-2 rounded-xl text-right">
                  <div className="text-[10px] uppercase tracking-wider text-slate-300">
                    Paket {selectedEbookPkg.name}{selectedEbookAddOn.price > 0 ? ' + Add-On' : ''}
                  </div>
                  <div className="font-black text-lg">{formatIDR(totalEbookPrice)}</div>
                </div>
              </div>

              {/* Katalog Pilihan Paket E-Book */}
              <div className="grid md:grid-cols-3 gap-4">
                {EBOOK_PACKAGES.map(p => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setEbookForm({ ...ebookForm, packageTier: p.id })}
                    className={`text-left p-4 rounded-2xl border-2 relative transition flex flex-col ${ebookForm.packageTier === p.id ? 'border-[#D4AF62] bg-[#101D35] text-white shadow-lg' : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#D4AF62]/60'}`}
                  >
                    {p.popular && (
                      <span className="absolute -top-3 left-4 bg-[#D4AF62] text-[#101D35] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        PALING DIMINATI
                      </span>
                    )}
                    <div className="font-extrabold text-sm">{p.name}</div>
                    <div className={`text-xl font-black mt-0.5 mb-2 ${ebookForm.packageTier === p.id ? 'text-[#D4AF62]' : 'text-[#101D35]'}`}>
                      {formatIDR(p.price)}
                    </div>
                    <ul className="space-y-1 text-[11px] flex-1">
                      {p.features.slice(0, 5).map((f, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#D4AF62] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    {p.note && (
                      <div className={`text-[10px] italic mt-2 pt-2 border-t ${ebookForm.packageTier === p.id ? 'border-white/20 text-slate-300' : 'border-slate-200 text-slate-500'}`}>
                        * {p.note}
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Nama Lengkap *</label>
                  <input required value={orderForm.name} onChange={e => setOrderForm({ ...orderForm, name: e.target.value })}
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Nomor WhatsApp *</label>
                  <input required value={orderForm.phone} onChange={e => setOrderForm({ ...orderForm, phone: e.target.value })}
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Email *</label>
                  <input required type="email" value={orderForm.email} onChange={e => setOrderForm({ ...orderForm, email: e.target.value })}
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
                <div>
                  <select value={orderForm.packageId} onChange={e => {
                    if (e.target.value === 'ebook-service') {
                      navigate('ebook-order');
                      return;
                    }
                    setOrderForm({ ...orderForm, packageId: e.target.value });
                  }}
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#D4AF62]">
                    <optgroup label="Paket Unggulan ISB">
                      {packages.map(p => (
                        <option key={p.id} value={p.id}>{p.name} — {formatIDR(p.price)}</option>
                      ))}
                    </optgroup>
                    <optgroup label="AI Creative Studio">
                      {services.filter(s => s.category === 'AI Creative Studio').map(s => (
                        <option key={s.id} value={s.id}>
                          {s.name} — {s.isCustom ? 'Hubungi Admin' : formatIDR(s.price)}{s.originalPrice ? ` (Harga normal ${formatIDR(s.originalPrice)})` : ''}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="AI Smart Office">
                      {services.filter(s => s.category === 'AI Smart Office').map(s => (
                        <option key={s.id} value={s.id}>
                          {s.name} — {s.isCustom ? 'Hubungi Admin' : formatIDR(s.price)}{s.originalPrice ? ` (Harga normal ${formatIDR(s.originalPrice)})` : ''}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Digital Business Support">
                      {services.filter(s => s.category === 'Digital Business Support').map(s => (
                        <option key={s.id} value={s.id}>
                          {s.name} — {s.isCustom ? 'Hubungi Admin' : formatIDR(s.price)}{s.originalPrice ? ` (Harga normal ${formatIDR(s.originalPrice)})` : ''}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Deadline Pengerjaan</label>
                  <input type="date" value={orderForm.deadline} onChange={e => setOrderForm({ ...orderForm, deadline: e.target.value })}
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Kode Referral Marketing (Opsional)</label>
                  <input value={orderForm.referralCode} onChange={e => setOrderForm({ ...orderForm, referralCode: e.target.value })}
                    placeholder="Contoh: ISB001"
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">Deskripsi Kebutuhan *</label>
                  <textarea required rows="3" value={orderForm.description} onChange={e => setOrderForm({ ...orderForm, description: e.target.value })}
                    placeholder="Jelaskan detail desain, dokumen, atau tujuan bisnis Anda..."
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
              </div>

              {/* Pembayaran */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-extrabold text-sm text-[#101D35] flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#D4AF62]" /> Informasi Rekening Transfer Resmi
                  </div>
                  <select value={orderForm.paymentMethod} onChange={e => setOrderForm({ ...orderForm, paymentMethod: e.target.value })}
                    className="text-xs border rounded-lg px-3 py-1.5 font-semibold bg-white">
                    {BANKS.map(b => <option key={b.bank} value={`Transfer Bank (${b.bank})`}>Transfer Bank ({b.bank})</option>)}
                    {selectedPkg.price < 500000 && <option value="QRIS">QRIS (Di bawah Rp500.000)</option>}
                  </select>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                  {BANKS.map(b => (
                    <div key={b.bank} className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between">
                      <div>
                        <div className="font-black text-[#101D35]">{b.bank}</div>
                        <div className="font-mono text-slate-700">{b.rek}</div>
                        <div className="text-[10px] text-slate-500">a.n. {b.an}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => { navigator.clipboard?.writeText(b.rek); notify(`Rekening ${b.bank} disalin!`); }}
                        className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                        title="Salin Nomor Rekening"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upload Buttons */}
              <div className="grid sm:grid-cols-2 gap-3">
                <a
                  href={REF_DRIVE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm text-center flex items-center justify-center gap-2 transition"
                >
                  <Upload className="w-4 h-4" /> Upload File / Gambar / Foto / Video Referensi
                </a>
                <a
                  href={RECEIPT_DRIVE_URL}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => { setHasUploadedReceipt(true); notify('Silakan unggah bukti pembayaran di Google Drive.', 'info'); }}
                  className="py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm text-center flex items-center justify-center gap-2 transition"
                >
                  <Upload className="w-4 h-4" /> Upload Bukti Pembayaran {hasUploadedReceipt ? '✓' : '(Wajib)'}
                </a>
              </div>

              <button
                type="submit"
                disabled={!hasUploadedReceipt}
                className={`w-full py-4 rounded-xl font-extrabold text-sm tracking-wide transition ${hasUploadedReceipt ? 'bg-[#101D35] hover:bg-[#1a2e52] text-[#D4AF62] shadow-lg' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
              >
                KONFIRMASI & BUAT PESANAN
              </button>
            </form>
          </section>
        )}

        {/* E-BOOK SPECIAL ORDER PAGE */}
        {activePage === 'ebook-order' && (
          <section className="max-w-4xl mx-auto px-4 py-12">
            <form onSubmit={handleSubmitEbookOrder} className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4">
                <div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#D4AF62]/20 text-[#101D35] mb-1">
                    Formulir Pemesanan Khusus
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#101D35]">Jasa Pembuatan E-Book</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Lengkapi 15 detail kebutuhan e-book Anda di bawah ini.</p>
                </div>
                <div className="bg-[#101D35] text-[#D4AF62] px-4 py-2 rounded-xl text-right">
                  <div className="text-[10px] uppercase tracking-wider text-slate-300">Paket {selectedEbookPkg.name}</div>
                  <div className="font-black text-lg">{formatIDR(selectedEbookPkg.price)}</div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">1. Nama Lengkap Pelanggan *</label>
                  <input required value={ebookForm.name} onChange={e => setEbookForm({ ...ebookForm, name: e.target.value })}
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">2. Nomor WhatsApp *</label>
                  <input required value={ebookForm.phone} onChange={e => setEbookForm({ ...ebookForm, phone: e.target.value })}
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">3. Alamat Email *</label>
                  <input required type="email" value={ebookForm.email} onChange={e => setEbookForm({ ...ebookForm, email: e.target.value })}
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">4. Judul atau Tema E-Book *</label>
                  <input required value={ebookForm.title} onChange={e => setEbookForm({ ...ebookForm, title: e.target.value })}
                    placeholder="Contoh: Panduan Digital Marketing untuk UMKM"
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">5. Kategori E-Book *</label>
                  <select value={ebookForm.category} onChange={e => setEbookForm({ ...ebookForm, category: e.target.value })}
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]">
                    {['Bisnis & UMKM', 'Edukasi & Tutorial', 'Pengembangan Diri', 'Kesehatan & Gaya Hidup', 'Teknologi & AI', 'Fiksi / Novel / Cerita', 'Agama & Inspirasi', 'Lainnya'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">6. Pilihan Paket *</label>
                  <select value={ebookForm.packageTier} onChange={e => setEbookForm({ ...ebookForm, packageTier: e.target.value })}
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#D4AF62]">
                    {EBOOK_PACKAGES.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name}{p.popular ? ' (PALING DIMINATI)' : ''} — {formatIDR(p.price)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">7. Target Pembaca *</label>
                  <input required value={ebookForm.targetAudience} onChange={e => setEbookForm({ ...ebookForm, targetAudience: e.target.value })}
                    placeholder="Contoh: Pemilik UMKM, Mahasiswa, Ibu Rumah Tangga"
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">8. Jumlah Halaman yang Diinginkan *</label>
                  <input required value={ebookForm.pageCount} onChange={e => setEbookForm({ ...ebookForm, pageCount: e.target.value })}
                    placeholder="Contoh: 25 halaman"
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">9. Deskripsi atau Gambaran Isi E-Book *</label>
                  <textarea required rows="3" value={ebookForm.description} onChange={e => setEbookForm({ ...ebookForm, description: e.target.value })}
                    placeholder="Jelaskan garis besar bab, pesan utama, atau poin penting yang ingin dibahas..."
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">10. Materi atau Naskah yang Sudah Tersedia</label>
                  <select value={ebookForm.existingMaterial} onChange={e => setEbookForm({ ...ebookForm, existingMaterial: e.target.value })}
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]">
                    <option value="Belum ada (disusun oleh tim ISB)">Belum ada (disusun oleh tim ISB)</option>
                    <option value="Sudah ada sebagian (draft/poin)">Sudah ada sebagian (draft/poin)</option>
                    <option value="Sudah lengkap (tinggal desain & layout)">Sudah lengkap (tinggal desain & layout)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">11. Pilihan Gaya Desain E-Book</label>
                  <select value={ebookForm.designStyle} onChange={e => setEbookForm({ ...ebookForm, designStyle: e.target.value })}
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]">
                    {['Modern & Minimalis', 'Corporate & Elegan', 'Kreatif & Colorful', 'Islami / Klasik', 'Futuristik / Teknologi'].map(st => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">12. Pilihan Warna Desain</label>
                  <input value={ebookForm.designColor} onChange={e => setEbookForm({ ...ebookForm, designColor: e.target.value })}
                    placeholder="Contoh: Navy Blue & Gold"
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">13. Layanan Tambahan (Add-On)</label>
                  <select value={ebookForm.addOn} onChange={e => setEbookForm({ ...ebookForm, addOn: e.target.value })}
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]">
                    {EBOOK_ADDONS.map(a => (
                      <option key={a.id} value={a.id}>{a.label}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">14. Permintaan Khusus</label>
                  <textarea rows="2" value={ebookForm.specialRequest} onChange={e => setEbookForm({ ...ebookForm, specialRequest: e.target.value })}
                    placeholder="Tambahkan catatan khusus jika ada (contoh: wajib menyertakan logo perusahaan, dll.)"
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">Kode Referral Marketing (Opsional)</label>
                  <input value={ebookForm.referralCode} onChange={e => setEbookForm({ ...ebookForm, referralCode: e.target.value })}
                    placeholder="Contoh: ISB001"
                    className="w-full border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]" />
                </div>
              </div>

              {/* Info Pembayaran */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-extrabold text-sm text-[#101D35] flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#D4AF62]" /> Informasi Rekening Transfer Resmi
                  </div>
                  <select value={ebookForm.paymentMethod} onChange={e => setEbookForm({ ...ebookForm, paymentMethod: e.target.value })}
                    className="text-xs border rounded-lg px-3 py-1.5 font-semibold bg-white">
                    {BANKS.map(b => <option key={b.bank} value={`Transfer Bank (${b.bank})`}>Transfer Bank ({b.bank})</option>)}
                    {totalEbookPrice < 500000 && <option value="QRIS">QRIS (Di bawah Rp500.000)</option>}
                  </select>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                  {BANKS.map(b => (
                    <div key={b.bank} className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between">
                      <div>
                        <div className="font-black text-[#101D35]">{b.bank}</div>
                        <div className="font-mono text-slate-700">{b.rek}</div>
                        <div className="text-[10px] text-slate-500">a.n. {b.an}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => { navigator.clipboard?.writeText(b.rek); notify(`Rekening ${b.bank} disalin!`); }}
                        className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* 15. Upload Naskah & Bukti Bayar */}
              <div className="grid sm:grid-cols-2 gap-3">
                <a
                  href={REF_DRIVE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-2 transition"
                >
                  <Upload className="w-4 h-4 shrink-0" /> 15. Upload Naskah / Dokumen / Gambar / Referensi (Opsional)
                </a>
                <a
                  href={RECEIPT_DRIVE_URL}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => { setHasUploadedEbookReceipt(true); notify('Silakan unggah bukti pembayaran di Google Drive.', 'info'); }}
                  className="py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-2 transition"
                >
                  <Upload className="w-4 h-4 shrink-0" /> Upload Bukti Pembayaran {hasUploadedEbookReceipt ? '✓' : '(Wajib)'}
                </a>
              </div>

              <button
                type="submit"
                disabled={!hasUploadedEbookReceipt}
                className={`w-full py-4 rounded-xl font-extrabold text-sm tracking-wide transition ${hasUploadedEbookReceipt ? 'bg-[#101D35] hover:bg-[#1a2e52] text-[#D4AF62] shadow-lg' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
              >
                KONFIRMASI & BUAT PESANAN E-BOOK
              </button>
            </form>
          </section>
        )}

        {/* TRACK ORDER PAGE */}
        {activePage === 'track' && (
          <section className="max-w-3xl mx-auto px-4 py-14 space-y-6">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-5">
              <div className="text-center">
                <h2 className="text-2xl font-extrabold text-[#101D35]">Track Order</h2>
                <p className="text-xs text-slate-500 mt-1">Masukkan nomor order Anda (contoh demo: <span className="font-mono font-bold">ISB-202612-101</span>)</p>
              </div>
              <form onSubmit={handleTrackSearch} className="flex gap-2">
                <input
                  value={trackQuery}
                  onChange={e => setTrackQuery(e.target.value)}
                  placeholder="Contoh: ISB-202612-101"
                  className="flex-1 border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#D4AF62]"
                />
                <button type="submit" className="px-6 py-3 rounded-xl bg-[#101D35] text-[#D4AF62] font-bold text-sm flex items-center gap-2">
                  <Search className="w-4 h-4" /> Cari
                </button>
              </form>

              {trackedOrder && (
                <div className="border-t pt-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 p-4 rounded-2xl border">
                    <div>
                      <div className="text-xs text-slate-500">Nomor Order</div>
                      <div className="font-black text-[#101D35] text-lg">{trackedOrder.id}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-500">Status Pengerjaan</div>
                      <span className="inline-block mt-0.5 px-3 py-1 rounded-full bg-[#101D35] text-[#D4AF62] text-xs font-bold">
                        {trackedOrder.orderStatus}
                      </span>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 text-sm">
                    <div className="bg-slate-50 p-4 rounded-xl">
                      <div className="text-xs text-slate-500">Pelanggan</div>
                      <div className="font-bold text-[#101D35]">{trackedOrder.customerName}</div>
                      <div className="text-xs text-slate-500">{trackedOrder.companyName}</div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl">
                      <div className="text-xs text-slate-500">Paket & Biaya</div>
                      <div className="font-bold text-[#101D35]">{trackedOrder.packageName}</div>
                      <div className="text-xs text-slate-500">{formatIDR(trackedOrder.amount)} • {trackedOrder.paymentStatus}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* CONTACT PAGE */}
        {activePage === 'contact' && (
          <section className="max-w-4xl mx-auto px-4 py-14">
            <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm text-center space-y-6">
              <h2 className="text-3xl font-extrabold text-[#101D35]">Hubungi ISB Smart Office</h2>
              <p className="text-sm text-slate-600 max-w-xl mx-auto">
                Tim kami siap membantu konsultasi kebutuhan desain, dokumen bisnis, maupun kemitraan marketing Anda.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo ISB Smart Office, saya ingin bertanya tentang layanan Anda.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp: 081330527967
                </a>
                <button onClick={() => navigate('order')} className="px-6 py-3.5 rounded-xl bg-[#101D35] text-[#D4AF62] font-bold text-sm">
                  Pesan Online Sekarang
                </button>
              </div>
              <div className="text-xs text-slate-500 pt-4 border-t">
                Email: isbsmartoffice@gmail.com • Surabaya, Jawa Timur •{' '}
                <a href="https://isb-smart-office-blond.vercel.app/" target="_blank" rel="noreferrer" className="text-[#101D35] font-bold hover:underline">
                  isb-smart-office-blond.vercel.app
                </a>
              </div>
            </div>
          </section>
        )}

        {/* DASHBOARD (ROLE BASED) */}
        {activePage === 'dashboard' && currentUser && (
          <section className="max-w-7xl mx-auto px-4 py-10 space-y-6">
            {/* Top Bar */}
            <div className="bg-[#101D35] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
              <div>
                <div className="text-[#D4AF62] text-xs font-bold uppercase tracking-widest">
                  Dashboard {currentUser.role}
                </div>
                <h2 className="text-2xl font-extrabold mt-0.5">{currentUser.name}</h2>
                <div className="text-xs text-slate-300">{currentUser.email}</div>
              </div>
              <button onClick={handleLogout} className="w-fit flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-red-600 text-xs font-bold transition">
                <LogOut className="w-4 h-4" /> Keluar
              </button>
            </div>

            {/* ADMIN DASHBOARD */}
            {currentUser.role === 'ADMIN' && (
              <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'overview', label: 'Ringkasan & Grafik' },
                    { id: 'orders', label: 'Kelola Order' },
                    { id: 'partners', label: 'Mitra Marketing' },
                    { id: 'withdrawals', label: 'Pencairan Komisi' },
                    { id: 'packages', label: 'Edit Harga Paket & Layanan' },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setAdminTab(tab.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition ${adminTab === tab.id ? 'bg-[#101D35] text-[#D4AF62]' : 'bg-white border text-slate-600 hover:bg-slate-100'}`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {adminTab === 'overview' && (
                  <div className="space-y-6">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="bg-white p-5 rounded-2xl border shadow-sm">
                        <div className="text-xs text-slate-500">Total Omzet Terverifikasi</div>
                        <div className="text-2xl font-black text-[#101D35] mt-1">{formatIDR(adminStats.totalOmzet)}</div>
                      </div>
                      <div className="bg-white p-5 rounded-2xl border shadow-sm">
                        <div className="text-xs text-slate-500">Total Komisi Marketing</div>
                        <div className="text-2xl font-black text-amber-600 mt-1">{formatIDR(adminStats.totalKomisi)}</div>
                      </div>
                      <div className="bg-white p-5 rounded-2xl border shadow-sm">
                        <div className="text-xs text-slate-500">Pendapatan Bersih ISB</div>
                        <div className="text-2xl font-black text-emerald-600 mt-1">{formatIDR(adminStats.netRevenue)}</div>
                      </div>
                      <div className="bg-white p-5 rounded-2xl border shadow-sm">
                        <div className="text-xs text-slate-500">Order Aktif / Selesai</div>
                        <div className="text-2xl font-black text-[#101D35] mt-1">{adminStats.activeOrders} / {adminStats.completedOrders}</div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-[#101D35]">Grafik Omzet & Komisi Bulanan</h3>
                        <button
                          onClick={() => exportCSV('laporan-order-isb.csv', orders)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#101D35] text-[#D4AF62] text-xs font-bold"
                        >
                          <Download className="w-3.5 h-3.5" /> Ekspor CSV
                        </button>
                      </div>
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={CHART_DATA}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="name" fontSize={12} />
                            <YAxis fontSize={11} />
                            <Tooltip formatter={(v) => formatIDR(v)} />
                            <Bar dataKey="omzet" name="Omzet" fill="#101D35" radius={[6, 6, 0, 0]} />
                            <Bar dataKey="komisi" name="Komisi" fill="#D4AF62" radius={[6, 6, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                )}

                {adminTab === 'orders' && (
                  <div className="bg-white rounded-2xl border shadow-sm overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-50 border-b text-slate-600 uppercase">
                        <tr>
                          <th className="p-3.5">Order ID</th>
                          <th className="p-3.5">Pelanggan</th>
                          <th className="p-3.5">Paket & Harga</th>
                          <th className="p-3.5">Pembayaran</th>
                          <th className="p-3.5">Status Order</th>
                          <th className="p-3.5">Komisi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {orders.map(o => (
                          <tr key={o.id} className="hover:bg-slate-50">
                            <td className="p-3.5 font-mono font-bold text-[#101D35]">{o.id}</td>
                            <td className="p-3.5">
                              <div className="font-bold">{o.customerName}</div>
                              <div className="text-slate-500">{o.customerPhone}</div>
                            </td>
                            <td className="p-3.5">
                              <div className="font-semibold">{o.packageName}</div>
                              <div className="text-slate-500">{formatIDR(o.amount)}</div>
                            </td>
                            <td className="p-3.5">
                              {o.paymentStatus === 'VERIFIED' ? (
                                <span className="px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-bold">VERIFIED</span>
                              ) : (
                                <button onClick={() => handleVerifyPayment(o.id)} className="px-2.5 py-1 rounded-lg bg-amber-500 text-white font-bold">
                                  Verifikasi
                                </button>
                              )}
                            </td>
                            <td className="p-3.5">
                              <select
                                value={o.orderStatus}
                                onChange={e => handleUpdateOrderStatus(o.id, e.target.value)}
                                className="border rounded-lg px-2 py-1 text-xs font-semibold bg-white"
                              >
                                {['Menunggu Verifikasi', 'Dalam Proses', 'Revisi', 'Selesai', 'Dibatalkan'].map(st => (
                                  <option key={st} value={st}>{st}</option>
                                ))}
                              </select>
                            </td>
                            <td className="p-3.5">
                              {o.referralCode ? (
                                <div>
                                  <span className="font-bold">{formatIDR(o.commissionAmount)}</span> ({o.referralCode})
                                  <div className="text-[10px] text-slate-500">{o.commissionStatus}</div>
                                </div>
                              ) : '-'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {adminTab === 'partners' && (
                  <div className="bg-white rounded-2xl border shadow-sm overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-50 border-b text-slate-600 uppercase">
                        <tr>
                          <th className="p-3.5">Kode Ref</th>
                          <th className="p-3.5">Nama Mitra</th>
                          <th className="p-3.5">Kontak</th>
                          <th className="p-3.5">Rekening</th>
                          <th className="p-3.5">Status</th>
                          <th className="p-3.5">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {partners.map(p => (
                          <tr key={p.id}>
                            <td className="p-3.5 font-mono font-bold text-[#101D35]">{p.refCode}</td>
                            <td className="p-3.5 font-bold">{p.name}</td>
                            <td className="p-3.5">{p.phone}<br />{p.email}</td>
                            <td className="p-3.5">{p.bank}</td>
                            <td className="p-3.5">
                              <span className={`px-2 py-1 rounded-full font-bold ${p.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                {p.status}
                              </span>
                            </td>
                            <td className="p-3.5">
                              {p.status === 'PENDING' && (
                                <button onClick={() => handleApprovePartner(p.id)} className="px-3 py-1 rounded-lg bg-[#101D35] text-[#D4AF62] font-bold">
                                  Setujui
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {adminTab === 'withdrawals' && (
                  <div className="bg-white rounded-2xl border shadow-sm overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-50 border-b text-slate-600 uppercase">
                        <tr>
                          <th className="p-3.5">ID</th>
                          <th className="p-3.5">Mitra</th>
                          <th className="p-3.5">Nominal</th>
                          <th className="p-3.5">Bank</th>
                          <th className="p-3.5">Status</th>
                          <th className="p-3.5">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {withdrawals.map(w => (
                          <tr key={w.id}>
                            <td className="p-3.5 font-mono font-bold">{w.id}</td>
                            <td className="p-3.5 font-bold">{w.partnerName} ({w.refCode})</td>
                            <td className="p-3.5 font-bold">{formatIDR(w.amount)}</td>
                            <td className="p-3.5">{w.bank}</td>
                            <td className="p-3.5">{w.status}</td>
                            <td className="p-3.5">
                              {w.status !== 'Paid' && (
                                <button onClick={() => handlePayWithdrawal(w.id)} className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-bold">
                                  Tandai PAID
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {adminTab === 'packages' && (
                  <div className="space-y-8">
                    <div>
                      <h3 className="font-extrabold text-[#101D35] text-base mb-3">1. Paket Unggulan ISB</h3>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {packages.map(p => (
                          <div key={p.id} className="bg-white p-5 rounded-2xl border shadow-sm space-y-3">
                            <div className="font-bold text-[#101D35] text-sm">{p.name}</div>
                            <div>
                              <label className="block text-[11px] text-slate-500 mb-1">Harga (Rp)</label>
                              <input
                                type="number"
                                value={p.price}
                                onChange={e => handleUpdatePackagePrice(p.id, e.target.value)}
                                className="w-full border rounded-lg px-3 py-2 text-sm font-bold focus:ring-2 focus:ring-[#D4AF62] outline-none"
                              />
                            </div>
                            <div className="text-[11px] text-slate-500">Komisi: {(p.commissionRate * 100).toFixed(0)}%</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {['AI Creative Studio', 'AI Smart Office', 'Digital Business Support'].map(cat => (
                      <div key={cat}>
                        <h3 className="font-extrabold text-[#101D35] text-base mb-3">{cat}</h3>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          {services.filter(s => s.category === cat).map(s => (
                            <div key={s.id} className="bg-white p-4 rounded-2xl border shadow-sm space-y-3">
                              <div className="font-bold text-[#101D35] text-sm">{s.name}</div>
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="block text-[10px] text-slate-500 mb-1">Harga Jual (Rp)</label>
                                  <input
                                    type="number"
                                    value={s.price}
                                    onChange={e => handleUpdateServicePrice(s.id, 'price', e.target.value)}
                                    className="w-full border rounded-lg px-2.5 py-1.5 text-xs font-bold focus:ring-2 focus:ring-[#D4AF62] outline-none"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] text-slate-500 mb-1">Harga Coret (Opsional)</label>
                                  <input
                                    type="number"
                                    value={s.originalPrice ?? ''}
                                    placeholder="-"
                                    onChange={e => handleUpdateServicePrice(s.id, 'originalPrice', e.target.value)}
                                    className="w-full border rounded-lg px-2.5 py-1.5 text-xs text-slate-600 focus:ring-2 focus:ring-[#D4AF62] outline-none"
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* MARKETING DASHBOARD */}
            {currentUser.role === 'MARKETING' && (() => {
              const myOrders = orders.filter(o => o.referralCode === currentUser.refCode);
              const payable = myOrders.filter(o => o.commissionStatus === 'PAYABLE').reduce((s, o) => s + o.commissionAmount, 0);
              const pending = myOrders.filter(o => ['PENDING', 'APPROVED'].includes(o.commissionStatus)).reduce((s, o) => s + o.commissionAmount, 0);
              const refLink = `https://isb-smart-office-blond.vercel.app/?ref=${currentUser.refCode}`;

              return (
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-2xl border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold text-slate-500">Link Referral Pribadi Anda</div>
                      <div className="font-mono text-sm font-bold text-[#101D35] mt-1">{refLink}</div>
                    </div>
                    <button
                      onClick={() => { navigator.clipboard?.writeText(refLink); notify('Link referral berhasil disalin!'); }}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D4AF62] text-[#101D35] text-xs font-extrabold w-fit"
                    >
                      <Copy className="w-4 h-4" /> Salin Link Referral
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="bg-white p-5 rounded-2xl border shadow-sm">
                      <div className="text-xs text-slate-500">Total Order Referral</div>
                      <div className="text-2xl font-black text-[#101D35] mt-1">{myOrders.length}</div>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border shadow-sm">
                      <div className="text-xs text-slate-500">Komisi Pending / Approved</div>
                      <div className="text-2xl font-black text-amber-600 mt-1">{formatIDR(pending)}</div>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border shadow-sm">
                      <div className="text-xs text-slate-500">Komisi Siap Cair (PAYABLE)</div>
                      <div className="text-2xl font-black text-emerald-600 mt-1">{formatIDR(payable)}</div>
                    </div>
                  </div>

                  <form onSubmit={handleRequestWithdrawal} className="bg-white p-5 rounded-2xl border shadow-sm flex flex-col sm:flex-row gap-3 items-end">
                    <div className="flex-1 w-full">
                      <label className="block text-xs font-bold mb-1">Ajukan Pencairan Komisi (Min. Rp50.000)</label>
                      <input type="number" value={withdrawAmount} onChange={e => setWithdrawAmount(e.target.value)} placeholder="Contoh: 50000"
                        className="w-full border rounded-xl px-3.5 py-2.5 text-sm" />
                    </div>
                    <button type="submit" className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#101D35] text-[#D4AF62] font-bold text-sm">
                      Request Withdrawal
                    </button>
                  </form>

                  <div className="bg-white rounded-2xl border shadow-sm overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-50 border-b">
                        <tr>
                          <th className="p-3.5">Tanggal</th>
                          <th className="p-3.5">No. Order</th>
                          <th className="p-3.5">Pelanggan</th>
                          <th className="p-3.5">Paket</th>
                          <th className="p-3.5">Komisi</th>
                          <th className="p-3.5">Status Komisi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {myOrders.map(o => (
                          <tr key={o.id}>
                            <td className="p-3.5">{o.date}</td>
                            <td className="p-3.5 font-mono font-bold">{o.id}</td>
                            <td className="p-3.5">{o.customerName}</td>
                            <td className="p-3.5">{o.packageName}</td>
                            <td className="p-3.5 font-bold">{formatIDR(o.commissionAmount)}</td>
                            <td className="p-3.5 font-semibold">{o.commissionStatus}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })()}

            {/* CUSTOMER DASHBOARD */}
            {currentUser.role === 'CUSTOMER' && (
              <div className="bg-white rounded-2xl border shadow-sm overflow-x-auto">
                <div className="p-5 border-b font-extrabold text-[#101D35]">Riwayat Pesanan Saya</div>
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 border-b">
                    <tr>
                      <th className="p-3.5">No. Order</th>
                      <th className="p-3.5">Paket</th>
                      <th className="p-3.5">Total</th>
                      <th className="p-3.5">Pembayaran</th>
                      <th className="p-3.5">Status Pengerjaan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {orders.filter(o => o.customerEmail === currentUser.email).map(o => (
                      <tr key={o.id}>
                        <td className="p-3.5 font-mono font-bold">{o.id}</td>
                        <td className="p-3.5">{o.packageName}</td>
                        <td className="p-3.5 font-bold">{formatIDR(o.amount)}</td>
                        <td className="p-3.5">{o.paymentStatus}</td>
                        <td className="p-3.5 font-bold text-[#101D35]">{o.orderStatus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>

      {/* LOGIN MODAL (DEMO ROLE) */}
      {loginModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-5 relative">
            <button onClick={() => setLoginModalOpen(false)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100">
              <X className="w-5 h-5" />
            </button>
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#101D35] text-[#D4AF62] flex items-center justify-center mx-auto mb-3">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#101D35]">Login Akun Demo</h3>
              <p className="text-xs text-slate-500 mt-1">Pilih role untuk menguji fitur Dashboard ISB Smart Office:</p>
            </div>
            <div className="space-y-3">
              <div className="p-4 rounded-2xl border-2 border-[#101D35] bg-[#101D35] text-white space-y-2.5">
                <div>
                  <div className="font-extrabold text-sm text-[#D4AF62]">Super Admin (Owner ISB)</div>
                </div>
                <input
                  type="email"
                  value={adminEmailInput}
                  onChange={e => setAdminEmailInput(e.target.value)}
                  placeholder="Masukkan email Owner..."
                  className="w-full px-3 py-2 rounded-xl text-xs text-slate-800 outline-none focus:ring-2 focus:ring-[#D4AF62]"
                />
                <input
                  type="password"
                  value={adminPasswordInput}
                  onChange={e => setAdminPasswordInput(e.target.value)}
                  placeholder="Masukkan password Owner..."
                  className="w-full px-3 py-2 rounded-xl text-xs text-slate-800 outline-none focus:ring-2 focus:ring-[#D4AF62]"
                />
                <button
                  onClick={() => handleLoginDemo('ADMIN')}
                  className="w-full py-2 rounded-xl bg-[#D4AF62] text-[#101D35] font-extrabold text-xs hover:bg-[#c29b4d] transition"
                >
                  Masuk sebagai Owner
                </button>
              </div>
              <button onClick={() => handleLoginDemo('MARKETING')} className="w-full p-4 rounded-2xl border-2 border-slate-200 hover:border-[#D4AF62] text-left transition">
                <div className="font-extrabold text-sm text-[#101D35]">Mitra Marketing (ISB001)</div>
                <div className="text-xs text-slate-500 mt-0.5">Salin link referral, pantau komisi & ajukan pencairan.</div>
              </button>
              <button onClick={() => handleLoginDemo('CUSTOMER')} className="w-full p-4 rounded-2xl border-2 border-slate-200 hover:border-[#D4AF62] text-left transition">
                <div className="font-extrabold text-sm text-[#101D35]">Pelanggan (Customer)</div>
                <div className="text-xs text-slate-500 mt-0.5">Lihat riwayat & progres pesanan sendiri.</div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING WHATSAPP */}
      <a
        href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo ISB Smart Office, saya ingin konsultasi gratis.')}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xl flex items-center justify-center transition hover:scale-105"
        title="Chat WhatsApp ISB Smart Office"
      >
        <MessageCircle className="w-7 h-7" />
      </a>

      {/* FOOTER */}
      <footer className="bg-[#0b1526] text-slate-300 py-10 mt-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 space-y-6 text-xs">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="font-extrabold text-white text-sm">
                ISB <span className="text-[#D4AF62]">SMART OFFICE</span>
              </div>
              <p className="text-slate-400 mt-1">Work Smarter. Create Better. Grow Faster.</p>
              <p className="text-slate-400 mt-2">WA: 081330527967</p>
              <p className="text-slate-400">Email: isbsmartoffice@gmail.com</p>
              <p className="text-slate-400">
                Web:{' '}
                <a href="https://isb-smart-office-blond.vercel.app/" target="_blank" rel="noreferrer" className="text-[#D4AF62] hover:underline">
                  https://isb-smart-office-blond.vercel.app/
                </a>
              </p>
            </div>
            <div className="space-y-1.5 text-slate-300">
              <div className="font-bold text-[#D4AF62] uppercase tracking-wider text-[11px] mb-2">Media Sosial</div>
              <div><span className="text-slate-400">IG:</span> isbsm4rtoffice</div>
              <div><span className="text-slate-400">FB:</span> iweddudul serba bisa</div>
              <div><span className="text-slate-400">@thread:</span> isbsm4rtoffice</div>
            </div>
            <div className="space-y-1.5 text-slate-300 sm:pt-5">
              <div><span className="text-slate-400">TikTok:</span> smart saham syariah</div>
              <div><span className="text-slate-400">YouTube:</span> Iweddudul Serba Bisa</div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400">
            <div>© 2027 ISB Smart Office. All rights reserved.</div>
            <div>AI Creative Studio & Smart Office Solutions</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
