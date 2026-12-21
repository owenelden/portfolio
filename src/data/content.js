export const LINKS = {
  github: 'https://github.com/owenelden',
  portfolioRepo: 'https://github.com/owenelden/portfolio-projects',
  linkedin: 'https://www.linkedin.com/in/owen-elden',
};

export const CONTENT = {
  id: {
    metaTitle: 'Owen Elden | Data Analyst',
    skipToContent: 'Lewati ke konten utama',
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      experience: 'Rekam Jejak',
      work: 'Proyek',
      skills: 'Keahlian',
      connect: 'Kontak',
      themeDark: 'Mode gelap',
      themeLight: 'Mode terang',
      menuOpen: 'Buka menu',
      menuClose: 'Tutup menu',
      langLabel: 'Pilih bahasa',
    },
    hero: {
      italicTag: 'Data Analyst',
      bottomLeft: 'DATABASE TECHNOLOGY · BINUS UNIVERSITY',
      bottomRight: 'INCOMING INTERN @ BLIBLI · FEB 2027',
      scrollHint: 'LIHAT PROYEK',
      canvasHint: 'Gerakkan kursor atau geser jari untuk berinteraksi dengan latar belakang',
      pulses: [
        { x: 0.17, y: 0.32, label: '40.060 DATA BOOKING' },
        { x: 0.83, y: 0.3, label: '3.000 ORDER · 5 TABEL' },
        { x: 0.18, y: 0.69, label: '45 STUDI KASUS SQL' },
        { x: 0.82, y: 0.67, label: 'IPK 3.59 / 4.00' },
      ],
    },
    about: {
      titleMain: 'TENTANG',
      titleItalic: 'Saya',
      subtitle: 'Sedikit cerita tentang latar belakang dan cara kerja saya mengolah data mentah jadi keputusan yang jelas.',
      photoAlt: 'Foto profil Owen Elden',
      captionName: 'OWEN ELDEN',
      captionMeta: 'TANGERANG, INDONESIA',
      lead: 'Saya Owen Elden, mahasiswa Computer Science (Database Technology) di BINUS University yang fokus membangun analisis data yang rapi, jujur terhadap anomali, dan mudah dipahami tim bisnis.',
      body: 'Buat saya, kerja data bukan cuma bikin grafik yang kelihatan bagus. Yang lebih penting adalah memastikan definisi metriknya jelas, struktur tabelnya tidak ganda saat di-JOIN, dan data bermasalah tetap ditandai supaya keputusan yang diambil tidak meleset.',
      facts: [
        {
          label: 'FOKUS KERJA',
          value: 'SQL relasional (PostgreSQL), audit kualitas data yang transparan, dan dashboard bisnis di Looker Studio serta Power BI.',
        },
        {
          label: 'LATAR BELAKANG',
          value: 'S1 Computer Science (Database Technology) di BINUS University, IPK 3.59 / 4.00, berbasis di Tangerang.',
        },
        {
          label: 'LANGKAH BERIKUTNYA',
          value: 'Mulai magang 12 bulan sebagai Incoming Data Analyst Intern di Blibli pada Februari 2027 lewat jalur BINUS 3+1.',
        },
      ],
      ctaPrimary: 'Lihat Rekam Jejak',
    },
    experience: {
      titleMain: 'REKAM',
      titleItalic: 'Jejak',
      subtitle: 'Klik tiap baris untuk lihat detail magang, kuliah, dan sertifikasi.',
      items: [
        {
          id: 'blibli',
          org: 'BLIBLI',
          role: 'Incoming Data Analyst Intern (12 Bulan)',
          period: 'FEB 2027',
          points: [
            'Diterima magang 1 tahun penuh (Feb 2027 hingga Jan 2028) lewat jalur BINUS 3+1 Company Internship.',
            'Lolos seluruh test case SQL HackerRank, lanjut interview teknis dan studi kasus metrik.',
          ],
        },
        {
          id: 'binus',
          org: 'BINUS UNIVERSITY',
          role: 'S1 Computer Science (Database Technology)',
          period: '2024 - SEKARANG',
          points: [
            'IPK 3.59 / 4.00 (Semester 1 hingga 4), berbasis di Tangerang.',
            'Mata kuliah relevan: Database Technology, Data Analytics, Data Engineering, Data Visualization, Big Data Processing, dan Data Mining.',
          ],
        },
        {
          id: 'hackerrank',
          org: 'HACKERRANK',
          role: 'SQL (Basic) Skill Certification',
          period: 'NOV 2026',
          points: [
            'Lulus tes sertifikasi SQL untuk query relasional, agregasi, dan filtering data.',
          ],
        },
        {
          id: 'ngulik',
          org: 'NGULIK DATA',
          role: 'SQL Track (5 Kursus) & Excel Track (4 Kursus)',
          period: 'OKT - NOV 2026',
          points: [
            'SQL Track: SQL 101, Conditional Logic, JOIN, Subquery & CTE, serta Window Function.',
            'Excel Track: Excel 101, IF Formulas, Lookup (VLOOKUP, XLOOKUP, INDEX MATCH), dan Data Summary (SUMIFS & COUNTIFS).',
          ],
        },
        {
          id: 'fcc',
          org: 'FREECODECAMP',
          role: 'Relational Database V8 Certification',
          period: 'SEP 2026',
          points: [
            'Menyelesaikan praktik PostgreSQL, desain skema relasional, dan scripting terminal.',
          ],
        },
      ],
    },
    work: {
      titleMain: 'PROYEK',
      titleItalic: 'Pilihan',
      subtitle: 'Pilih proyek di bawah untuk lihat data asli, temuan utama, dan pola query SQL-nya.',
      inspectBtn: 'Lihat Detail Audit',
      repoBtn: 'Buka GitHub',
      projects: [
        {
          id: 'resort',
          num: '01',
          shortName: 'Resort Booking',
          title: 'Resort Booking Cancellation Analysis',
          year: 'NOV 2026',
          stack: 'Google Sheets · Looker Studio',
          heroStat: '68,6%',
          heroStatLabel: 'potensi kerugian pembatalan berasal dari Online TA (dari 40.060 booking)',
          summary:
            'Audit 40.060 data reservasi hotel resort tanpa menghapus baris anomali begitu saja. Sebanyak 568 data harga bermasalah ditandai agar tetap terlacak, lalu dirangkum ke dashboard Looker Studio satu halaman.',
          tabs: [
            {
              id: 'leadtime',
              label: 'Lead Time',
              headline: 'Booking 180+ hari sebelumnya batal 6x lebih sering dibanding last-minute',
              note: 'Audit 40.060 data booking hotel resort di Google Sheets.',
              bars: [
                { label: 'Pesan 180+ hari sebelumnya', value: 41.6, display: '41,6%', highlight: true },
                { label: 'Pesan mendadak (last-minute)', value: 6.5, display: '6,5%', highlight: false },
              ],
            },
            {
              id: 'channel',
              label: 'Kerugian Channel',
              headline: 'Online TA menyumbang 68,6% potensi kerugian akibat pembatalan',
              note: 'Segmen Groups punya tingkat batal paling tinggi, tapi total kerugian nominalnya lebih kecil.',
              bars: [
                { label: 'Online TA', value: 68.6, display: '68,6%', highlight: true },
                { label: 'Gabungan segmen lainnya', value: 31.4, display: '31,4%', highlight: false },
              ],
            },
            {
              id: 'yoy',
              label: '2016 vs 2017',
              headline: 'Kenaikan batal di 2017 dipicu perubahan perilaku (+2,7 poin), bukan perubahan segmen',
              note: 'Pecahan kenaikan tingkat pembatalan tahunan dalam poin persentase.',
              bars: [
                { label: 'Perubahan perilaku tamu', value: 87, display: '+2,7 poin', highlight: true },
                { label: 'Efek komposisi segmen', value: 13, display: '+0,4 poin', highlight: false },
              ],
            },
          ],
          details: {
            problem:
              'Tingkat pembatalan hotel resort cukup tinggi. Manajemen perlu tahu channel mana yang menyebabkan kerugian paling besar, sekaligus memisahkan perubahan perilaku tamu dari perubahan komposisi segmen di 2016 vs 2017.',
            cleaning: [
              'Mengecek 40.060 baris reservasi dan mencatat setiap langkah data cleaning.',
              'Menandai 568 harga tidak valid sebagai flag tanpa menghapus barisnya supaya tetap bisa diaudit.',
              'Memastikan label "Non Refund" berarti pembayaran penuh di muka (prepayment), serta mencatat booking 0 malam (day-use).',
            ],
            findings: [
              'Booking 180+ hari sebelumnya batal 41,6%, jauh di atas last-minute yang hanya 6,5%.',
              'Online TA menyumbang 68,6% potensi kerugian revenue akibat pembatalan.',
              'Kenaikan pembatalan 2016 ke 2017 dominan berasal dari perubahan perilaku (+2,7 poin) dibanding efek segmen (+0,4 poin).',
            ],
            action:
              'Fokuskan aturan prepayment di channel Online TA dan pemesanan 180+ hari sebelumnya, sambil tetap memantau conversion rate supaya tidak ikut turun.',
          },
        },
        {
          id: 'gayanara',
          num: '02',
          shortName: 'Gayanara Sales',
          title: 'Gayanara Sales Analysis',
          year: 'OKT 2026',
          stack: 'PostgreSQL · Power BI · Excel',
          heroStat: '358 / 800',
          heroStatLabel: 'customer tercatat punya tanggal order sebelum registrasi (dari 3.000 order)',
          summary:
            'Analisis database e-commerce 5 tabel di PostgreSQL (CTE & window function) dan dashboard Power BI satu halaman. Nilai belanja order promo hampir sama dengan non-promo, indikasi promo berisiko menggerus order organik.',
          tabs: [
            {
              id: 'audit',
              label: 'Temuan Anomali',
              headline: '44,8% customer tercatat punya order sebelum tanggal registrasi',
              note: 'Selain itu, 14 label kategori yang tidak seragam dirapikan jadi 6 kategori bersih.',
              bars: [
                { label: 'Urutan tanggal normal (442)', value: 55.25, display: '442 (55,3%)', highlight: false },
                { label: 'Order sebelum registrasi (358)', value: 44.75, display: '358 (44,8%)', highlight: true },
              ],
            },
            {
              id: 'sql',
              label: 'Query PostgreSQL',
              headline: 'Hitung diskon % dan return rate per kurir dengan pembagi yang tepat',
              note: 'Return rate tiap kurir dibagi total seluruh order yang ditangani kurir tersebut.',
              code: `WITH order_clean AS (
  SELECT
    order_id,
    courier_id,
    status,
    discount / NULLIF(total + discount, 0) AS discount_pct
  FROM orders
)
SELECT
  courier_id,
  COUNT(*) FILTER (WHERE status = 'returned')::numeric
    / NULLIF(COUNT(*), 0) AS return_rate
FROM order_clean
GROUP BY courier_id
ORDER BY return_rate DESC;`,
            },
          ],
          details: {
            problem:
              'Menjawab 4 pertanyaan bisnis dari dataset 5 tabel (3.000 order, 800 customer): tren penjualan, performa kategori dan brand, efektivitas promo, serta tingkat retur tiap kurir.',
            cleaning: [
              'Merapikan 14 variasi penulisan kategori menjadi 6 kategori standar di PostgreSQL.',
              'Menandai 358 dari 800 customer yang tanggal order-nya mendahului tanggal registrasi sebagai temuan kualitas data.',
              'Menghitung persentase diskon dari harga sebelum diskon: discount / (total + discount).',
            ],
            findings: [
              'Nilai belanja order promo hampir sama dengan non-promo, menunjukkan promo berisiko menggerus transaksi organik.',
              'Return rate kurir dihitung terhadap total order masing-masing kurir agar perbandingannya adil.',
              'Pengecekan join fan-out memastikan total transaksi tidak berlipat ganda saat digabung dengan tabel item.',
            ],
            action:
              'Jalankan eksperimen holdout untuk mengukur order tambahan murni dari promo, dan evaluasi kurir dengan tingkat retur tertinggi.',
          },
        },
        {
          id: 'sqlcases',
          num: '03',
          shortName: '45 Studi Kasus SQL',
          title: '4 Studi Kasus SQL Bisnis',
          year: 'SEP - OKT 2026',
          stack: 'SQL · PostgreSQL · Validasi Grain',
          heroStat: '45 SOAL',
          heroStatLabel: 'lintas 4 domain: Hospital, E-Learning, Marketplace, dan SaaS',
          summary:
            'Kumpulan 45 soal analisis SQL dari 4 domain bisnis dengan fokus ketelitian query: mencegah join fan-out, grouping berbasis ID unik, window function top-N per grup, dan anti-join aman NULL.',
          tabs: [
            {
              id: 'marketplace',
              label: 'Marketplace',
              headline: 'Mencegah total transaksi berlipat ganda akibat join fan-out',
              note: 'Agregasi tabel item lebih dulu sebelum join 1-to-many dan bedakan SUM(quantity) vs COUNT(*).',
              code: `-- Agregasi item dulu sebelum join ke orders (anti fan-out)
WITH item_totals AS (
  SELECT order_id, SUM(quantity) AS total_units
  FROM order_items
  GROUP BY order_id
)
SELECT o.order_id, o.net_amount, i.total_units
FROM orders o
JOIN item_totals i ON i.order_id = o.order_id;`,
            },
            {
              id: 'elearning',
              label: 'E-Learning',
              headline: 'Ranking Top-N per kategori pakai Window Function',
              note: 'Memakai RANK() / ROW_NUMBER() OVER (PARTITION BY ...) daripada LIMIT global.',
              code: `WITH ranked_courses AS (
  SELECT
    category,
    course_id,
    completion_rate,
    RANK() OVER (
      PARTITION BY category
      ORDER BY completion_rate DESC
    ) AS rnk
  FROM course_metrics
)
SELECT * FROM ranked_courses WHERE rnk <= 3;`,
            },
            {
              id: 'hospital',
              label: 'Hospital & SaaS',
              headline: 'Filter status konsisten, anti-join aman NULL, dan grouping berbasis ID',
              note: 'Menghindari jebakan NOT IN saat ada NULL dan penggabungan nama yang kebetulan sama.',
              code: `-- Anti-join aman terhadap NULL (LEFT JOIN ... WHERE IS NULL)
SELECT c.customer_id, c.customer_name
FROM customers c
LEFT JOIN subscriptions s
  ON s.customer_id = c.customer_id
  AND s.status = 'active'
WHERE s.customer_id IS NULL;`,
            },
          ],
          details: {
            problem:
              'Melatih ketelitian menulis query SQL siap pakai untuk 45 skenario bisnis di domain Hospital, E-Learning, Marketplace, dan SaaS.',
            cleaning: [
              'Selalu memakai GROUP BY pada ID unik supaya nama yang sama tidak tercampur.',
              'Memakai LEFT JOIN / NOT EXISTS untuk anti-join agar hasil tidak meleset saat ada nilai NULL.',
            ],
            findings: [
              'Kesalahan angka di SQL paling sering muncul karena join fan-out dan pembagi rasio yang keliru.',
              'Struktur CTE membuat logika bertahap jauh lebih enak dibaca dan dicek ulang.',
            ],
            action:
              'Seluruh 45 query lengkap dengan penjelasannya tersedia di GitHub.',
          },
        },
      ],
    },
    skills: {
      titleMain: 'PETA',
      titleItalic: 'Keahlian',
      subtitle: 'Arahkan kursor atau klik salah satu skill untuk lihat penggunaannya di proyek asli.',
      categories: [
        { id: 'all', label: 'Semua' },
        { id: 'sql', label: 'SQL & Database' },
        { id: 'bi', label: 'BI & Spreadsheet' },
        { id: 'analytics', label: 'Analisis & Metrik' },
      ],
      selectedLabel: 'DIPAKAI DI PROYEK',
      nodes: [
        { id: 'sql', label: 'SQL', cat: 'sql', proof: 'Dipakai di proyek Gayanara, 45 studi kasus bisnis, dan lolos seluruh test case HackerRank SQL.' },
        { id: 'postgres', label: 'PostgreSQL', cat: 'sql', proof: 'Database utama di proyek Gayanara (5 tabel, 3.000 order) serta sertifikasi Relational Database V8.' },
        { id: 'cte', label: 'CTE & Window', cat: 'sql', proof: 'ROW_NUMBER, RANK, LAG, moving average, dan query bertahap di proyek Gayanara & E-Learning.' },
        { id: 'schema', label: 'Schema & Grain', cat: 'sql', proof: 'Peminatan Database Technology BINUS; cek join fan-out dan relasi 5 tabel.' },
        { id: 'powerbi', label: 'Power BI', cat: 'bi', proof: 'Dashboard satu halaman Gayanara Sales Analysis dengan alur temuan utama, bukti, dan rekomendasi.' },
        { id: 'looker', label: 'Looker Studio', cat: 'bi', proof: 'Dashboard satu halaman Resort Booking (40.060 baris) yang menyorot 68,6% potensi kerugian Online TA.' },
        { id: 'excel', label: 'Excel', cat: 'bi', proof: 'Menyelesaikan Ngulik Data Excel Track (4 kursus): IF, VLOOKUP/XLOOKUP, INDEX MATCH, SUMIFS/COUNTIFS.' },
        { id: 'sheets', label: 'Google Sheets', cat: 'bi', proof: 'Audit data dan pivot table 40.060 booking pada proyek Resort Booking Cancellation Analysis.' },
        { id: 'cleaning', label: 'Data Cleaning', cat: 'analytics', proof: 'Menandai 568 harga bermasalah (Resort) dan 358 anomali registrasi (Gayanara) tanpa hapus diam-diam.' },
        { id: 'funnel', label: 'Funnel & Guardrail', cat: 'analytics', proof: 'Analisis konversi funnel, on-time rate, distribusi p90, dan metrik guardrail operasional.' },
        { id: 'abtest', label: 'Holdout & A/B Test', cat: 'analytics', proof: 'Rekomendasi uji holdout untuk mengukur efektivitas promo murni di proyek Gayanara.' },
        { id: 'viz', label: 'Data Storytelling', cat: 'analytics', proof: 'Warna netral dengan satu highlight utama, bar terurut, baseline nol, dan rasio berpasangan jumlah absolut.' },
      ],
    },
    drawer: {
      close: 'Tutup',
      problemTitle: 'Latar Belakang',
      cleaningTitle: 'Audit & Data Cleaning',
      findingsTitle: 'Temuan Utama',
      actionTitle: 'Rekomendasi',
      repoCta: 'Buka Repository GitHub',
    },
    footer: {
      titleMain: 'HUBUNGI',
      titleItalic: 'Saya',
      sub: 'Semua kode SQL, catatan cleaning data, dan proyek portofolio bisa dilihat di GitHub. Untuk ngobrol langsung, bisa lewat LinkedIn.',
      links: [
        { label: 'GITHUB', sub: 'github.com/owenelden', href: LINKS.github },
        { label: 'LINKEDIN', sub: 'linkedin.com/in/owen-elden', href: LINKS.linkedin },
        { label: 'PORTFOLIO REPO', sub: 'portfolio-projects (SQL & BI)', href: LINKS.portfolioRepo },
      ],
      backToTop: 'Ke Atas',
      credit: 'OWEN ELDEN · 2026 · SELURUH ANGKA BERASAL DARI PROYEK ASLI',
    },
  },

  en: {
    metaTitle: 'Owen Elden | Data Analyst',
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      about: 'About',
      experience: 'Track Record',
      work: 'Work',
      skills: 'Skills',
      connect: 'Contact',
      themeDark: 'Dark mode',
      themeLight: 'Light mode',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      langLabel: 'Select language',
    },
    hero: {
      italicTag: 'Data Analyst',
      bottomLeft: 'DATABASE TECHNOLOGY · BINUS UNIVERSITY',
      bottomRight: 'INCOMING INTERN @ BLIBLI · FEB 2027',
      scrollHint: 'VIEW PROJECTS',
      canvasHint: 'Move your cursor or drag your finger to interact with the background',
      pulses: [
        { x: 0.17, y: 0.32, label: '40,060 BOOKINGS AUDITED' },
        { x: 0.83, y: 0.3, label: '3,000 ORDERS · 5 TABLES' },
        { x: 0.18, y: 0.69, label: '45 SQL CASE STUDIES' },
        { x: 0.82, y: 0.67, label: 'GPA 3.59 / 4.00' },
      ],
    },
    about: {
      titleMain: 'ABOUT',
      titleItalic: 'Me',
      subtitle: 'A quick look at who I am and how I turn raw tables into clear business decisions.',
      photoAlt: 'Portrait of Owen Elden',
      captionName: 'OWEN ELDEN',
      captionMeta: 'TANGERANG, INDONESIA',
      lead: 'I am Owen Elden, a Computer Science (Database Technology) undergraduate at BINUS University focused on clean, transparent, decision-ready data analysis.',
      body: 'To me, good analytics is never just about making charts look busy. It starts with verifying table grain before joining, flagging anomalies openly instead of silently deleting rows, and pairing ratios with real absolute volume.',
      facts: [
        {
          label: 'CORE FOCUS',
          value: 'Relational SQL (PostgreSQL), transparent data quality auditing, and concise BI dashboards in Looker Studio and Power BI.',
        },
        {
          label: 'BACKGROUND',
          value: 'B.Sc. Computer Science (Database Technology) at BINUS University, 3.59 / 4.00 GPA, based in Tangerang.',
        },
        {
          label: 'UP NEXT',
          value: 'Joining Blibli as an Incoming Data Analyst Intern for a full 12-month term starting February 2027 via BINUS 3+1.',
        },
      ],
      ctaPrimary: 'View Track Record',
    },
    experience: {
      titleMain: 'TRACK',
      titleItalic: 'Record',
      subtitle: 'Click any row to view internship, education, and certification details.',
      items: [
        {
          id: 'blibli',
          org: 'BLIBLI',
          role: 'Incoming Data Analyst Intern (12 Months)',
          period: 'FEB 2027',
          points: [
            'Accepted for a full 12-month internship (Feb 2027 to Jan 2028) via the BINUS 3+1 Company Internship track.',
            'Passed all HackerRank SQL test cases, followed by technical live-coding and metrics case interviews.',
          ],
        },
        {
          id: 'binus',
          org: 'BINUS UNIVERSITY',
          role: 'B.Sc. Computer Science (Database Technology)',
          period: '2024 - PRESENT',
          points: [
            'GPA 3.59 / 4.00 (Semesters 1 to 4), based in Tangerang, Indonesia.',
            'Relevant coursework: Database Technology, Data Analytics, Data Engineering, Data Visualization, Big Data Processing, and Data Mining.',
          ],
        },
        {
          id: 'hackerrank',
          org: 'HACKERRANK',
          role: 'SQL (Basic) Skill Certification',
          period: 'NOV 2026',
          points: [
            'Verified SQL certification covering relational queries, aggregations, and filtering.',
          ],
        },
        {
          id: 'ngulik',
          org: 'NGULIK DATA',
          role: 'SQL Track (5 Courses) & Excel Track (4 Courses)',
          period: 'OCT - NOV 2026',
          points: [
            'SQL Track: SQL 101, Conditional Logic, JOIN, Subquery & CTE, and Window Functions.',
            'Excel Track: Excel 101, IF Formulas, Lookup (VLOOKUP, XLOOKUP, INDEX MATCH), and Data Summary (SUMIFS & COUNTIFS).',
          ],
        },
        {
          id: 'fcc',
          org: 'FREECODECAMP',
          role: 'Relational Database V8 Certification',
          period: 'SEP 2026',
          points: [
            'Completed PostgreSQL database design, relational schema modeling, and CLI scripting projects.',
          ],
        },
      ],
    },
    work: {
      titleMain: 'SELECTED',
      titleItalic: 'Work',
      subtitle: 'Pick a project below to inspect real numbers, cleaning notes, and SQL query patterns.',
      inspectBtn: 'Read Full Audit',
      repoBtn: 'Open GitHub',
      projects: [
        {
          id: 'resort',
          num: '01',
          shortName: 'Resort Booking',
          title: 'Resort Booking Cancellation Analysis',
          year: 'NOV 2026',
          stack: 'Google Sheets · Looker Studio',
          heroStat: '68.6%',
          heroStatLabel: 'of potential lost revenue came from Online TA (across 40,060 bookings)',
          summary:
            'Audited 40,060 real resort hotel bookings without silently dropping edge cases. Flagged 568 invalid prices and built a one-page Looker Studio dashboard.',
          tabs: [
            {
              id: 'leadtime',
              label: 'Lead Time',
              headline: 'Bookings 180+ days ahead cancelled over 6x more often than last-minute ones',
              note: 'Audit of 40,060 resort hotel bookings in Google Sheets.',
              bars: [
                { label: 'Booked 180+ days ahead', value: 41.6, display: '41.6%', highlight: true },
                { label: 'Last-minute bookings', value: 6.5, display: '6.5%', highlight: false },
              ],
            },
            {
              id: 'channel',
              label: 'Lost Revenue',
              headline: 'Online TA accounted for 68.6% of potential revenue lost to cancellations',
              note: 'Groups had the highest cancel rate, yet Online TA drove the largest nominal revenue loss.',
              bars: [
                { label: 'Online TA', value: 68.6, display: '68.6%', highlight: true },
                { label: 'All other segments combined', value: 31.4, display: '31.4%', highlight: false },
              ],
            },
            {
              id: 'yoy',
              label: '2016 vs 2017',
              headline: '2017 cancellation growth came from behavior shift (+2.7 pp), not segment mix',
              note: 'Annual cancellation rate shift decomposed in percentage points.',
              bars: [
                { label: 'Behavioral shift within segments', value: 87, display: '+2.7 pp', highlight: true },
                { label: 'Segment mix effect', value: 13, display: '+0.4 pp', highlight: false },
              ],
            },
          ],
          details: {
            problem:
              'A resort hotel faced elevated cancellations. Management needed to identify which channel drove the highest nominal revenue loss and separate behavioral changes from segment mix shifts between 2016 and 2017.',
            cleaning: [
              'Audited 40,060 booking rows and documented every cleaning decision.',
              'Flagged 568 invalid price records instead of silently deleting rows to keep an audit trail.',
              'Verified that "Non Refund" meant full upfront prepayment rather than a deposit, and noted 0-night day-use stays.',
            ],
            findings: [
              'Bookings made 180+ days ahead cancelled at 41.6% vs 6.5% for last-minute bookings.',
              'Online TA accounted for 68.6% of potential lost revenue from cancellations.',
              'The 2016 to 2017 rise was mostly behavioral (+2.7 pp) vs segment composition (+0.4 pp).',
            ],
            action:
              'Focus prepayment policy adjustments on Online TA and 180+ day lead windows while monitoring booking conversion as a guardrail.',
          },
        },
        {
          id: 'gayanara',
          num: '02',
          shortName: 'Gayanara Sales',
          title: 'Gayanara Sales Analysis',
          year: 'OCT 2026',
          stack: 'PostgreSQL · Power BI · Excel',
          heroStat: '358 / 800',
          heroStatLabel: 'customers had order dates recorded before registration (across 3,000 orders)',
          summary:
            'Analyzed a 5-table fashion e-commerce database in PostgreSQL using CTEs and window functions, then built a one-page Power BI dashboard highlighting promo cannibalization risk.',
          tabs: [
            {
              id: 'audit',
              label: 'Anomaly Audit',
              headline: '44.8% of customers had orders dated before their registration timestamp',
              note: '14 inconsistent category labels were also standardized into 6 clean categories.',
              bars: [
                { label: 'Valid registration timeline (442)', value: 55.25, display: '442 (55.3%)', highlight: false },
                { label: 'Order before registration (358)', value: 44.75, display: '358 (44.8%)', highlight: true },
              ],
            },
            {
              id: 'sql',
              label: 'PostgreSQL Pattern',
              headline: 'Standardized discount % and courier return rate with verified denominators',
              note: 'Courier return rate divides returned orders by all orders handled by that courier.',
              code: `WITH order_clean AS (
  SELECT
    order_id,
    courier_id,
    status,
    discount / NULLIF(total + discount, 0) AS discount_pct
  FROM orders
)
SELECT
  courier_id,
  COUNT(*) FILTER (WHERE status = 'returned')::numeric
    / NULLIF(COUNT(*), 0) AS return_rate
FROM order_clean
GROUP BY courier_id
ORDER BY return_rate DESC;`,
            },
          ],
          details: {
            problem:
              'Answer four business questions across 5 relational tables (3,000 orders, 800 customers): revenue trend, category and brand performance, promo effectiveness, and courier return rates.',
            cleaning: [
              'Standardized 14 inconsistent category labels into 6 categories in PostgreSQL.',
              'Flagged 358 of 800 customers with orders predating registration for pipeline audit.',
              'Calculated true discount % against pre-discount total: discount / (total + discount).',
            ],
            findings: [
              'Promo orders had nearly identical basket value to non-promo orders, indicating possible cannibalization.',
              'Courier return rate divided by each courier total volume ensured fair performance ranking.',
              'Explicit fan-out verification prevented duplicated order totals when joining line items.',
            ],
            action:
              'Run a holdout promo experiment to measure true incremental orders and audit high-return couriers.',
          },
        },
        {
          id: 'sqlcases',
          num: '03',
          shortName: '45 SQL Cases',
          title: '4 Business SQL Case Studies',
          year: 'SEP - OCT 2026',
          stack: 'SQL · PostgreSQL · Grain Checks',
          heroStat: '45 QUERIES',
          heroStatLabel: 'across 4 domains: Hospital, E-Learning, Marketplace, and SaaS',
          summary:
            'Course-based SQL practice across four business schemas focused on join fan-out prevention, unique-ID grouping, window functions for top-N per group, and NULL-safe anti-joins.',
          tabs: [
            {
              id: 'marketplace',
              label: 'Marketplace',
              headline: 'Keeping multi-table order aggregations free from join fan-out',
              note: 'Pre-aggregating 1-to-many item rows and distinguishing SUM(quantity) vs COUNT(*).',
              code: `-- Pre-aggregate items before joining orders (prevents fan-out)
WITH item_totals AS (
  SELECT order_id, SUM(quantity) AS total_units
  FROM order_items
  GROUP BY order_id
)
SELECT o.order_id, o.net_amount, i.total_units
FROM orders o
JOIN item_totals i ON i.order_id = o.order_id;`,
            },
            {
              id: 'elearning',
              label: 'E-Learning',
              headline: 'Top-N per category using Window Functions instead of global LIMIT',
              note: 'RANK() / ROW_NUMBER() OVER (PARTITION BY ...) preserves per-group winners.',
              code: `WITH ranked_courses AS (
  SELECT
    category,
    course_id,
    completion_rate,
    RANK() OVER (
      PARTITION BY category
      ORDER BY completion_rate DESC
    ) AS rnk
  FROM course_metrics
)
SELECT * FROM ranked_courses WHERE rnk <= 3;`,
            },
            {
              id: 'hospital',
              label: 'Hospital & SaaS',
              headline: 'NULL-safe anti-joins, status filters, and unique-ID grouping',
              note: 'Avoids NOT IN traps when NULLs exist and prevents duplicate-name collisions.',
              code: `-- NULL-safe anti-join (LEFT JOIN ... WHERE IS NULL)
SELECT c.customer_id, c.customer_name
FROM customers c
LEFT JOIN subscriptions s
  ON s.customer_id = c.customer_id
  AND s.status = 'active'
WHERE s.customer_id IS NULL;`,
            },
          ],
          details: {
            problem:
              'Build production SQL accuracy across 45 business-style questions spanning Hospital, E-Learning, Marketplace, and SaaS schemas.',
            cleaning: [
              'Always group by unique primary keys to avoid merging duplicate entity names.',
              'Handle NULL values cleanly using LEFT JOIN / NOT EXISTS instead of unsafe NOT IN subqueries.',
            ],
            findings: [
              'Most subtle SQL reporting errors come from silent join fan-out and mismatched ratio denominators.',
              'Structured CTEs make complex multi-step business logic auditable for teammates.',
            ],
            action:
              'All 45 documented SQL solutions are published on GitHub for transparent review.',
          },
        },
      ],
    },
    skills: {
      titleMain: 'SKILL',
      titleItalic: 'Constellation',
      subtitle: 'Hover or click any skill to see where it was applied in real projects.',
      categories: [
        { id: 'all', label: 'All' },
        { id: 'sql', label: 'SQL & Database' },
        { id: 'bi', label: 'BI & Sheets' },
        { id: 'analytics', label: 'Analytics' },
      ],
      selectedLabel: 'USED IN PROJECTS',
      nodes: [
        { id: 'sql', label: 'SQL', cat: 'sql', proof: 'Core strength across Gayanara, 45 SQL case studies, and all passed HackerRank SQL test cases.' },
        { id: 'postgres', label: 'PostgreSQL', cat: 'sql', proof: 'Primary engine for Gayanara (5 tables, 3,000 orders) and freeCodeCamp Relational Database V8.' },
        { id: 'cte', label: 'CTE & Window', cat: 'sql', proof: 'ROW_NUMBER, RANK, LAG, moving averages, and multi-stage CTE pipelines across projects.' },
        { id: 'schema', label: 'Schema & Grain', cat: 'sql', proof: 'BINUS Database Technology specialization; join fan-out audits and 5-table relational checks.' },
        { id: 'powerbi', label: 'Power BI', cat: 'bi', proof: 'One-page Gayanara Sales Analysis dashboard following headline, evidence, and action flow.' },
        { id: 'looker', label: 'Looker Studio', cat: 'bi', proof: 'One-page Resort Booking dashboard (40,060 rows) surfacing 68.6% Online TA revenue loss.' },
        { id: 'excel', label: 'Excel', cat: 'bi', proof: 'Ngulik Data Excel Track (4 courses): IF, VLOOKUP/XLOOKUP, INDEX MATCH, SUMIFS/COUNTIFS.' },
        { id: 'sheets', label: 'Google Sheets', cat: 'bi', proof: 'Full cleaning audit and pivot analysis of 40,060 hotel bookings in Resort Booking project.' },
        { id: 'cleaning', label: 'Data Cleaning', cat: 'analytics', proof: 'Flagged 568 invalid prices (Resort) and 358 pre-registration orders (Gayanara) transparently.' },
        { id: 'funnel', label: 'Funnel & Guardrail', cat: 'analytics', proof: 'Conversion funnels, on-time rate, p90 latency distribution, and operational guardrail metrics.' },
        { id: 'abtest', label: 'Holdout & A/B Test', cat: 'analytics', proof: 'Recommended holdout testing to isolate incremental promo orders in Gayanara.' },
        { id: 'viz', label: 'Data Storytelling', cat: 'analytics', proof: 'Neutral palette + single highlight color, sorted zero-baseline bars, rates paired with volume.' },
      ],
    },
    drawer: {
      close: 'Close',
      problemTitle: 'Background',
      cleaningTitle: 'Audit & Data Cleaning',
      findingsTitle: 'Key Findings',
      actionTitle: 'Recommendation',
      repoCta: 'Open GitHub Repository',
    },
    footer: {
      titleMain: 'GET IN',
      titleItalic: 'Touch',
      sub: 'All SQL code, cleaning notes, and portfolio projects are public on GitHub. For direct messages, reach out on LinkedIn.',
      links: [
        { label: 'GITHUB', sub: 'github.com/owenelden', href: LINKS.github },
        { label: 'LINKEDIN', sub: 'linkedin.com/in/owen-elden', href: LINKS.linkedin },
        { label: 'PORTFOLIO REPO', sub: 'portfolio-projects (SQL & BI)', href: LINKS.portfolioRepo },
      ],
      backToTop: 'Back to Top',
      credit: 'OWEN ELDEN · 2026 · ALL NUMBERS FROM REAL PROJECTS',
    },
  },

  cn: {
    metaTitle: 'Owen Elden | 数据分析师',
    skipToContent: '跳至主要内容',
    nav: {
      home: '首页',
      about: '关于我',
      experience: '经历',
      work: '项目',
      skills: '技能',
      connect: '联系',
      themeDark: '深色模式',
      themeLight: '浅色模式',
      menuOpen: '打开菜单',
      menuClose: '关闭菜单',
      langLabel: '选择语言',
    },
    hero: {
      italicTag: '数据分析师',
      bottomLeft: '数据库技术 · BINUS 大学',
      bottomRight: 'BLIBLI 数据分析实习生 · 2027年2月入职',
      scrollHint: '查看项目',
      canvasHint: '移动光标或滑动手指与背景互动',
      pulses: [
        { x: 0.17, y: 0.32, label: '40,060 条预订核查' },
        { x: 0.83, y: 0.3, label: '3,000 笔订单 · 5 张表' },
        { x: 0.18, y: 0.69, label: '45 道 SQL 业务案例' },
        { x: 0.82, y: 0.67, label: 'GPA 3.59 / 4.00' },
      ],
    },
    about: {
      titleMain: '关于',
      titleItalic: '我',
      subtitle: '简单介绍一下我的背景，以及我将原始数据转化为清晰业务结论的工作方式。',
      photoAlt: 'Owen Elden 个人肖像',
      captionName: 'OWEN ELDEN',
      captionMeta: '印度尼西亚 · 唐格朗',
      lead: '我是 Owen Elden，现就读于 BINUS 大学计算机科学本科（数据库技术方向），专注于严谨、透明且能直接辅助业务决策的数据分析。',
      body: '对我而言，数据分析不只是把图表做漂亮，更重要的是先确认表粒度避免关联膨胀，对异常记录做清晰标记而非静默删除，并让每一个比率结论都有真实体量支撑。',
      facts: [
        {
          label: '核心方向',
          value: '关系型 SQL（PostgreSQL）、透明的数据质量核查，以及 Looker Studio 与 Power BI 业务可视化看板。',
        },
        {
          label: '教育背景',
          value: 'BINUS 大学计算机科学本科（数据库技术方向），平均绩点 GPA 3.59 / 4.00，现居印尼唐格朗。',
        },
        {
          label: '下一阶段',
          value: '将于 2027 年 2 月通过 BINUS 3+1 项目正式入职 Blibli，开启为期 12 个月的数据分析实习。',
        },
      ],
      ctaPrimary: '查看个人经历',
    },
    experience: {
      titleMain: '个人',
      titleItalic: '经历',
      subtitle: '点击每一行查看实习、教育背景与专业认证详情。',
      items: [
        {
          id: 'blibli',
          org: 'BLIBLI',
          role: '数据分析实习生（即将入职，12个月）',
          period: '2027年2月',
          points: [
            '通过 BINUS 3+1 企业实习项目获得一年期全职实习录用（2027年2月至2028年1月）。',
            '全数通过 HackerRank SQL 测试用例，并顺利完成技术现场编程与业务指标案例面试。',
          ],
        },
        {
          id: 'binus',
          org: 'BINUS UNIVERSITY',
          role: '计算机科学本科（数据库技术方向）',
          period: '2024 - 至今',
          points: [
            '第 1 至第 4 学期平均绩点 GPA 3.59 / 4.00，现居印尼唐格朗。',
            '主修核心课程：数据库技术、数据分析、数据工程、数据可视化、大数据处理与数据挖掘。',
          ],
        },
        {
          id: 'hackerrank',
          org: 'HACKERRANK',
          role: 'SQL (Basic) 技能认证',
          period: '2026年11月',
          points: [
            '通过官方 SQL 认证考核，涵盖多表关联查询、聚合统计与条件筛选。',
          ],
        },
        {
          id: 'ngulik',
          org: 'NGULIK DATA',
          role: 'SQL 专题（5门课）与 Excel 专题（4门课）',
          period: '2026年10-11月',
          points: [
            'SQL 专题：SQL 基础、条件逻辑、多表 JOIN、子查询与 CTE、窗口函数。',
            'Excel 专题：Excel 基础、IF 条件公式、查找匹配（VLOOKUP、XLOOKUP、INDEX MATCH）以及数据汇总（SUMIFS、COUNTIFS）。',
          ],
        },
        {
          id: 'fcc',
          org: 'FREECODECAMP',
          role: 'Relational Database V8 认证',
          period: '2026年9月',
          points: [
            '完成 PostgreSQL 实战项目、关系型数据库建模与命令行脚本编写课程。',
          ],
        },
      ],
    },
    work: {
      titleMain: '精选',
      titleItalic: '项目',
      subtitle: '点击下方案例，查看真实项目数据、清洗核查记录与 SQL 查询模式。',
      inspectBtn: '查看完整复盘',
      repoBtn: '打开 GitHub',
      projects: [
        {
          id: 'resort',
          num: '01',
          shortName: '度假酒店退订分析',
          title: 'Resort Booking Cancellation Analysis',
          year: '2026年11月',
          stack: 'Google Sheets · Looker Studio',
          heroStat: '68.6%',
          heroStatLabel: '潜在退订营收损失来自 Online TA 渠道（共核查 40,060 条预订）',
          summary:
            '对 40,060 条度假酒店真实预订记录进行完整质量核查，不静默删除异常行。标记 568 条异常价格记录留痕，并搭建单页 Looker Studio 业务看板。',
          tabs: [
            {
              id: 'leadtime',
              label: '提前预订周期',
              headline: '提前 180 天以上预订的退订率是临时预订的 6 倍以上',
              note: '基于 Google Sheets 对 40,060 条度假酒店预订记录的核查。',
              bars: [
                { label: '提前 180 天以上预订', value: 41.6, display: '41.6%', highlight: true },
                { label: '临期预订（Last-minute）', value: 6.5, display: '6.5%', highlight: false },
              ],
            },
            {
              id: 'channel',
              label: '渠道损失占比',
              headline: 'Online TA 占全部退订潜在营收损失的 68.6%',
              note: '团体客（Groups）退订率最高，但 Online TA 带来的实际金额损失最大。',
              bars: [
                { label: 'Online TA 渠道', value: 68.6, display: '68.6%', highlight: true },
                { label: '其余全部渠道合计', value: 31.4, display: '31.4%', highlight: false },
              ],
            },
            {
              id: 'yoy',
              label: '2016 对比 2017',
              headline: '2017 年退订率上升主要源于用户行为变化（+2.7个百分点），而非客群结构变化',
              note: '年度退订率变化拆解（单位：百分点）。',
              bars: [
                { label: '客群内部行为变化', value: 87, display: '+2.7 个百分点', highlight: true },
                { label: '客群结构占比效应', value: 13, display: '+0.4 个百分点', highlight: false },
              ],
            },
          ],
          details: {
            problem:
              '度假酒店面临较高的退订率。管理层需要定位造成实际金额损失最大的渠道，并将 2016 至 2017 年退订率上升拆分为“行为变化”与“客群结构变化”。',
            cleaning: [
              '逐项审计 40,060 条预订记录，并完整记录每一项清洗决策。',
              '对 568 条异常价格数据添加标记字段，而非直接删除，保留完整核查链路。',
              '核实 "Non Refund" 代表全额预付，同时记录 0 晚日间房（day-use）订单。',
            ],
            findings: [
              '提前 180 天以上预订退订率达 41.6%，临期预订仅为 6.5%。',
              'Online TA 渠道贡献了 68.6% 的潜在退订营收损失。',
              '2016 到 2017 年退订率上升主要由行为变化驱动（+2.7个百分点），客群结构影响较小（+0.4个百分点）。',
            ],
            action:
              '优先针对 Online TA 渠道与 180 天以上长提前期订单优化预付政策，同时以预订转化率作为护栏指标持续监控。',
          },
        },
        {
          id: 'gayanara',
          num: '02',
          shortName: 'Gayanara 电商销售',
          title: 'Gayanara Sales Analysis',
          year: '2026年10月',
          stack: 'PostgreSQL · Power BI · Excel',
          heroStat: '358 / 800',
          heroStatLabel: '位客户出现下单时间早于注册时间的异常（共 3,000 笔订单）',
          summary:
            '在 PostgreSQL 中使用 CTE 与窗口函数分析 5 张电商关联表，并制作单页 Power BI 看板。促销订单客单价与非促销几乎一致，提示存在促销侵蚀自然订单的风险。',
          tabs: [
            {
              id: 'audit',
              label: '异常核查',
              headline: '44.8% 的客户存在下单时间早于注册时间的记录异常',
              note: '同时将 14 种不统一的商品品类标签规范为 6 个标准品类。',
              bars: [
                { label: '时间顺序正常（442人）', value: 55.25, display: '442 (55.3%)', highlight: false },
                { label: '下单早于注册（358人）', value: 44.75, display: '358 (44.8%)', highlight: true },
              ],
            },
            {
              id: 'sql',
              label: 'PostgreSQL 查询',
              headline: '以准确分母口径计算真实折扣率与各快递商退货率',
              note: '各快递商退货率以该快递商承运的全部订单为分母，确保公平对比。',
              code: `WITH order_clean AS (
  SELECT
    order_id,
    courier_id,
    status,
    discount / NULLIF(total + discount, 0) AS discount_pct
  FROM orders
)
SELECT
  courier_id,
  COUNT(*) FILTER (WHERE status = 'returned')::numeric
    / NULLIF(COUNT(*), 0) AS return_rate
FROM order_clean
GROUP BY courier_id
ORDER BY return_rate DESC;`,
            },
          ],
          details: {
            problem:
              '围绕 5 张关联表（3,000 笔订单、800 位客户）解答四项核心业务问题：营收趋势、品类与品牌表现、促销有效性及快递退货率。',
            cleaning: [
              '在 PostgreSQL 中将 14 种杂乱品类写法统一规范为 6 个标准品类。',
              '标记 358/800 位下单早于注册的客户记录，作为上游数据链路质量问题上报。',
              '按折前金额还原真实折扣率：discount / (total + discount)。',
            ],
            findings: [
              '促销单与非促销单的客单价几乎持平，存在促销补贴自然订单的潜在风险。',
              '以各快递商自身总单量作为分母计算退货率，避免样本量偏差。',
              '通过关联粒度核查，防止订单表与明细表 JOIN 时发生金额重复放大。',
            ],
            action:
              '建议通过留出对照实验（Holdout Test）量化促销带来的净增量订单，并重点复核高退货率快递商。',
          },
        },
        {
          id: 'sqlcases',
          num: '03',
          shortName: '45 道 SQL 案例',
          title: '4 大行业 SQL 业务案例集',
          year: '2026年9-10月',
          stack: 'SQL · PostgreSQL · 粒度核查',
          heroStat: '45 题',
          heroStatLabel: '覆盖四大业务场景：医疗、在线教育、电商平台与 SaaS',
          summary:
            '涵盖 4 大业务数据库的 45 道实战 SQL 查询，重点打磨关联防扇出（Join Fan-out）、唯一 ID 分组、窗口函数分组 Top-N 与安全处理 NULL 的反连接。',
          tabs: [
            {
              id: 'marketplace',
              label: '电商平台',
              headline: '多表关联聚合前先按订单粒度汇总，彻底避免 Join Fan-out',
              note: '区分 SUM(quantity) 与 COUNT(*)，避免 1 对多关联放大金额。',
              code: `-- 先按订单汇总商品件数，再与主订单表关联（防止 fan-out）
WITH item_totals AS (
  SELECT order_id, SUM(quantity) AS total_units
  FROM order_items
  GROUP BY order_id
)
SELECT o.order_id, o.net_amount, i.total_units
FROM orders o
JOIN item_totals i ON i.order_id = o.order_id;`,
            },
            {
              id: 'elearning',
              label: '在线教育',
              headline: '使用窗口函数计算各分类 Top-N，替代全局 LIMIT',
              note: '通过 RANK() / ROW_NUMBER() OVER (PARTITION BY ...) 保留每个品类的头部课程。',
              code: `WITH ranked_courses AS (
  SELECT
    category,
    course_id,
    completion_rate,
    RANK() OVER (
      PARTITION BY category
      ORDER BY completion_rate DESC
    ) AS rnk
  FROM course_metrics
)
SELECT * FROM ranked_courses WHERE rnk <= 3;`,
            },
            {
              id: 'hospital',
              label: '医疗与 SaaS',
              headline: '统一状态过滤、NULL 安全反连接与唯一主键分组',
              note: '用 LEFT JOIN ... IS NULL 避开 NOT IN 遇 NULL 失效的陷阱，并防止同名实体合并。',
              code: `-- NULL 安全的反连接写法（LEFT JOIN ... WHERE IS NULL）
SELECT c.customer_id, c.customer_name
FROM customers c
LEFT JOIN subscriptions s
  ON s.customer_id = c.customer_id
  AND s.status = 'active'
WHERE s.customer_id IS NULL;`,
            },
          ],
          details: {
            problem:
              '针对医疗、在线教育、电商平台与 SaaS 四个业务场景的 45 道真实问题，强化生产级 SQL 准确性。',
            cleaning: [
              '始终按唯一主键 ID 执行 GROUP BY，防止同名记录被错误合并。',
              '反连接统一采用 LEFT JOIN / NOT EXISTS，规避 NOT IN 遇到 NULL 时的逻辑陷阱。',
            ],
            findings: [
              'SQL 报表误差最常来源于隐蔽的关联扇出以及比率分母口径错位。',
              '分层 CTE 结构能显著提升复杂查询的可读性与团队复核效率。',
            ],
            action:
              '全部 45 道 SQL 查询及说明文档均已开源至 GitHub 仓库供直接审阅。',
          },
        },
      ],
    },
    skills: {
      titleMain: '技能',
      titleItalic: '图谱',
      subtitle: '悬停或点击任意技能节点，查看在真实项目中的具体应用。',
      categories: [
        { id: 'all', label: '全部' },
        { id: 'sql', label: 'SQL 与数据库' },
        { id: 'bi', label: 'BI 与表格' },
        { id: 'analytics', label: '分析与指标' },
      ],
      selectedLabel: '真实项目应用',
      nodes: [
        { id: 'sql', label: 'SQL', cat: 'sql', proof: '贯穿 Gayanara 项目与 45 道行业案例，并全数通过 HackerRank SQL 测试用例。' },
        { id: 'postgres', label: 'PostgreSQL', cat: 'sql', proof: 'Gayanara（5张表、3,000笔订单）核心分析引擎，以及 freeCodeCamp Relational Database V8 认证。' },
        { id: 'cte', label: 'CTE & Window', cat: 'sql', proof: '熟练运用 ROW_NUMBER、RANK、LAG、移动平均与分层 CTE 拆解复杂业务逻辑。' },
        { id: 'schema', label: 'Schema & Grain', cat: 'sql', proof: 'BINUS 数据库技术专业背景，专注多表粒度校验与关联防扇出核查。' },
        { id: 'powerbi', label: 'Power BI', cat: 'bi', proof: '搭建 Gayanara 单页销售看板，遵循结论、证据到行动的叙事结构。' },
        { id: 'looker', label: 'Looker Studio', cat: 'bi', proof: '搭建 Resort Booking 单页看板（40,060条记录），清晰呈现 Online TA 68.6% 损失占比。' },
        { id: 'excel', label: 'Excel', cat: 'bi', proof: '完成 Ngulik Data Excel 专题（4门课）：IF、VLOOKUP/XLOOKUP、INDEX MATCH、SUMIFS/COUNTIFS。' },
        { id: 'sheets', label: 'Google Sheets', cat: 'bi', proof: '在度假酒店退订项目中完成 40,060 条预订全量核查与透视分析。' },
        { id: 'cleaning', label: 'Data Cleaning', cat: 'analytics', proof: '在 Resort 标记 568 条异常价格、在 Gayanara 标记 358 位注册时间异常，坚持留痕不暗删。' },
        { id: 'funnel', label: 'Funnel & Guardrail', cat: 'analytics', proof: '关注转化漏斗、准时率、p90 分位分布与核心护栏指标监控。' },
        { id: 'abtest', label: 'Holdout & A/B Test', cat: 'analytics', proof: '在 Gayanara 项目中提出留出对照实验方案，验证促销净增量效果。' },
        { id: 'viz', label: 'Data Storytelling', cat: 'analytics', proof: '采用中性底色加单一高亮色、排序条形图、零基线与比率配绝对量原则。' },
      ],
    },
    drawer: {
      close: '关闭',
      problemTitle: '业务背景',
      cleaningTitle: '核查与数据清洗',
      findingsTitle: '核心发现',
      actionTitle: '业务建议',
      repoCta: '打开 GitHub 仓库',
    },
    footer: {
      titleMain: '联系',
      titleItalic: '方式',
      sub: '所有 SQL 代码、数据清洗核查记录与项目作品均已公开在 GitHub。如需直接交流，欢迎通过 LinkedIn 联系。',
      links: [
        { label: 'GITHUB', sub: 'github.com/owenelden', href: LINKS.github },
        { label: 'LINKEDIN', sub: 'linkedin.com/in/owen-elden', href: LINKS.linkedin },
        { label: 'PORTFOLIO REPO', sub: 'portfolio-projects (SQL & BI)', href: LINKS.portfolioRepo },
      ],
      backToTop: '返回顶部',
      credit: 'OWEN ELDEN · 2026 · 全部数据均来自真实项目',
    },
  },
};
