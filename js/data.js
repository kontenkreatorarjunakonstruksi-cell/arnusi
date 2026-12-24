/**
 * ARNUSI.STUDIO — Centralized Content & Configuration
 * Arjuna Nusantara Konstruksi
 *
 * Seluruh gambar telah dikelompokkan rapi di dalam:
 * - assets/images/logo/       (logo & monogram)
 * - assets/images/headers/    (background hero & header tiap halaman)
 * - assets/images/portfolio/  (gambar project portfolio)
 * - assets/images/services/   (gambar layanan)
 * - assets/images/founder/    (foto founder)
 * - assets/images/field/      (dokumentasi lapangan asli)
 * - assets/images/partners/   (slot logo mitra/supplier resmi)
 */

window.ARNUSI_CONFIG = {
  brand: {
    name: "ARNUSI.STUDIO",
    shortName: "ARNUSI",
    legalName: "Arjuna Nusantara Konstruksi",
    tagline: "Timeless Design. Structural Excellence. Built with Integrity.",
    copyrightYear: 2025,
    siteUrl: "https://arnusi.studio",
  },

  contact: {
    whatsappNumberRaw: "6285183382962",
    whatsappDisplay: "+62 851-8338-2962",
    instagramHandle: "@arjuna_konstruksi",
    instagramUrl: "https://www.instagram.com/arjuna_konstruksi/",
    tiktokHandle: "@arjuna_konstruksii",
    tiktokUrl: "https://www.tiktok.com/@arjuna_konstruksii?_r=1&_t=ZS-9CSXRdVZO1o",
    email: "kontenkreatorarjunakonstruksi@gmail.com",
    officeAddress:
      "Perumahan Medang Lestari, kel. Medang, Kec. Pagedangan, Banten.",
    serviceArea: "Jabodetabek & Seluruh Indonesia",
  },

  /**
   * Studio Highlights / Animated Counters (Factual framework metrics)
   */
  highlights: [
    { number: 4, suffix: "", label: "Integrated Services", sublabel: "Design to Maintenance" },
    { number: 50, suffix: "", label: "Structured Phases", sublabel: "From Vision to Handover" },
    { number: 50, suffix: "+", label: "Curated Showcase", sublabel: "Architectural Concepts" },
    { number: 100, suffix: "%", label: "Transparent Cost", sublabel: "Open Cost & Fee System" },
  ],

  /**
   * 4 Core Services — lengkap dengan halaman detail & alur end-to-end
   */
  services: [
    {
      id: "integrated-design",
      number: "01",
      title: "INTEGRATED DESIGN",
      subtitle: "Architecture, Interior & Technical Planning",
      pageUrl: "service-integrated-design.html",
      description:
        "Layanan perencanaan arsitektur, desain interior, visualisasi 3D, gambar kerja (DED), serta perhitungan awal KDB, KLB, GSB untuk kebutuhan PBG/IMB secara terintegrasi.",
      image: "assets/images/services/service-design.jpg",
      imageAlt: "Integrated architectural design studio table with scale model and blueprints",
      serviceOptionValue: "Integrated Design",
      scope: [
        "Konsep Arsitektur & Perencanaan Tata Ruang",
        "Desain Interior & Kurasi Palet Material",
        "Visualisasi 3D Fotorealistik & Moodboard",
        "Gambar Kerja (DED) Arsitektur, Struktur & MEP",
        "Kalkulasi KDB, KLB, KDH, GSB & Dokumen Awal PBG/IMB",
        "Rencana Anggaran Biaya (RAB) Terukur",
      ],
      deliverables: "Concept Deck, 3D Visuals, DED Lengkap, Material Board, Kajian Awal KDB/KLB/GSB & RAB.",
      endToEnd: [
        { step: "01", title: "Discovery & Brief", desc: "Pemetaan kebutuhan ruang, gaya hidup, karakter tapak, dan batas anggaran." },
        { step: "02", title: "Site & Zoning Study", desc: "Survey lahan serta analisis KDB, KLB, KDH, GSB sesuai ketentuan PBG/IMB." },
        { step: "03", title: "Concept & 3D Design", desc: "Pengembangan denah, massa bangunan, fasad, serta visualisasi 3D." },
        { step: "04", title: "Interior & Material", desc: "Pemilihan warna, kayu, batu alam, sanitari, dan detail pencahayaan." },
        { step: "05", title: "DED & Engineering", desc: "Gambar kerja lengkap arsitektur, struktur, MEP siap tender/bangun." },
        { step: "06", title: "RAB & Ready to Build", desc: "Penyusunan RAB akurat dan pendampingan persiapan dokumen PBG/IMB." },
      ],
    },
    {
      id: "contractor",
      number: "02",
      title: "CONTRACTOR",
      subtitle: "New Builds & Precision Renovations",
      pageUrl: "service-contractor.html",
      description:
        "Pelaksanaan pembangunan baru dan renovasi menyeluruh dengan pengawasan teknis, standar mutu material, serta sistem kontrak transparan (Termin / Cost & Fee).",
      image: "assets/images/services/service-contractor.jpg",
      imageAlt: "Precision modern residential concrete structure under construction",
      serviceOptionValue: "Contractor",
      scope: [
        "Pembangunan Rumah Tinggal & Bangunan Komersial Baru",
        "Renovasi Struktural, Fasad & Interior Skala Penuh",
        "Review Teknis Gambar dari Arsitek / Konsultan Lain",
        "Pengendalian Mutu Material & Spesifikasi Kerja",
        "Pengawasan Lapangan oleh Tenaga Ahli Konstruksi",
        "Skema Kontrak Transparan (Turnkey / Cost & Fee)",
      ],
      deliverables: "Jadwal Pelaksanaan, Laporan Progres Berkala, Quality Checklist & As-Built Drawings.",
      endToEnd: [
        { step: "01", title: "Drawing & Technical Review", desc: "Evaluasi gambar kerja, struktur eksisting, dan spesifikasi material." },
        { step: "02", title: "BOQ & Cost Agreement", desc: "Finalisasi penawaran, skema Cost & Fee / Termin, serta jadwal termin." },
        { step: "03", title: "Site Prep & Setting Out", desc: "Mobilisasi, pemagaran, pengukuran bouwplank, dan persiapan K3." },
        { step: "04", title: "Structural Works", desc: "Pondasi, kolom, balok, pelat lantai, dan uji mutu beton/baja." },
        { step: "05", title: "Architecture & MEP", desc: "Dinding, plafon, kusen, finishing, serta instalasi listrik & plumbing." },
        { step: "06", title: "QC & Handover", desc: "Checklist defect bersama, uji fungsi, dan serah terima kunci." },
      ],
    },
    {
      id: "project-management",
      number: "03",
      title: "PROJECT MANAGEMENT",
      subtitle: "Budget, Schedule & Site Coordination",
      pageUrl: "service-project-management.html",
      description:
        "Pengelolaan proyek secara menyeluruh mulai dari perencanaan anggaran, koordinasi tenaga kerja & vendor, pengadaan material, hingga pelaporan progres mingguan.",
      image: "assets/images/services/service-management.jpg",
      imageAlt: "Minimalist construction project management desk with helmet and tablet blueprint",
      serviceOptionValue: "Project Management",
      scope: [
        "Perencanaan & Kontrol Anggaran (Cost Control)",
        "Penjadwalan Master Schedule & Manajemen Risiko",
        "Koordinasi Arsitek, Vendor, Subkontraktor & Tukang",
        "Kurasi, Tender & Pengadaan Material Terverifikasi",
        "Audit Teknis Kualitas Pekerjaan di Lapangan",
        "Laporan Progres & Cashflow Mingguan Transparan",
      ],
      deliverables: "Master Schedule, Cashflow Report, Vendor Matrix, Quality Audit & Weekly Site Log.",
      endToEnd: [
        { step: "01", title: "Project Initiation", desc: "Menetapkan tujuan proyek, parameter anggaran, waktu, dan KPI mutu." },
        { step: "02", title: "Budget & Schedule Baseline", desc: "Menyusun kurva-S, cashflow bulanan, dan peta risiko pelaksanaan." },
        { step: "03", title: "Procurement & Tender", desc: "Seleksi vendor, perbandingan harga transparan, dan jadwal pengiriman." },
        { step: "04", title: "Site Coordination", desc: "Sinkronisasi arsitek, struktur, MEP, dan mandor di setiap tahap." },
        { step: "05", title: "Monitoring & Reporting", desc: "Kontrol mutu, evaluasi progres aktual vs rencana, dan laporan rutin." },
        { step: "06", title: "Commissioning & Closeout", desc: "Verifikasi akhir, rekonsiliasi biaya aktual, dan arsip dokumen proyek." },
      ],
    },
    {
      id: "maintenance",
      number: "04",
      title: "MAINTENANCE",
      subtitle: "Canopy, AC Care, Minor Renovations & Property Upkeep",
      pageUrl: "service-maintenance.html",
      description:
        "Perawatan, perbaikan, dan peningkatan fungsi bangunan — termasuk Jasa Pembuatan Kanopi, Perawatan AC, Renovasi Kecil, waterproofing, hingga perawatan material alami.",
      image: "assets/images/services/service-maintenance.jpg",
      imageAlt: "Immaculate teak wood louvers and limestone courtyard maintenance detail",
      serviceOptionValue: "Maintenance",
      scope: [
        "Jasa Pembuatan Kanopi (Baja Ringan / Besi Galvanis + Spandek, UPVC, Polycarbonate)",
        "Perawatan AC (Pembersihan AC, Pengisian Freon, Bongkar Pasang)",
        "Renovasi Kecil (Perbaikan Plafon, Dinding, Keramik, Pintu & Cat Ulang)",
        "Inspeksi & Perbaikan Kebocoran Atap / Waterproofing",
        "Perbaikan Sistem MEP (Listrik, Pompa Air, Sanitari & Plumbing)",
        "Perawatan Material Alami (Kayu Decking, Batu Alam & Coating Fasad)",
      ],
      deliverables: "Laporan Kondisi Bangunan, Estimasi Biaya Transparan, Dokumentasi Before–After & Garansi Pekerjaan.",
      endToEnd: [
        { step: "01", title: "Inquiry & Need List", desc: "Kirim keluhan/kebutuhan (Kanopi, AC, Renovasi Kecil) beserta foto lokasi." },
        { step: "02", title: "Site Inspection", desc: "Survey cepat untuk pengukuran akurat dan diagnosis sumber masalah." },
        { step: "03", title: "Itemized Quotation", desc: "Rincian biaya jasa & material yang jujur dan jelas sebelum mulai." },
        { step: "04", title: "Scheduling & Prep", desc: "Penentuan jadwal kerja rapi yang meminimalkan gangguan penghuni." },
        { step: "05", title: "Clean Execution", desc: "Pengerjaan oleh teknisi berpengalaman dengan area kerja tetap bersih." },
        { step: "06", title: "Final Check & Care Note", desc: "Uji fungsi hasil kerja, dokumentasi selesai, dan panduan perawatan." },
      ],
      subServices: [
        {
          code: "M-01",
          title: "Jasa Pembuatan Kanopi",
          pageUrl: "service-kanopi.html",
          ctaLabel: "Lihat Harga & Detail Kanopi →",
          desc: "Pembuatan dan pemasangan kanopi carport, teras, dan area jemur dengan pilihan rangka baja ringan atau besi galvanis serta atap Spandek, UPVC, atau Polycarbonate.",
          items: ["Pilihan rangka Baja Ringan (350rb–500rb/m²) & Galvanis (500rb–750rb++/m²)", "Survey & pengukuran sebelum penawaran final", "Dokumentasi pekerjaan & RAB transparan"],
        },
        {
          code: "M-02",
          title: "Perawatan AC",
          pageUrl: "service-ac.html",
          ctaLabel: "Lihat Paket Perawatan AC →",
          desc: "Layanan servis rutin dan perbaikan AC hunian maupun kantor — mulai dari pembersihan unit, pengisian freon, hingga bongkar pasang profesional.",
          items: ["Pembersihan AC mulai dari Rp 125.000/unit", "Pengisian Freon mulai dari Rp 550.000/unit", "Bongkar Pasang AC mulai dari Rp 350.000/unit"],
        },
        {
          code: "M-03",
          title: "Renovasi Kecil",
          pageUrl: "service-maintenance.html#maintenance-form",
          ctaLabel: "Konsultasi Renovasi Kecil →",
          desc: "Pekerjaan perbaikan dan penyegaran ruang harian tanpa mengganggu aktivitas utama penghuni dengan waktu kerja terukur.",
          items: ["Perbaikan plafon gypsum, partisi & pengecatan ulang", "Penggantian keramik, granit, engsel, & kusen", "Peningkatan area dapur kering, kamar mandi & teras"],
        },
        {
          code: "M-04",
          title: "Waterproofing & Atap",
          pageUrl: "service-waterproofing.html",
          ctaLabel: "Lihat Harga & Detail →",
          desc: "Penanganan rembes, dak bocor, retak rambut fasad, dan pelapisan ulang membran/coating pelindung cuaca tropis.",
          items: ["Coating elastis mulai Rp 75.000/m²", "Membran bakar mulai Rp 185.000/m²", "Injeksi grouting & perbaikan talang"],
        },
        {
          code: "M-05",
          title: "MEP & Utilitas",
          pageUrl: "service-mep.html",
          ctaLabel: "Lihat Harga & Detail →",
          desc: "Perawatan sistem kelistrikan, jalur pipa air bersih/kotor, pompa booster, water heater, dan sanitari bangunan.",
          items: ["Titik listrik mulai Rp 235.000/titik", "Audit panel & pompa mulai Rp 585.000", "Perbaikan pipa & sanitari rapi"],
        },
        {
          code: "M-06",
          title: "Perawatan Material Alami",
          pageUrl: "service-material-care.html",
          ctaLabel: "Lihat Harga & Detail →",
          desc: "Coating dan restorasi permukaan kayu jati, WPC, batu alam, travertine, dan fasad beton ekspos agar tetap awet dan elegan.",
          items: ["Sanding & coating kayu mulai Rp 155.000/m²", "Sealer batu alam mulai Rp 100.000/m²", "Poles marmer & coating fasad"],
        },
      ],
    },
  ],

  /**
   * 10+ Portfolio Folders Ready
   * Setiap proyek memiliki folder sendiri di assets/images/portfolio/project-XX/
   * berisi foto 01.jpg, 02.jpg, 03.jpg, dst. + INFO.txt.
   */
  portfolio: [
    {
      id: "masjid",
      folder: "project-01",
      name: "Masjid Zaenab binti Mustofa",
      category: "Mosque",
      location: "Cibubur, Jakarta Timur",
      year: "2026",
      statusLabel: "Religious",
      area: "± 680 m²",
      image: "assets/images/portfolio/project-01/1.jpeg",
      gallery: [
        "assets/images/portfolio/project-01/1.jpeg",
        "assets/images/portfolio/project-01/2.jpeg",
        "assets/images/portfolio/project-01/3.jpeg",
        "assets/images/portfolio/project-01/4.jpeg",
        "assets/images/portfolio/project-01/5.jpeg",
        "assets/images/portfolio/project-01/6.jpeg",
        "assets/images/portfolio/project-01/7.jpeg",
        "assets/images/portfolio/project-01/8.jpeg",
        "assets/images/portfolio/project-01/9.jpeg",
        "assets/images/portfolio/project-01/10.jpeg",
        "assets/images/portfolio/project-01/11.jpeg",
        "assets/images/portfolio/project-01/12.jpeg",
        "assets/images/portfolio/project-01/13.jpeg",
        "assets/images/portfolio/project-01/14.jpeg",
      ],
      description:
        "Di antara alam dan ketenangan, hadir sebuah ruang yang dirancang untuk mendekatkan diri kepada Sang Pencipta. Arsitektur Tropical Modern menjadi pendekatan dalam menciptakan masjid yang teduh, terbuka, dan harmonis dengan alam sekitar. Where architecture meets spirituality.",
      highlights: [
        "Cross-ventilation & tropical sun-shading strategy",
        "Fair-faced concrete & solid teak soffit composition",
        "Seamless indoor–outdoor reflecting courtyard",
      ],
    },
    {
      id: "charchoal_house",
      folder: "project-02",
      name: "Charcoal House",
      category: "Residential",
      location: "Bekasi, Jawa Barat",
      year: "2025",
      statusLabel: "Done",
      area: "± 135 m²",
      image: "assets/images/portfolio/project-02/1.jpg",
      gallery: [
        "assets/images/portfolio/project-02/1.jpg",
        "assets/images/portfolio/project-02/2.jpg",
        "assets/images/portfolio/project-02/3.jpg",
      ],
      description:
        "Permainan komposisi warna gelap, tekstur material alami, dan pencahayaan aksen yang subtil menghadirkan karakter hunian yang eksklusif, maskulin, dan penuh kedalaman visual.",
      highlights: [
        "Monolithic honed travertine facade detailing",
        "Private inner gravel garden with frangipani focal point",
        "Low-maintenance architectural shading screen",
      ],
    },
    {
      id: "kala_cafe",
      folder: "project-03",
      name: "Kala Cafe",
      category: "Commercial",
      location: "Depok, Jawa Barat",
      year: "2026",
      statusLabel: "Done",
      area: "± 320 m²",
      image: "assets/images/portfolio/project-03/1.jpg",
      gallery: [
        "assets/images/portfolio/project-03/1.jpg",
        "assets/images/portfolio/project-03/2.jpg",
        "assets/images/portfolio/project-03/3.jpg",
        "assets/images/portfolio/project-03/4.jpg",
        "assets/images/portfolio/project-03/5.jpg",
      ],
      description:
        "Sebuah ruang komersial yang dirancang dengan pendekatan tropis modern, memadukan elemen kayu natural, beton ekspos, serta bukaan lebar untuk menciptakan atmosfer yang hangat dan menyatu dengan alam.",
      highlights: [
        "Double-height spatial volume for natural airflow",
        "Exposed warm concrete slab ceiling with recessed lighting",
        "Custom teak & linen interior atmosphere",
      ],
    },
    {
      id: "industrial_cafe",
      folder: "project-04",
      name: "Industrial Cafe",
      category: "Commercial",
      location: "Yogyakarta, DIY",
      year: "2026",
      statusLabel: "Done",
      area: "± 225 m²",
      image: "assets/images/portfolio/project-04/1.jpg",
      gallery: [
        "assets/images/portfolio/project-04/1.jpg",
        "assets/images/portfolio/project-04/2.jpg",
        "assets/images/portfolio/project-04/3.jpg",
        "assets/images/portfolio/project-04/4.jpg",
        "assets/images/portfolio/project-04/5.jpg",

      ],
      description:
        "Sebuah cafe yang dirancang dengan pendekatan industrial modern, memadukan elemen hijau natural, beton ekspos, serta bukaan lebar untuk menciptakan atmosfer yang hangat dan menyatu dengan alam.",
      highlights: [
        "Sculptural curved lime-plaster architectural envelope",
        "Slim dark-bronze arched steel glazing",
        "Gallery-grade warm dusk lighting curation",
      ],
    },
    {
      id: "excellence_clinic",
      folder: "project-05",
      name: "Excellence Clinic",
      category: "Commercial",
      location: "Jakarta Selatan, DKI Jakarta",
      year: "2025",
      statusLabel: "Done",
      area: "± 350 m²",
      image: "assets/images/portfolio/project-05/1.jpg",
      gallery: [
        "assets/images/portfolio/project-05/1.jpg",
        "assets/images/portfolio/project-05/2.jpg",
        "assets/images/portfolio/project-05/3.jpg",
        "assets/images/portfolio/project-05/4.jpg",
        "assets/images/portfolio/project-05/5.jpg",
      ],
      description:
        "Sebuah klinik kecantikan yang dirancang dengan pendekatan modern, memadukan warna cream dan sentuhan emas. Sehingga ambience masih terasa nyaman dan mewah",
      highlights: [
        "Honed cream limestone monolithic kitchen island",
        "Warm oak flooring balanced with textured limewash walls",
      ],
    },
    {
      id: "sanctuary-ubud",
      folder: "project-06",
      name: "CO-Working Space",
      category: "Commercial",
      location: "Jakarta Selatan, DKI Jakarta",
      year: "2026",
      statusLabel: "Done",
      area: "± 410 m²",
      image: "assets/images/portfolio/project-06/1.jpg",
      gallery: [
        "assets/images/portfolio/project-06/1.jpg",
        "assets/images/portfolio/project-06/2.jpg",
        "assets/images/portfolio/project-06/3.jpg",
        "assets/images/portfolio/project-06/4.jpg",
        "assets/images/portfolio/project-06/5.jpg",
      ],
      description:
        "Sebuah co-working space yang dirancang dengan pendekatan modern, memadukan elemen kayu natural, beton ekspos, serta bukaan lebar untuk menciptakan atmosfer yang hangat dan menyatu dengan alam.",
      highlights: [
        "Locally sourced dark volcanic stone plinth",
        "Cantilevered twilight viewing terrace",
        "Site-sensitive tropical contour integration",
      ],
    },

    {
      id: "square_hauz",
      folder: "project-07",
      name: "Square Hauz",
      category: "Residential",
      location: "Tangerang, Banten.",
      year: "2025",
      statusLabel: "Done",
      area: "± 150 m²",
      image: "assets/images/portfolio/project-07/1.jpg",
      gallery: [
        "assets/images/portfolio/project-07/1.jpg",
        "assets/images/portfolio/project-07/2.jpg",
        "assets/images/portfolio/project-07/3.jpg",
        "assets/images/portfolio/project-07/4.jpg",
      ],

      description:
        "Eksplorasi arsitektur kontemporer melalui komposisi massa geometris, garis horizontal yang tegas, dan perpaduan material modern, menghadirkan hunian dengan karakter kuat, proporsional, dan timeless.",
      highlights: [
        "Komposisi geometris kubikal dengan garis arsitektur tegas dan proporsi yang harmonis.",
        "Perpaduan material modern melalui permainan tekstur, warna, dan layering fasad",
        "Karakter hunian minimalis kontemporer yang menghadirkan kesan elegan, dinamis, dan timeless.",
      ],
    },
    {
      id: "japandi_mnchrm",
      folder: "project-08",
      name: "Monodi Residence",
      category: "Residential",
      location: "Tangerang, Banten.",
      year: "2025",
      statusLabel: "Done",
      area: "± 150 m²",
      image: "assets/images/portfolio/project-08/1.jpg",
      gallery: [
        "assets/images/portfolio/project-08/1.jpg",
        "assets/images/portfolio/project-08/2.jpg",
        "assets/images/portfolio/project-08/3.jpg",
        "assets/images/portfolio/project-08/4.jpg",
      ],

      description:
        "Eksplorasi arsitektur Japandi melalui perpaduan palet monokrom beige dan cokelat tua, komposisi geometris yang sederhana, serta tekstur material natural, menghadirkan hunian dengan atmosfer hangat, tenang, dan elegan yang timeless.",
      highlights: [
        "Palet warna beige dan cokelat tua menciptakan harmoni visual yang hangat dan menenangkan.",
        "Komposisi arsitektur minimalis dengan garis sederhana dan proporsi yang seimbang",
        "Perpaduan tekstur material natural menghadirkan karakter hunian yang elegan, understated, dan timeless.",
      ],
    },
    {
      id: "the_bold",
      folder: "project-09",
      name: "The Bold Residence",
      category: "Residential",
      location: "Tangerang, Banten.",
      year: "2025",
      statusLabel: "Done",
      area: "± 120 m²",
      image: "assets/images/portfolio/project-09/1.jpg",
      gallery: [
        "assets/images/portfolio/project-09/1.jpg",
        "assets/images/portfolio/project-09/2.jpg",
        "assets/images/portfolio/project-09/3.jpg",
        "assets/images/portfolio/project-09/4.jpg",
      ],

      description:
        "Eksplorasi arsitektur kontemporer dengan karakter industrial yang kuat melalui perpaduan beton ekspos, palet warna gelap, dan secondary skin bermotif perforasi. Komposisi massa geometris, atap kantilever yang dominan, serta aksen kayu natural menciptakan hunian dengan karakter maskulin, berani, dan berkelas.",
      highlights: [
        "Bold Geometric Massing — Komposisi massa kubikal dengan bentuk geometris tegas dan atap kantilever sebagai elemen visual utama.",
        "Material Contrast — Perpaduan beton ekspos, kisi-kisi perforated screen, dan aksen kayu natural menciptakan kedalaman tekstur fasad.",
        "Dark Architectural Character — Dominasi palet warna gelap menghadirkan kesan maskulin, eksklusif, dan berkarakter kuat.",
      ],
    },
    {
      id: "earthy_residence",
      folder: "project-10",
      name: "Earthy Residence",
      category: "Residential",
      location: "Tangerang, Banten.",
      year: "2025",
      statusLabel: "Done",
      area: "± 160 m²",
      image: "assets/images/portfolio/project-10/1.jpg",
      gallery: [
        "assets/images/portfolio/project-10/1.jpg",
        "assets/images/portfolio/project-10/2.jpg",
        "assets/images/portfolio/project-10/3.jpg",
        "assets/images/portfolio/project-10/4.jpg",
        "assets/images/portfolio/project-10/5.jpg",
        "assets/images/portfolio/project-10/6.jpg",
      ],

      description:
        "Eksplorasi arsitektur Modern Tropical Contemporary melalui perpaduan palet warna earthy, bidang geometris dengan sudut melengkung, serta aksen kisi-kisi vertikal yang memberikan karakter visual elegan. Didukung bukaan lebar dan lanskap tropis yang asri, hunian ini menghadirkan suasana hangat, natural, dan harmonis dengan lingkungan sekitarnya.",
      highlights: [
        "Soft Geometric Composition — Perpaduan bentuk geometris tegas dan sudut melengkung menciptakan tampilan fasad yang dinamis dan elegan.",
        "Earthy Material Palette — Kombinasi warna terracotta, beige, dan aksen kayu menghadirkan nuansa hangat serta natural.",
        "Tropical Landscape Integration — Integrasi vegetasi tropis, bukaan lebar, dan elemen kisi-kisi vertikal menciptakan hunian yang asri dan nyaman.",
      ],
    },
    {
      id: "stonest_project",
      folder: "project-11",
      name: "Stonest Residence",
      category: "Residential",
      location: "Tangerang, Banten.",
      year: "2025",
      statusLabel: "Done",
      area: "± 120 m²",
      image: "assets/images/portfolio/project-11/1.png",
      gallery: [
        "assets/images/portfolio/project-11/1.png",
        "assets/images/portfolio/project-11/2.png",
        "assets/images/portfolio/project-11/3.png",
        "assets/images/portfolio/project-11/4.png",
        "assets/images/portfolio/project-11/5.png",
      ],

      description:
        "Eksplorasi arsitektur Modern Tropical Contemporary melalui komposisi geometris yang tegas, perpaduan material batu alam, beton, dan aksen kayu natural. Permainan secondary skin vertikal, bukaan kaca lebar, serta overhang yang dominan menciptakan hunian dengan karakter modern, hangat, dan harmonis dengan iklim tropis.",
      highlights: [
        "Geometric Architectural Form — Komposisi massa geometris dengan garis horizontal tegas dan overhang lebar sebagai identitas utama fasad.",
        "Natural Material Composition — Perpaduan batu alam, beton ekspos, dan aksen kayu menciptakan harmoni tekstur yang elegan.",
        "Tropical Facade Elements — Secondary skin kayu vertikal dan bukaan kaca lebar memberikan keseimbangan antara estetika, pencahayaan alami, dan perlindungan terhadap matahari.",
      ],
    },
    {
      id: "Sutera_projects",
      folder: "project-12",
      name: "Sutera Tama Villa",
      category: "Residential",
      location: "Bandung, Jawa Barat.",
      year: "2024",
      statusLabel: "Done",
      area: "± 600 m²",
      image: "assets/images/portfolio/project-12/1.png",
      gallery: [
        "assets/images/portfolio/project-12/1.png",
        "assets/images/portfolio/project-12/2.png",
        "assets/images/portfolio/project-12/3.png",
        "assets/images/portfolio/project-12/4.png",
        "assets/images/portfolio/project-12/5.png",
        "assets/images/portfolio/project-12/6.png",
        "assets/images/portfolio/project-12/7.png",
      ],

      description:
        "Eksplorasi arsitektur Modern Minimalist Luxury melalui komposisi geometris yang tegas, dominasi material bernuansa gelap, serta bukaan kaca luas yang menyatukan ruang interior dan lanskap luar. Perpaduan elemen kayu, pencahayaan arsitektural yang hangat, dan area outdoor eksklusif menghadirkan hunian dengan atmosfer resort yang elegan, intim, dan berkelas.",
      highlights: [
        "Contemporary Geometric Architecture — Komposisi massa horizontal dengan garis tegas, bidang kantilever, dan bukaan kaca transparan menciptakan karakter arsitektur yang monumental.",
        "Indoor-Outdoor Integration — Hubungan ruang interior dengan kolam renang dan lanskap terbuka menghadirkan pengalaman hunian yang lapang dan menyatu dengan alam.",
        "Luxury Outdoor Living — Sunken lounge, fire pit, dan ambient lighting menciptakan area relaksasi eksklusif dengan atmosfer resort pribadi.",
      ],
    },
    {
      id: "wix_project",
      folder: "project-13",
      name: "Wix House",
      category: "Residential",
      location: "Bandung, Jawa Barat.",
      year: "2024",
      statusLabel: "Done",
      area: "± 620 m²",
      image: "assets/images/portfolio/project-13/1.png",
      gallery: [
        "assets/images/portfolio/project-13/1.png",
        "assets/images/portfolio/project-13/2.png",
        "assets/images/portfolio/project-13/4.png",
        "assets/images/portfolio/project-13/5.png",
        "assets/images/portfolio/project-13/6.png",
        "assets/images/portfolio/project-13/7.png",
      ],

      description:
        "Eksplorasi arsitektur Modern Tropical Luxury melalui komposisi massa horizontal yang dinamis, atap kantilever dengan overhang lebar, serta perpaduan batu alam gelap dan aksen kayu natural. Secondary skin vertikal, pencahayaan arsitektural yang hangat, dan integrasi lanskap tropis menciptakan hunian dengan karakter eksklusif, teduh, dan harmonis dengan alam.",
      highlights: [
        "Sculptural Roof Composition — Bentuk atap miring dengan overhang lebar menjadi elemen ikonik yang mempertegas karakter arsitektur sekaligus memberikan perlindungan dari paparan matahari.",
        "Natural Material Layering — Perpaduan batu alam berwarna gelap, aksen kayu vertikal, dan elemen metal menciptakan kedalaman visual yang elegan.",
        "Tropical Landscape Integration — Integrasi vegetasi tropis, balkon hijau, dan secondary skin menghadirkan suasana hunian yang teduh, privat, dan menyatu dengan alam.",
      ],
    },
    {
      id: "oxy_project",
      folder: "project-14",
      name: "Oxy House",
      category: "Residential",
      location: "Bandung, Jawa Barat.",
      year: "2025",
      statusLabel: "Done",
      area: "± 120 m²",
      image: "assets/images/portfolio/project-14/1.png",
      gallery: [
        "assets/images/portfolio/project-14/1.png",
        "assets/images/portfolio/project-14/2.png",
        "assets/images/portfolio/project-14/4.png",
        "assets/images/portfolio/project-14/5.png",
      ],

      description:
        "Eksplorasi arsitektur Modern Organic Contemporary melalui perpaduan komposisi geometris dan elemen lengkung yang ekspresif, menciptakan fasad dengan karakter dinamis dan sculptural. Dominasi warna netral, aksen kayu vertikal, serta integrasi vegetasi pada berbagai level bangunan menghadirkan hunian yang modern, natural, dan harmonis dengan lingkungan tropis.",
      highlights: [
        "Sculptural Architectural Form — Permainan massa geometris dan bidang lengkung menciptakan komposisi fasad yang unik, dinamis, dan memiliki identitas visual kuat.",
        "Natural Material Harmony — Perpaduan tekstur putih, beton, kaca, dan aksen kayu vertikal menghadirkan keseimbangan antara kesan modern dan kehangatan material alami.",
        "Vertical Green Integration — Integrasi rooftop garden, balkon hijau, dan vegetasi pada fasad menciptakan hubungan harmonis antara arsitektur dan alam.",
      ],
    },
    {
      id: "asy_project",
      folder: "project-15",
      name: "Assymetric House",
      category: "Residential",
      location: "Tangerang, Banten.",
      year: "2025",
      statusLabel: "Done",
      area: "± 120 m²",
      image: "assets/images/portfolio/project-15/1.png",
      gallery: [
        "assets/images/portfolio/project-15/1.png",
        "assets/images/portfolio/project-15/2.png",
        "assets/images/portfolio/project-15/3.png",
        "assets/images/portfolio/project-15/3a.png",
        "assets/images/portfolio/project-15/4.png",
        "assets/images/portfolio/project-15/5.png",
        "assets/images/portfolio/project-15/6.png",
        "assets/images/portfolio/project-15/7.png",
        "assets/images/portfolio/project-15/8.png",
        "assets/images/portfolio/project-15/9.png",
        "assets/images/portfolio/project-15/10.png",
      ],

      description:
        "Eksplorasi arsitektur Modern Contemporary melalui komposisi atap asimetris yang ekspresif, bukaan kaca geometris berukuran besar, dan perpaduan material bernuansa gelap. Permainan transparansi ruang, aksen kayu natural, serta pencahayaan hangat menciptakan hunian dengan karakter modern, intim, dan dramatis dalam balutan suasana tropis.",
      highlights: [
        "Asymmetrical Roof Composition — Bentuk atap miring dengan kemiringan berbeda menciptakan siluet arsitektur yang ikonik dan dinamis.",
        "Geometric Glass Facade — Bukaan kaca segitiga berukuran besar menghadirkan pencahayaan alami sekaligus memperkuat hubungan visual antara interior dan eksterior.",
        "Warm Lighting & Natural Elements — Perpaduan material gelap, aksen kayu, dan pencahayaan warm white menciptakan atmosfer hunian yang hangat, intim, dan eksklusif.",
      ],
    },
    {
      id: "gable_project",
      folder: "project-16",
      name: "The Gable Cabin",
      category: "Commercial",
      location: "Bogor, Jawa Barat.",
      year: "2025",
      statusLabel: "Done",
      area: "± 700 m²",
      image: "assets/images/portfolio/project-16/1.png",
      gallery: [
        "assets/images/portfolio/project-16/1.png",
        "assets/images/portfolio/project-16/2.png",
        "assets/images/portfolio/project-16/3.png",
      ],

      description:
        "Eksplorasi arsitektur Tropical Modern melalui komposisi bangunan bermassa sederhana dengan bentuk atap pelana yang ikonik, perpaduan beton ekspos dan aksen kayu natural, serta bukaan kaca vertikal yang memaksimalkan hubungan ruang dengan alam. Tata massa yang repetitif dan integrasi lanskap tropis menciptakan kawasan hunian yang hangat, tenang, dan menghadirkan pengalaman beristirahat layaknya sebuah private retreat.",
      highlights: [
        "Modern Gable Architecture — Bentuk atap pelana dengan proporsi geometris sederhana menciptakan siluet bangunan yang ikonik dan berkarakter.",
        "Natural Material Combination — Perpaduan beton ekspos, aksen kayu vertikal, dan kaca transparan menghadirkan keseimbangan antara karakter industrial dan kehangatan alami.",
        "Tropical Retreat Experience — Tata massa berulang, bukaan kaca lebar, dan lanskap tropis menciptakan suasana kawasan yang asri, privat, dan nyaman.",
      ],
    },
    {
      id: "mono_house",
      folder: "project-17",
      name: "Monochrome Project",
      category: "Residential",
      location: "Bogor, Jawa Barat.",
      year: "2025",
      statusLabel: "Done",
      area: "± 100 m²",
      image: "assets/images/portfolio/project-17/1.png",
      gallery: [
        "assets/images/portfolio/project-17/1.png",
        "assets/images/portfolio/project-17/2.png",
        "assets/images/portfolio/project-17/3.png",
        "assets/images/portfolio/project-17/4.png",
      ],

      description:
        "Eksplorasi arsitektur Modern Tropical Minimalist melalui komposisi massa kubikal yang sederhana, permainan kontras warna monokrom, serta perpaduan aksen kayu natural dan secondary screen bermotif geometris. Bukaan yang terukur, ruang transisi semi-terbuka, dan integrasi vegetasi tropis menghadirkan hunian dengan karakter minimalis, tegas, dan modern.",
      highlights: [
        "Geometric Mass Composition — Komposisi massa kubikal dengan permainan bidang solid dan frame hitam menciptakan tampilan fasad yang tegas dan proporsional.",
        "Material & Color Contrast — Perpaduan warna charcoal, putih, kayu gelap, dan kisi-kisi terakota memberikan identitas visual yang kuat.",
        "Tropical Privacy Elements — Penggunaan secondary screen geometris dan vegetasi tropis menciptakan privasi sekaligus memberikan karakter alami pada hunian.",
      ],
    },
    {
      id: "coastal_project",
      folder: "project-18",
      name: "The Coastal Heaven",
      category: "Residential",
      location: "Badung, Bali.",
      year: "2025",
      statusLabel: "Done",
      area: "± 100 m²",
      image: "assets/images/portfolio/project-18/1.png",
      gallery: [
        "assets/images/portfolio/project-18/1.png",
        "assets/images/portfolio/project-18/2.png",
        "assets/images/portfolio/project-18/3.png",
        "assets/images/portfolio/project-18/4.png",
      ],

      description:
        "Eksplorasi arsitektur Modern Mediterranean melalui perpaduan komposisi massa geometris sederhana, palet warna beige yang hangat, serta elemen lengkung yang memberikan sentuhan klasik pada tampilan kontemporer. Didukung permainan pencahayaan warm lighting dan integrasi lanskap pesisir, hunian ini menghadirkan atmosfer yang tenang, elegan, dan timeless.",
      highlights: [
        "Geometric & Arched Composition — Perpaduan massa kubikal dengan bukaan pintu melengkung menciptakan karakter arsitektur yang harmonis antara modernitas dan sentuhan klasik.",
        "Warm Neutral Palette — Dominasi warna beige, aksen hitam, dan pencahayaan hangat menghadirkan suasana fasad yang lembut, elegan, dan berkelas.",
        "Coastal Landscape Integration — Integrasi vegetasi tropis dan orientasi bangunan yang menghadap lanskap laut menciptakan pengalaman hunian yang tenang dan menyatu dengan lingkungan pesisir.",
      ],
    },
    {
      id: "sunyi_cafe",
      folder: "project-19",
      name: "Sunyi Cafe",
      category: "Commercial",
      location: "Yogyakarta, DIY.",
      year: "2025",
      statusLabel: "Done",
      area: "± 150 m²",
      image: "assets/images/portfolio/project-19/01.png",
      gallery: [
        "assets/images/portfolio/project-19/01.png",
        "assets/images/portfolio/project-19/02.png",
        "assets/images/portfolio/project-19/03.png",
        "assets/images/portfolio/project-19/04.png",
        "assets/images/portfolio/project-19/05.png",
        "assets/images/portfolio/project-19/06.png",
        "assets/images/portfolio/project-19/07.png",
        "assets/images/portfolio/project-19/08.png",
      ],

      description:
        "Sebuah eksplorasi desain kafe modern dengan pendekatan Contemporary Industrial Architecture, menghadirkan karakter arsitektur monolitik melalui komposisi geometris sederhana, permainan massa solid, serta penggunaan material beton ekspos yang tegas.",
      highlights: [
        "Facade Design – Fasad monolitik dengan bukaan pintu kaca besar sebagai focal point.",
        "Lighting Design – Warm architectural lighting sekitar 2700K–3000K untuk menciptakan suasana hangat dan eksklusif.",
        "Atmosphere – Dramatic blue hour dengan perpaduan cahaya interior yang hangat dan pencahayaan eksterior.",
      ],
    },
    {
      id: "majestic_point",
      folder: "project-20",
      name: "Majestic Point Apartment",
      category: "Residential",
      location: "Tangerang, Banten.",
      year: "2026",
      statusLabel: "Done",
      area: "± 29 m²",
      image: "assets/images/portfolio/project-20/05.png",
      gallery: [
        "assets/images/portfolio/project-20/01.png",
        "assets/images/portfolio/project-20/02.png",
        "assets/images/portfolio/project-20/03.png",
        "assets/images/portfolio/project-20/04.png",
        "assets/images/portfolio/project-20/05.png",
        "assets/images/portfolio/project-20/06.png",
      ],

      description:
        "Design Interior - Majestic Point Apartment.",
      highlights: [
        "Facade Design – Fasad monolitik dengan bukaan pintu kaca besar sebagai focal point.",
        "Lighting Design – Warm architectural lighting sekitar 2700K–3000K untuk menciptakan suasana hangat dan eksklusif.",
        "Atmosphere – Dramatic blue hour dengan perpaduan cahaya interior yang hangat dan pencahayaan eksterior.",
      ],
    },

    {
      id: "tni_project",
      folder: "project-21",
      name: "Japandi House",
      category: "Residential",
      location: "Tangerang, Banten.",
      year: "2026",
      statusLabel: "Done",
      area: "± 120 m²",
      image: "assets/images/portfolio/project-21/01.jpeg",
      gallery: [
        "assets/images/portfolio/project-21/01.jpeg",
        "assets/images/portfolio/project-21/02.jpeg",
        "assets/images/portfolio/project-21/03.jpeg",
        "assets/images/portfolio/project-21/04.jpeg",
        "assets/images/portfolio/project-21/05.jpeg",
        "assets/images/portfolio/project-21/06.jpeg",
        "assets/images/portfolio/project-21/07.jpeg",
        "assets/images/portfolio/project-21/08.jpeg",
        "assets/images/portfolio/project-21/09.jpeg",
        "assets/images/portfolio/project-21/10.jpeg",
        "assets/images/portfolio/project-21/11.jpeg",
        "assets/images/portfolio/project-21/12.jpeg",
        "assets/images/portfolio/project-21/13.jpeg",
        "assets/images/portfolio/project-21/14.jpeg",
        "assets/images/portfolio/project-21/15.jpeg",


      ],

      description:
        "Japandi Style -  Tangerang Banten.",
      highlights: [
        "Facade Design – Fasad monolitik dengan bukaan pintu kaca besar sebagai focal point.",
        "Lighting Design – Warm architectural lighting sekitar 2700K–3000K untuk menciptakan suasana hangat dan eksklusif.",
        "Atmosphere – Dramatic blue hour dengan perpaduan cahaya interior yang hangat dan pencahayaan eksterior.",
      ],
    },

    {
      id: "gsi_project",
      folder: "project-22",
      name: "Max Living Space",
      category: "Residential",
      location: "Tangerang, Banten.",
      year: "2026",
      statusLabel: "Done",
      area: "± 90 m²",
      image: "assets/images/portfolio/project-22/1.jpeg",
      gallery: [
        "assets/images/portfolio/project-22/1.jpeg",
        "assets/images/portfolio/project-22/2.jpeg",
        "assets/images/portfolio/project-22/3.jpeg",
        "assets/images/portfolio/project-22/4.jpeg",
        "assets/images/portfolio/project-22/5.jpeg",
        "assets/images/portfolio/project-22/6.jpeg",
        "assets/images/portfolio/project-22/7.jpeg",
        "assets/images/portfolio/project-22/8.jpeg",
        "assets/images/portfolio/project-22/9.jpeg",
        "assets/images/portfolio/project-22/10.jpeg",
        "assets/images/portfolio/project-22/11.jpeg",
        "assets/images/portfolio/project-22/12.jpeg",
        "assets/images/portfolio/project-22/13.jpeg",
        "assets/images/portfolio/project-22/14.jpeg",
        "assets/images/portfolio/project-22/15.jpeg",
        "assets/images/portfolio/project-22/16.jpeg",
        "assets/images/portfolio/project-22/17.jpeg",
        "assets/images/portfolio/project-22/18.jpeg",
        "assets/images/portfolio/project-22/19.jpeg",
        "assets/images/portfolio/project-22/20.jpeg",
        "assets/images/portfolio/project-22/21.jpeg",
        "assets/images/portfolio/project-22/22.jpeg",
        "assets/images/portfolio/project-22/23.jpeg",



      ],

      description:
        "Dominasi warna netral seperti beige, cream, dan warm white dipadukan dengan aksen kayu natural, elemen metal hitam, serta pencahayaan ambient yang lembut untuk menciptakan atmosfer ruang yang nyaman, elegan, dan timeless.",
      highlights: [
        "Facade Design – Fasad monolitik dengan bukaan pintu kaca besar sebagai focal point.",
        "Lighting Design – Warm architectural lighting sekitar 2700K–3000K untuk menciptakan suasana hangat dan eksklusif.",
        "Atmosphere – Dramatic blue hour dengan perpaduan cahaya interior yang hangat dan pencahayaan eksterior.",
      ],
    },
    {
      id: "soewarna_project",
      folder: "project-23",
      name: "Cendrawasih",
      category: "Commercial",
      location: "Kemang, Bogor.",
      year: "2026",
      statusLabel: "Done",
      area: "± 60 m²",
      image: "assets/images/portfolio/project-23/1.png",
      gallery: [
        "assets/images/portfolio/project-23/1.png",
        "assets/images/portfolio/project-23/2.png",
        "assets/images/portfolio/project-23/3.png",
        "assets/images/portfolio/project-23/4.png",
        "assets/images/portfolio/project-23/5.png",
        "assets/images/portfolio/project-23/6.png",
        "assets/images/portfolio/project-23/7.png",
        "assets/images/portfolio/project-23/8.png",
        "assets/images/portfolio/project-23/9.png",

      ],

      description:
        "Sebuah eksplorasi desain hunian modern dengan pendekatan Modern Tropical Minimalist, menghadirkan keseimbangan antara kesederhanaan geometris, fungsionalitas ruang, dan kehangatan elemen natural. Komposisi massa horizontal dengan permainan bidang bertingkat dan overhang lebar menciptakan karakter fasad yang tegas sekaligus responsif terhadap iklim tropis. Perpaduan warna warm beige, finishing off-white, serta aksen kayu vertikal memberikan sentuhan elegan dan natural pada keseluruhan tampilan bangunan.",
      highlights: [
        "Facade Design – Fasad monolitik dengan bukaan pintu kaca besar sebagai focal point.",
        "Lighting Design – Warm architectural lighting sekitar 2700K–3000K untuk menciptakan suasana hangat dan eksklusif.",
        "Atmosphere – Dramatic blue hour dengan perpaduan cahaya interior yang hangat dan pencahayaan eksterior.",
      ],
    },
    {
      id: "soewarna_project2",
      folder: "project-24",
      name: "Suryadita",
      category: "Commercial",
      location: "Kemang, Bogor.",
      year: "2026",
      statusLabel: "Done",
      area: "± 60 m²",
      image: "assets/images/portfolio/project-24/1.jpeg",
      gallery: [
        "assets/images/portfolio/project-24/1.jpeg",
        "assets/images/portfolio/project-24/2.jpeg",
        "assets/images/portfolio/project-24/3.jpeg",
        "assets/images/portfolio/project-24/4.jpeg",
        "assets/images/portfolio/project-24/5.jpeg",
        "assets/images/portfolio/project-24/6.jpeg",
        "assets/images/portfolio/project-24/7.jpeg",

      ],

      description:
        "Sebuah eksplorasi desain hunian modern dengan pendekatan Modern Tropical Minimalist, menghadirkan keseimbangan antara kesederhanaan geometris, fungsionalitas ruang, dan kehangatan elemen natural. Komposisi massa horizontal dengan permainan bidang bertingkat dan overhang lebar menciptakan karakter fasad yang tegas sekaligus responsif terhadap iklim tropis. Perpaduan warna warm beige, finishing off-white, serta aksen kayu vertikal memberikan sentuhan elegan dan natural pada keseluruhan tampilan bangunan.",
      highlights: [
        "Facade Design – Fasad monolitik dengan bukaan pintu kaca besar sebagai focal point.",
        "Lighting Design – Warm architectural lighting sekitar 2700K–3000K untuk menciptakan suasana hangat dan eksklusif.",
        "Atmosphere – Dramatic blue hour dengan perpaduan cahaya interior yang hangat dan pencahayaan eksterior.",
      ],
    },

    {
      id: "soewarna_project3",
      folder: "project-25",
      name: "Gelatik",
      category: "Commercial",
      location: "Kemang, Bogor.",
      year: "2026",
      statusLabel: "Done",
      area: "± 60 m²",
      image: "assets/images/portfolio/project-25/01.jpeg",
      gallery: [
        "assets/images/portfolio/project-25/01.jpeg",
        "assets/images/portfolio/project-25/02.jpeg",
        "assets/images/portfolio/project-25/03.jpeg",
        "assets/images/portfolio/project-25/04.jpeg",
        "assets/images/portfolio/project-25/05.jpeg",
        "assets/images/portfolio/project-25/06.jpeg",
        "assets/images/portfolio/project-25/07.jpeg",
        "assets/images/portfolio/project-25/08.jpeg",
        "assets/images/portfolio/project-25/09.jpeg",
        "assets/images/portfolio/project-25/10.jpeg",
        "assets/images/portfolio/project-25/11.jpeg",


      ],

      description:
        "Sebuah eksplorasi desain hunian modern dengan pendekatan Modern Tropical Minimalist, menghadirkan keseimbangan antara kesederhanaan geometris, fungsionalitas ruang, dan kehangatan elemen natural. Komposisi massa horizontal dengan permainan bidang bertingkat dan overhang lebar menciptakan karakter fasad yang tegas sekaligus responsif terhadap iklim tropis. Perpaduan warna warm beige, finishing off-white, serta aksen kayu vertikal memberikan sentuhan elegan dan natural pada keseluruhan tampilan bangunan.",
      highlights: [
        "Facade Design – Fasad monolitik dengan bukaan pintu kaca besar sebagai focal point.",
        "Lighting Design – Warm architectural lighting sekitar 2700K–3000K untuk menciptakan suasana hangat dan eksklusif.",
        "Atmosphere – Dramatic blue hour dengan perpaduan cahaya interior yang hangat dan pencahayaan eksterior.",
      ],
    },
    {
      id: "geralda_monica",
      folder: "project-26",
      name: "Serenity Project",
      category: "Renovation",
      location: "Bekasi, Jawa Barat",
      year: "2026",
      statusLabel: "On Going (Build)",
      area: "± 100 m²",
      image: "assets/images/portfolio/project-26/1.jpeg",
      gallery: [
        "assets/images/portfolio/project-26/1.jpeg",
        "assets/images/portfolio/project-26/2.jpeg",
        "assets/images/portfolio/project-26/3.jpeg",
        "assets/images/portfolio/project-26/4.jpeg",
        "assets/images/portfolio/project-26/5.jpeg",
        "assets/images/portfolio/project-26/6.jpeg",
        "assets/images/portfolio/project-26/7.jpeg",
        "assets/images/portfolio/project-26/9.jpeg",
        "assets/images/portfolio/project-26/10.jpeg",
        "assets/images/portfolio/project-26/11.jpeg",
        "assets/images/portfolio/project-26/12.jpeg",
        "assets/images/portfolio/project-26/13.jpeg",
        "assets/images/portfolio/project-26/14.jpeg",
        "assets/images/portfolio/project-26/15.jpeg",
        "assets/images/portfolio/project-26/16.jpeg",
        "assets/images/portfolio/project-26/17.jpeg",
        "assets/images/portfolio/project-26/18.jpeg",
        "assets/images/portfolio/project-26/19.jpeg",
        "assets/images/portfolio/project-26/20.jpeg",
        "assets/images/portfolio/project-26/21.jpeg",
        "assets/images/portfolio/project-26/22.jpeg",
        "assets/images/portfolio/project-26/23.jpeg",
        "assets/images/portfolio/project-26/24.jpeg",
        "assets/images/portfolio/project-26/25.jpeg",


      ],

      description:
        "Sebuah eksplorasi desain hunian modern dengan pendekatan Modern Tropical Contemporary, menghadirkan perpaduan antara komposisi geometris yang tegas, material natural, dan pencahayaan arsitektural yang harmonis.",
      highlights: [
        "Facade Design – Fasad monolitik dengan bukaan pintu kaca besar sebagai focal point.",
        "Lighting Design – Warm architectural lighting sekitar 2700K–3000K untuk menciptakan suasana hangat dan eksklusif.",
        "Atmosphere – Dramatic blue hour dengan perpaduan cahaya interior yang hangat dan pencahayaan eksterior.",
      ],
    },
    {
      id: "de_project",
      folder: "project-27",
      name: "Heritage Project",
      category: "Residential",
      location: "Bekasi, Jawa Barat",
      year: "2026",
      statusLabel: "Done",
      area: "± 72 m²",
      image: "assets/images/portfolio/project-27/1.jpg",
      gallery: [
        "assets/images/portfolio/project-27/1.jpg",
        "assets/images/portfolio/project-27/2.jpg",
        "assets/images/portfolio/project-27/3.jpg",
        "assets/images/portfolio/project-27/4.jpg",
        "assets/images/portfolio/project-27/5.jpg",
        "assets/images/portfolio/project-27/6.jpg",
        "assets/images/portfolio/project-27/7.jpg",
        "assets/images/portfolio/project-27/8.jpg",
        "assets/images/portfolio/project-27/9.jpg",
        "assets/images/portfolio/project-27/10.jpg",
        "assets/images/portfolio/project-27/11.jpg",
        "assets/images/portfolio/project-27/12.jpg",
        "assets/images/portfolio/project-27/13.jpg",
        "assets/images/portfolio/project-27/14.jpg",
        "assets/images/portfolio/project-27/15.jpg",
        "assets/images/portfolio/project-27/16.jpg",
        "assets/images/portfolio/project-27/17.jpg",




      ],

      description:
        "Karakter fasad diperkuat melalui penggunaan jendela lengkung, detail profil geometris, serta permainan proporsi massa yang menciptakan tampilan elegan dan berkarakter. Dominasi warna warm white dan ivory dipadukan dengan aksen gelap untuk menghadirkan kesan eksklusif yang tetap hangat.",
      highlights: [
        "Facade Design – Fasad monolitik dengan bukaan pintu kaca besar sebagai focal point.",
        "Lighting Design – Warm architectural lighting sekitar 2700K–3000K untuk menciptakan suasana hangat dan eksklusif.",
        "Atmosphere – Dramatic blue hour dengan perpaduan cahaya interior yang hangat dan pencahayaan eksterior.",
      ],
    },


  ],

  /**
   * Real On-Site Documentation Photos
   */
  fieldDocumentation: [
    {
      image: "assets/images/field/field-consultation.jpg",
      caption: "Konsultasi Teknis & Review Gambar Bersama Klien",
      tag: "Consultation",
    },
    {
      image: "assets/images/field/field-supervision.jpg",
      caption: "Pengawasan Lapangan & Koordinasi Gambar Kerja",
      tag: "Site Supervision",
    },
    {
      image: "assets/images/field/field-masonry.jpg",
      caption: "Pelaksanaan Pekerjaan Struktur & Pondasi",
      tag: "Execution",
    },
    {
      image: "assets/images/field/field-sitework.jpg",
      caption: "Monitoring Progres & Manajemen Material Harian",
      tag: "Management",
    },
  ],

  /**
   * Brand & Collaboration Partnerships
   * Cukup ganti file assets/images/partners/partner-01.svg s.d. partner-08.svg
   * (atau ubah path ke .png/.webp) dengan logo mitra resmi Anda.
   */
  partnerships: [
    { name: "FORTA", category: "Aluminium Product", logoUrl: "assets/images/partners/partner-01.svg" },
    { name: "ALEXINDO", category: "Aluminium Product", logoUrl: "assets/images/partners/partner-02.svg" },
    { name: "Pan_Pan_Lucky_Star", category: "Door and Window Supllier", logoUrl: "assets/images/partners/partner-03.svg" },
    { name: "Mortar Utama", category: "Chemical Concrete Product", logoUrl: "assets/images/partners/partner-04.svg" },
    { name: "APLUS", category: "Gypsum Product", logoUrl: "assets/images/partners/partner-05.svg" },
    { name: "GreenPowerSL", category: "Battries Australian Company", logoUrl: "assets/images/partners/partner-06.svg" },
    { name: "Soewarna_Park", category: "Commericial Residential", logoUrl: "assets/images/partners/partner-07.svg" },
  ],

  /**
   * 6 Workflow Stages
   */
  workflow: [
    {
      number: "01",
      title: "INITIAL CONSULTATION",
      description: "Diskusi kebutuhan, konsep, lokasi, dan tujuan proyek.",
      detail:
        "Sesi diskusi awal secara online maupun tatap muka untuk memahami gaya hidup, fungsi ruang, referensi visual, serta target waktu dan anggaran proyek Anda.",
    },
    {
      number: "02",
      title: "SITE VISIT & ANALYSIS",
      description: "Survey lapangan, analisis kondisi lokasi, dan identifikasi kebutuhan teknis.",
      detail:
        "Pengukuran akurat, observasi orientasi matahari dan angin, aksesibilitas material, kondisi tanah atau struktur eksisting, serta pemetaan kendala teknis di lapangan.",
    },
    {
      number: "03",
      title: "DESIGN & PLANNING",
      description: "Pengembangan konsep desain, visualisasi, gambar kerja, dan perencanaan anggaran.",
      detail:
        "Pematangan denah, visualisasi 3D, pemilihan material utama, penyusunan gambar kerja teknis (DED), serta estimasi biaya proyek yang rasional dan terukur.",
    },
    {
      number: "04",
      title: "PROPOSAL & AGREEMENT",
      description: "Presentasi penawaran, lingkup pekerjaan, timeline, dan kesepakatan kontrak.",
      detail:
        "Pemaparan rinci mengenai scope of work, spesifikasi material, skema pembayaran (termin / turnkey / cost & fee), serta jadwal pengerjaan sebelum tanda tangan kontrak.",
    },
    {
      number: "05",
      title: "EXECUTION & SUPERVISION",
      description: "Pelaksanaan proyek, koordinasi lapangan, pengawasan kualitas, dan monitoring progres.",
      detail:
        "Eksekusi pekerjaan terkoordinasi dengan inspeksi kualitas berkala, pelaporan dokumentasi mingguan, dan pengelolaan sumber daya yang disiplin serta transparan.",
    },
    {
      number: "06",
      title: "FINAL HANDOVER",
      description: "Pemeriksaan akhir, penyelesaian pekerjaan, dan serah terima proyek.",
      detail:
        "Proses check-list bersama (defect list), uji fungsi sistem MEP dan finishing akhir, hingga serah terima kunci lengkap dengan dokumentasi bangunan.",
    },
  ],

  /**
   * Client Testimonials (honest editable placeholder slots)
   */
  testimonials: [
    {
      isPlaceholder: false,
      clientName: "Dewi Trini",
      projectType: "Residential · Integrated Design & Build",
      location: "Bekasi, Jawa Barat.",
      quote:
        "Proses pengerjaan bersama ARNUSI sangat profesional. Mulai dari tahap desain hingga pembangunan, semuanya dikerjakan dengan detail dan komunikasi yang sangat baik.",
      rating: 5,
      photoUrl: "assets/images/testimoni/dewi_triny.jpg",
    },
    {
      isPlaceholder: false,
      clientName: "Tita Handayu",
      projectType: "Renovation · Contractor & Supervision",
      location: "Gading Serpong, Tangerang",
      quote:
        "Proses pengerjaannya cukup terstruktur, mulai dari konsultasi, konsep desain, 3D visual, sampai gambar kerja. Hasil akhirnya membuat kami lebih percaya diri untuk masuk ke tahap pembangunan.",
      rating: 5,
      photoUrl: "assets/images/testimoni/tita_handayu.jpg",
    },
    {
      isPlaceholder: false,
      clientName: "Vivi Chandiana",
      projectType: "Design & Build",
      location: "Gading Serpong, Tangerang.",
      quote:
        "Bekerja sama dengan ARNUSI dalam proses Design & Build GAMEOPOLY CAFE menjadi pengalaman yang menyenangkan. Mulai dari pengembangan konsep desain hingga proses pembangunan, semuanya dikemas dengan pendekatan yang profesional dan memperhatikan setiap detail. Hasil akhirnya mampu merepresentasikan konsep yang kami inginkan. Terima kasih ARNUSI atas dedikasi dan kerja samanya",
      rating: 5,
      photoUrl: null,
    },
    {
      isPlaceholder: false,
      clientName: "Karteka Wati",
      projectType: "Integrated Design",
      location: "Bandar Lampung",
      quote:
        "Kami terkesan dengan visi desain yang modern dan berkelas. Setiap ruang dirancang dengan pertimbangan fungsi dan estetika yang seimbang. Hasilnya benar benar memuaskan",
      rating: 5,
      photoUrl: "assets/images/testimoni/karteka_wati.jpg",
    },
    {
      isPlaceholder: false,
      clientName: "Sintia Kalisa",
      projectType: "Integrated Design",
      location: "Bandung, Jawa Barat.",
      quote:
        "ARNUSI tidak hanya memberikan desain, tetapi sistem kerja yang rapi dan terstruktur. Proses konstruksi berjalan lancar karena gambar dan perhitungan teknisnya sangat detail.",
      rating: 5,
      photoUrl: "assets/images/testimoni/sintia_kalista.jpg",
    },
    {
      isPlaceholder: false,
      clientName: "Caessaria In",
      projectType: "Integrated Design",
      location: "Jakarta.",
      quote:
        "Desain bagus ga ribet, bisa minta sesuai request! next kedepannya semoga bisa kerjasama lagi!",
      rating: 5,
      photoUrl: "assets/images/testimoni/caesaria_in.jpg",
    },
    {
      isPlaceholder: false,
      clientName: "Audy Marrisa",
      projectType: "Integrated Design",
      location: "Jakarta.",
      quote:
        "Pelayanan arsiteknya ramah, bisa mengerti apa yang kita maksud. walaupun kita susah untuk mendeskripsikannya",
      rating: 5,
      photoUrl: "assets/images/testimoni/audi_marrisa.jpg",
    },
    {
      isPlaceholder: false,
      clientName: "Devi Ratna Sari",
      projectType: "Integrated Design",
      location: "Bekasi, Jawa Barat",
      quote:
        "Hasil akhirnya tidak hanya estetis, tetapi juga fungsional dan proporsional. Ruang yang dihasilkan terasa seimbang dan timeless",
      rating: 5,
      photoUrl: "assets/images/testimoni/devi_ratnasari.jpg",
    },
    {
      isPlaceholder: false,
      clientName: "Maya",
      projectType: "Integrated Design",
      location: "Tangerang, Banten.",
      quote:
        "Saya cukup puas dengan hasil desain interiornya. ARNUSI mampu menerjemahkan referensi yang kami berikan menjadi desain yang lebih rapi, elegan, dan tetap sesuai dengan karakter rumah.",
      rating: 5,
      photoUrl: null,
    },
    {
      isPlaceholder: false,
      clientName: "Gilang Meilinda",
      projectType: "Integrated Design",
      location: "Tangerang, Banten.",
      quote:
        "Saya merasa puas dengan hasil kerja ARNUSI dalam mewujudkan Rumah Impian Saya. Pelayanannya sangat baik, komunikatif, dan responsif selama proses pengerjaan berlangsung. Tim ARNUSI juga mampu memberikan perhatian terhadap detail sehingga hasil akhirnya sesuai dengan harapan kami. Terima kasih atas kerja sama dan pelayanan terbaiknya!",
      rating: 5,
      photoUrl: null,
    },
  ],

  /**
   * Frequently Asked Questions
   */
  faqs: [
    {
      number: "01",
      question:
        "Apakah bisa menggunakan jasa desain saja atau konstruksi saja dengan gambar dari arsitek lain?",
      answer:
        "Tentu bisa. ARNUSI melayani jasa perencanaan desain maupun pelaksanaan konstruksi secara terpisah. Jika Anda sudah memiliki gambar desain dari arsitek atau konsultan lain, kami dapat melakukan review dan evaluasi teknis sebelum pekerjaan konstruksi dimulai.",
    },
    {
      number: "02",
      question: "Apakah ARNUSI melayani proyek di luar Jabodetabek?",
      answer:
        "Ya. ARNUSI terbuka untuk menangani proyek di luar Jabodetabek hingga berbagai wilayah Indonesia. Pelaksanaan proyek akan disesuaikan dengan lokasi, skala pekerjaan, kebutuhan tenaga kerja, serta sistem koordinasi di lapangan.",
    },
    {
      number: "03",
      question: "Apa yang dimaksud dengan sistem Cost and Fee di ARNUSI?",
      answer:
        "Cost and Fee merupakan sistem pembiayaan konstruksi berdasarkan biaya aktual pekerjaan (actual cost) ditambah biaya jasa pengelolaan proyek (management fee) yang disepakati di awal. Sistem ini memberikan transparansi terhadap penggunaan anggaran, pembelian material, upah tenaga kerja, serta pengeluaran selama pembangunan.",
    },
    {
      number: "04",
      question:
        "Bagaimana sistem pembayaran proyek di ARNUSI? Apakah bisa termin atau dicicil?",
      answer:
        "Sistem pembayaran dapat disesuaikan dengan jenis dan lingkup pekerjaan. Untuk proyek konstruksi, pembayaran umumnya menggunakan sistem termin berdasarkan progres pekerjaan. Skema termin atau pembayaran bertahap juga dapat dibicarakan sesuai kesepakatan kontrak dan kondisi proyek.",
    },
    {
      number: "05",
      question: "Bagaimana cara memulai konsultasi dengan ARNUSI?",
      answer:
        "Anda dapat menghubungi tim ARNUSI melalui WhatsApp atau mengisi formulir konsultasi pada website. Tim kami akan menghubungi Anda untuk mendiskusikan kebutuhan dan tahapan awal proyek.",
    },
    {
      number: "06",
      question: "Apakah ARNUSI menyediakan estimasi biaya sebelum proyek dimulai?",
      answer:
        "Ya, ARNUSI menyediakan layanan penyusunan estimasi biaya dan Rencana Anggaran Biaya (RAB) sebelum proyek dimulai. Layanan ini dikenakan biaya tersendiri karena disusun secara detail berdasarkan kebutuhan, spesifikasi, dan lingkup pekerjaan proyek. Melalui RAB yang terstruktur, klien dapat mengetahui rincian estimasi biaya secara transparan, mulai dari kebutuhan material, biaya tenaga kerja, hingga komponen pekerjaan lainnya. Dengan begitu, setiap pengeluaran dapat direncanakan dan dipertanggungjawabkan dengan lebih jelas.",
    },
  ],
};
