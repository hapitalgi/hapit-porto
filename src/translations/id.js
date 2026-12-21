const id = {
  nav: {
    home: 'Beranda',
    about: 'Tentang',
    skills: 'Keahlian',
    certifications: 'Sertifikat',
    projects: 'Proyek',
    activities: 'Aktivitas',
    contact: 'Kontak',
  },
  hero: {
    hi: 'Halo, saya',
    name: 'Muhammad Hafids',
    name2: 'Alghifahri',
    subtitle: 'Siswa TKJT | Network Engineer | Penggemar Linux | Pembelajar Keamanan Siber',
    intro: 'Saya membangun dan mengonfigurasi sistem jaringan — dari perangkat Cisco/MikroTik hingga routing, keamanan, dan layanan Linux. Siswa TKJT dengan pola pikir hands-on, fokus pada infrastruktur yang rapi dan andal.',
    downloadCv: 'Unduh CV',
    contactMe: 'Ayo Ngobrol',
  },
  about: {
    title: 'Tentang Saya',
    subtitle: 'Kenali lebih jauh tentang saya, pendidikan, dan aspirasi karir saya',
    whoIAm: {
      title: 'Siapa Saya',
      items: [
        'Siswa SMK di SMK Madinatul Quran',
        'Jurusan Teknik Komputer Jaringan & Telekomunikasi (TKJT)',
        'Bersemangat tentang teknologi, jaringan, dan keamanan siber',
        'Selalu ingin belajar dan menghadapi tantangan baru',
      ],
    },
    education: {
      title: 'Pendidikan',
      items: [
        {
          school: 'SD Teluk Pucung VII',
          year: '2015 - 2021',
          address: 'Jl. Apel Merah Raya Blok AA. 5 No. 46 A, Perumahan Taman Wisma Asri, Kelurahan Teluk Pucung, Kecamatan Bekasi Utara, Kota Bekasi',
        },
        {
          school: "MTs IDN Purworejo (Ma'had Tahfidz IDN Purworejo)",
          year: '2021 - 2024',
          address: 'Jl. Wates - Purworejo Km. 14,88, Dusun Srapah, Desa Bapangsari, Kec. Bagelen, Kab. Purworejo, Jawa Tengah',
        },
        {
          school: 'SMK Madinatulquran',
          year: '2024 - Sekarang',
          address: 'Kampung Kebon Kelapa RT 02/RW 011, Desa Singasari, Kecamatan Jonggol, Kabupaten Bogor, Jawa Barat 16830',
        },
      ],
    },
    careerGoal: {
      title: 'Tujuan Karir',
      items: [
        'Menjadi Network Engineer',
        'Profesional Keamanan Siber',
        'Administrator Sistem Linux',
      ],
    },
  },
  skills: {
    title: 'Keahlian & Kompetensi',
    subtitle: 'Teknologi dan alat yang saya gunakan',
    categories: {
      networking: 'Jaringan',
      linux: 'Linux',

      tools: 'Peralatan',
    },
  },
  certifications: {
    title: 'Sertifikat & Penghargaan',
    subtitle: 'Sertifikat, pelatihan profesional, dan penghargaan lomba',
    items: [
      { title: 'CCNA: Introduction to Networks', org: 'Cisco Networking Academy — SMK Madinatul Quran', img: 'ccna.jpg', year: '2025', desc: 'Menyelesaikan kursus CCNA: Introduction to Networks yang mencakup routing, switching, subnetting, IPv4/IPv6, network security, dan troubleshooting.' },
      { title: 'MikroTik Certified Network Associate (MTCNA)', org: 'MikroTik Academy', img: 'mtcna.jpg', year: '2025', desc: 'Sertifikasi MTCNA (ID: 2510NA5668) meliputi RouterOS, routing, firewall, NAT, wireless, bridge, VLAN, dan manajemen jaringan.' },
      { title: 'Ruijie Certified Network Associate (RCNA)', org: 'Ruijie Networks', img: 'rcna.jpg', year: '2025', desc: 'Sertifikasi RCNA mencakup switching, routing, VLAN, keamanan jaringan, dan troubleshooting.' },
      { title: 'Belajar Dasar-Dasar DevOps', org: 'Dicoding Indonesia', img: 'dicoding.jpg', year: '2024', desc: 'Menyelesaikan kelas "Belajar Dasar-Dasar DevOps" (Sertifikat: 98XW56EVJPM3) — dasar DevOps meliputi CI/CD, containerization, dan otomatisasi infrastruktur.' },
      { title: 'Juara III Cyber Security — LKS DIKMEN', org: 'LKS DIKMEN — SMK Madinatulquran', img: 'lks-cyber.png', year: '2025', desc: 'Meraih Juara III dalam kompetisi Cybersecurity pada LKS DIKMEN KCD Wilayah 1, diselenggarakan pada 29-30 April 2025.' },
      { title: 'Peserta LKS IT Network System Administration', org: 'KCD Wilayah I', img: 'lks-itnsa.jpg', year: '2026', desc: 'Berpartisipasi sebagai peserta dalam kompetisi IT Network System Administration pada Festival LKS SMK KCD Wilayah I, Mei 2026.' },
      { title: 'Partisipasi "The World Is Under Attack!" — JADI HACKER', org: 'JADI HACKER', img: 'jadi-hacker.jpg', year: '2025', desc: 'Sertifikat apresiasi partisipasi dalam kegiatan "The World Is Under Attack! Are We Ready?" dari JADI HACKER, ditandatangani Hansen Gianto (CEO of JadiHacker), 25 Juli 2025.' },
      { title: 'Partisipasi Global Student "Break the Ice, Just Talk, and Make Friends!" — Class2Class', org: 'Class2Class', img: 'class2class.jpg', year: '2026', desc: 'Sertifikat prestasi partisipasi dalam pengalaman pembelajaran internasional yang melibatkan 7 negara, mempromosikan kolaborasi, pertukaran budaya, dan kewargaan global. Sertifikat ID: C2C-2026-00013854-AAY8, diterbitkan 21 Agustus 2026.' },
      { title: 'Live Event "Berinovasi dengan AI dan IoT"', org: 'myDigiLearn — BUMN untuk Indonesia & Telkom CorpU', img: 'digi-learn-ai-iot.jpg', year: '2025', desc: 'Sertifikat menyelesaikan Live Event "Berinovasi dengan AI dan IoT" di Bandung, 27 September 2025. Nomor: C.TEL D-0564251/PD620/TCU-1B0000002025.' },
      { title: 'Live Event "Grand Launching KID 2025"', org: 'myDigiLearn — BUMN untuk Indonesia & Telkom CorpU', img: 'digi-learn-grand-launching-kid-2025.jpg', year: '2025', desc: 'Sertifikat menyelesaikan Live Event "Grand Launching KID 2025" di Bandung, 29 Juli 2025. Nomor: C.TEL D-0550264/PD620/TCU-1B0000002025.' },
      { title: 'Live Event "Mengenal AI & IoT di Kehidupan Nyata"', org: 'myDigiLearn — BUMN untuk Indonesia & Telkom CorpU', img: 'digi-learn-mengenal-ai-iot.jpg', year: '2025', desc: 'Sertifikat menyelesaikan Live Event "Mengenal AI & IoT di Kehidupan Nyata" di Bandung, 28 Agustus 2025. Nomor: C.TEL D-0558297/PD620/TCU-1B0000002025.' },
      { title: 'Partisipasi Aktif Diplomacy Club', org: 'SMK Madinatulquran', img: 'diplomasi.jpg', year: '—', desc: 'Sertifikat apresiasi atas partisipasi aktif dalam Diplomacy Club di SMK Madinatulquran, diberikan atas dedikasi dan kontribusi selama kegiatan. Ditandatangani Kepala Sekolah dan Guru Bahasa Inggris/Diplomacy.' },
      { title: 'English Discoveries Basic 2 (CEFR A2)', org: 'Edusoft Ltd.', img: 'english-discoveries.jpg', year: '—', desc: 'Sertifikat Edusoft Ltd. telah menyelesaikan English Discoveries Basic 2 (aligned with CEFR A2), standar kemahiran bahasa Inggris dari ETS, pencipta tes TOEFL dan TOEIC.' },
      { title: 'Peserta Mini Bootcamp GerakDampak Academy #1MYouthsStopBullying', org: 'Indika Foundation, innovation lab & Ruber Innovation Lab', img: 'gerak-dampak.jpg', year: '2025', desc: 'Sertifikat peserta Mini Bootcamp GerakDampak Academy #1MYouthsStopBullying, diselenggarakan 20-21 September 2025, diterbitkan di Jakarta, 2 Desember 2025.' },
      { title: 'Peserta Kegiatan RISE — Forum OSIS Nasional', org: 'Forum OSIS Nasional & Ruber Innovation Lab', img: 'rise.png', year: '2025', desc: 'Sertifikat peserta kegiatan RISE masa baktı 2024/2025, diselenggarakan Forum OSIS Nasional berkolaborasi dengan Ruber Innovation Lab, Jakarta, 29 Juli 2025. Nomor: 07.132/FON/VII/2025.' },
    ],
    viewCert: 'Lihat Sertifikat',
    issued: 'Diterbitkan',
  },
  projects: {
    title: 'Proyek',
    subtitle: 'Beberapa proyek dan latihan teknis yang berfokus pada jaringan, sistem, dan web.',
    items: [
      {
        title: 'Desain Jaringan Enterprise',
        description: 'Merancang topologi jaringan enterprise dengan segmentasi VLAN, routing OSPF, DHCP, NAT, ACL, VPN, dan inter-VLAN routing pada lingkungan simulasi.',
      },
      {
        title: 'Administrasi Server Linux',
        description: 'Mengonfigurasi dan men-deploy layanan Linux dasar seperti Apache, Nginx, DNS, SSH, Samba, FTP, dan web server di Debian.',
      },
      {
        title: 'Portfolio Website Pribadi',
        description: 'Membangun portofolio pribadi responsif dengan React dan Tailwind CSS untuk menampilkan profil, skill, sertifikat, dan aktivitas.',
      },
      {
        title: 'Deploy WordPress',
        description: 'Men-deploy WordPress di server Linux dengan Apache, MariaDB, dan PHP, termasuk konfigurasi dasar layanan.',
      },
    ],
    liveDemo: 'Detail segera hadir',
    statusNote: 'Dokumentasi dan tautan akan ditambahkan saat tersedia.',
  },
  activities: {
    title: 'Aktivitas Sekolah',
    subtitle: 'Perjalanan dan aktivitas saya di SMK Madinatul Quran',
    items: [
      { title: 'Siswa SMK Madinatul Quran', desc: 'Memulai SMK jurusan TKJT.' },
    ],
  },
  achievements: {
    title: 'Pencapaian',
    subtitle: 'Penghargaan dan pencapaian',
    items: [
      { title: 'Peserta Kompetisi Jaringan', desc: 'Berpartisipasi dalam kompetisi jaringan tingkat sekolah' },
      { title: 'Kompetisi Teknologi Sekolah', desc: 'Menampilkan proyek desain jaringan di acara sekolah' },
      { title: 'Peserta Workshop', desc: 'Menyelesaikan berbagai workshop IT dan jaringan' },
      { title: 'Presentasi Proyek Terbaik', desc: 'Mendapat penghargaan proyek terbaik di kelas administrasi server' },
      { title: 'Sertifikat Seminar', desc: 'Menghadiri seminar teknologi tentang keamanan siber dan cloud' },
    ],
  },
  gallery: {
    title: 'Galeri',
    subtitle: 'Momen dan aktivitas yang diabadikan',
    showMore: 'Lihat lebih banyak',
    showLess: 'Tampilkan lebih sedikit',
    items: [
      { title: 'Digital Conten', desc: 'Membuat dan mengelola proyek konten digital' },
      { title: 'Peserta LKS', desc: 'Berpartisipasi dalam Festival LKS SMK' },
      { title: 'Berkunjung ke Kedutaan Canada', desc: 'Kunjungan belajar ke Kedutaan Canada' },
      { title: 'Pembacaan Quran Graduation', desc: 'Acara wisuda pembacaan Al-Quran' },
      { title: 'Berkunjung ke Kedutaan Jepang', desc: 'Kunjungan belajar ke Kedutaan Jepang' },
      { title: 'Kegiatan Forum OSIS Nasional', desc: 'Mengikuti kegiatan Forum OSIS Nasional' },
      { title: 'LKS Kab Bogor', desc: 'Mengikuti LKS tingkat Kabupaten Bogor' },
      { title: 'Lomba LKS Kab Bogor', desc: 'Bertanding dalam Lomba LKS Kabupaten Bogor' },
      { title: 'Peringkat III LKS Cyber', desc: 'Meraih peringkat 3 pada LKS bidang Cyber' },
      { title: 'Trial Class Sistem Informasi Tel-U', desc: 'Mengikuti trial class Sistem Informasi Telkom University' },
      { title: 'Trial Class Telkom University', desc: 'Mengikuti trial class Telkom University' },
    ],
  },
  statistics: {
    title: 'Statistik',
    subtitle: 'Perjalanan belajar saya dalam angka',
    items: [
      { label: 'Proyek Selesai' },
      { label: 'Sertifikat' },
      { label: 'Lab Jaringan' },
      { label: 'Jam Belajar' },
    ],
  },
  contact: {
    title: 'Hubungi Saya',
    subtitle: 'Silakan hubungi untuk kolaborasi, pertanyaan, atau sekadar ngobrol.',
    cards: [
      { label: 'Email' },
      { label: 'WhatsApp' },
      { label: 'Instagram' },
    ],
    form: {
      name: 'Nama',
      email: 'Email',
      message: 'Pesan',
      namePlaceholder: 'Nama Anda',
      emailPlaceholder: 'email@anda.com',
      messagePlaceholder: 'Pesan Anda...',
      send: 'Kirim via Email',
      sending: 'Membuka aplikasi email...',
      sent: 'Aplikasi email Anda seharusnya terbuka dengan draf pesan.',
      error: 'Tidak dapat membuka aplikasi email. Silakan gunakan tautan email atau WhatsApp.',
      note: 'Form ini membuka aplikasi email Anda. Tidak ada pesan yang disimpan di website ini.',
    },
  },
  footer: {
    credit: 'Dirancang dan Dikembangkan oleh',
    builtWith: 'Dibangun dengan',
  },
  loading: 'Memuat...',
}

export default id
