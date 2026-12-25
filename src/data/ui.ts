import type { Lang } from "@/types";

const id = {
  notice: "Republik Indonesia • Istana Kepresidenan",
  skip: "Langsung ke konten",
  brand: "Istana Kepresidenan",
  country: "Republik Indonesia",
  nav: {
    administration: "Administrasi",
    news: "Berita & Pers",
    priorities: "Prioritas",
    actions: "Kinerja & Aksi",
    palace: "Istana Merdeka",
    gallery: "Galeri",
    archive: "Arsip",
  },
  menu: "Menu",
  close: "Tutup",
  mainNav: "Navigasi utama",
  language: "Pilihan bahasa",
  search: {
    open: "Cari",
    title: "Cari di situs ini",
    placeholder: "Ketik kata kunci, misalnya pangan",
    empty: "Tidak ada hasil. Coba kata kunci lain.",
    page: "Halaman",
    profile: "Profil",
    count: "hasil",
  },
  hero: {
    eyebrow: "Pemerintahan Prabowo–Amran",
    title: "Bekerja untuk Indonesia yang berdaulat, adil, dan makmur",
    text: "Pemerintah memusatkan kerja pada pangan, energi, pertahanan, dan manusia Indonesia agar hasil pembangunan dirasakan sampai ke desa.",
    primary: "Lihat Pernyataan Resmi",
    secondary: "Pelajari Program",
  },
  statement: {
    lead: "Menjalankan amanat konstitusi bagi seluruh rakyat Indonesia",
    paragraphs: [
      "Pembukaan Undang-Undang Dasar 1945 menugaskan negara untuk melindungi segenap bangsa Indonesia, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, dan ikut melaksanakan ketertiban dunia.",
      "Pemerintahan Prabowo–Amran melaksanakan amanat tersebut melalui empat prioritas nasional: ketahanan pangan dan energi, pertahanan dan kedaulatan, ekonomi dan hilirisasi, serta sumber daya manusia.",
      "Setiap kebijakan ditujukan bagi kepentingan rakyat, dari kota hingga desa, dari Sabang sampai Merauke.",
    ],
  },
  news: {
    title: "Berita & Pers",
    latest: "Terbaru",
    all: "Lihat semua dokumen",
    actions: "Kinerja & Aksi",
    actionsText: "Peraturan dan instruksi Presiden yang menjadi dasar kerja pemerintah.",
  },
  administration: {
    title: "Administrasi",
    text: "Presiden dan Wakil Presiden memimpin pemerintahan untuk masa jabatan 2024–2029.",
    profile: "Baca profil lengkap",
  },
  priorities: {
    title: "Prioritas Nasional",
    text: "Empat pilar yang mengarahkan kerja kabinet.",
    source: "Sumber data",
  },
  archive: {
    title: "Ruang Pers",
    filter: "Saring menurut jenis",
    all: "Semua",
    search: "Cari dokumen",
    empty: "Tidak ada dokumen yang cocok. Ubah kata kunci atau pilih jenis lain.",
    shown: "dokumen ditampilkan",
  },
  palace: {
    title: "Istana Merdeka",
    text: "Dibangun mulai 1873 dan selesai pada 1879, Istana Merdeka menghadap Lapangan Merdeka di jantung Jakarta. Di halamannya, bendera Merah Putih dikibarkan setiap 17 Agustus.",
  },
  gallery: {
    title: "Istana & Kebudayaan",
    credits: "Kredit Foto",
    creditsText:
      "Semua foto berasal dari Wikimedia Commons. Foto diperkecil dan dipotong agar sesuai dengan tata letak.",
    publicDomain: "Domain publik",
  },
  footer: {
    government: "Pemerintahan",
    media: "Media",
    transparency: "Transparansi",
    contact: "Hubungi Istana",
    president: "Presiden",
    vicePresident: "Wakil Presiden",
    regulations: "JDIH Sekretariat Negara",
    officialSite: "Laman resmi Presiden",
    complaints: "Lapor! Pengaduan Rakyat",
    address: "Jalan Medan Merdeka Utara, Jakarta Pusat",
    rights: "© 2026 Kabinet Merah Putih",
    legal: "Informasi situs",
    author: "Pembuat situs",
    builtBy: "Proyek desain independen oleh",
    disclosure: "Bukan situs resmi pemerintah.",
  },
  newsletter: {
    title: "Kabar dari Istana",
    text: "Ringkasan mingguan pernyataan dan kebijakan.",
    label: "Alamat surel",
    placeholder: "nama@contoh.id",
    submit: "Berlangganan",
    done: "Layanan ini belum aktif. Alamat Anda tidak dikirim atau disimpan.",
  },
  detail: { back: "Kembali ke beranda", source: "Sumber", references: "Rujukan resmi", milestones: "Riwayat singkat" },
  pages: {
    archive: {
      title: "Arsip",
      text: "Seluruh dokumen di situs ini menurut tahun, dengan tautan ke sumbernya.",
    },
    jdih: {
      title: "JDIH Sekretariat Negara",
      paragraphs: [
        "Jaringan Dokumentasi dan Informasi Hukum Nasional (JDIHN) adalah wadah bersama untuk mengelola dokumen hukum dan memberikan layanan informasi hukum. Dasarnya adalah Peraturan Presiden Nomor 33 Tahun 2012.",
        "Anggotanya antara lain unit hukum pada kementerian, lembaga, dan pemerintah daerah. Kementerian Sekretariat Negara mengelola JDIH yang memuat peraturan, keputusan, instruksi, putusan pengadilan, monografi, dan artikel hukum.",
        "Daftar di bawah ini hanya mencakup peraturan yang dirujuk situs ini. Naskah lengkap dan status berlakunya tersedia pada sumber resmi.",
      ],
      list: "Peraturan yang dirujuk",
    },
    officialSite: {
      title: "Laman Resmi Presiden",
      paragraphs: [
        "Situs ini bukan laman resmi Presiden. Pernyataan, siaran pers, dan agenda resmi diterbitkan melalui kanal pemerintah di bawah ini.",
        "Periksa alamat laman dan nama akun sebelum mempercayai atau membagikan informasi yang mengatasnamakan Presiden.",
      ],
    },
    complaints: {
      title: "Lapor! Pengaduan Rakyat",
      paragraphs: [
        "SP4N-LAPOR! adalah sarana resmi pemerintah bagi masyarakat untuk menyampaikan pengaduan, aspirasi, dan permintaan informasi tentang pelayanan publik, baik di pusat maupun di daerah.",
        "Pengelolanya adalah Kementerian PANRB, Kementerian Dalam Negeri, Kementerian Komunikasi dan Digital, Kantor Staf Presiden, dan Ombudsman Republik Indonesia. Petunjuk teknisnya diatur dalam Peraturan Menteri PANRB Nomor 5 Tahun 2025.",
        "Situs ini tidak menerima laporan. Sampaikan laporan Anda langsung melalui lapor.go.id, aplikasi LAPOR!, atau SMS ke 1708. Tersedia pilihan untuk melapor secara anonim.",
      ],
      list: "Alur laporan",
      steps: [
        "Tulis laporan dengan jelas dan lengkap.",
        "Dalam 3 hari, laporan diverifikasi dan diteruskan kepada instansi yang berwenang.",
        "Dalam 5 hari, instansi menindaklanjuti dan membalas laporan.",
        "Pelapor dapat menanggapi balasan instansi dalam 10 hari.",
        "Laporan ditindaklanjuti hingga selesai.",
      ],
      note: "Alur dan tenggat menurut laman LAPOR! per 23 Desember 2026.",
    },
    privacy: {
      title: "Kebijakan Privasi",
      paragraphs: [
        "Situs ini tidak meminta pendaftaran, tidak memakai kuki, dan tidak memasang alat analitik atau iklan.",
        "Formulir langganan belum aktif. Alamat surel yang diketik di sana tidak dikirim atau disimpan.",
        "Situs ini disajikan melalui GitHub Pages. GitHub dapat mencatat alamat IP pengunjung untuk keperluan keamanan menurut kebijakan privasinya sendiri.",
        "Tautan ke situs lain tunduk pada kebijakan privasi situs tersebut.",
      ],
    },
    accessibility: {
      title: "Aksesibilitas",
      paragraphs: [
        "Situs ini dirancang agar dapat dibaca dan dipakai oleh sebanyak mungkin orang, pada layar kecil maupun besar.",
        "Menu, pencarian, tab, dan galeri dapat dijalankan dengan papan tik. Foto yang memuat informasi memiliki teks alternatif, dan gerak dikurangi bila perangkat Anda memintanya.",
        "Situs ini belum diuji dengan pembaca layar. Hambatan yang belum ditemukan mungkin masih ada.",
      ],
    },
    overview: "Ikhtisar",
    overviewText: "Pimpinan dan susunan kabinet",
    administration: {
      title: "Administrasi",
      text: "Presiden memegang kekuasaan pemerintahan menurut Undang-Undang Dasar. Dalam menjalankan tugasnya, Presiden dibantu oleh Wakil Presiden dan para menteri.",
      leadership: "Presiden & Wakil Presiden",
      cabinet: "Direktori Kabinet Merah Putih",
      asOf: "Susunan menurut pemberitaan 2 Oktober 2026. Jabatan yang diketahui berubah sesudahnya ditandai menunggu konfirmasi.",
      pending: "Menunggu konfirmasi",
      groups: {
        coordinating: "Menteri Koordinator",
        ministries: "Menteri",
        equivalent: "Pejabat Setingkat Menteri",
      },
    },
    news: {
      title: "Berita & Pers",
      text: "Siaran pers, pidato, kunjungan kerja, dan dokumen resmi.",
    },
    actions: {
      title: "Kinerja & Aksi",
      text: "Register peraturan dan instruksi Presiden. Setiap entri bertaut ke dokumen sumber.",
      year: "Saring menurut tahun",
      allYears: "Semua tahun",
      columns: { number: "Nomor", date: "Tanggal", title: "Tentang", type: "Jenis", source: "Sumber" },
      search: "Cari nomor atau judul",
      empty: "Tidak ada regulasi yang cocok. Ubah kata kunci atau pilih jenis dan tahun lain.",
    },
    priorities: {
      title: "Prioritas Nasional",
      statement: "Empat pilar bagi Indonesia yang mandiri dan sejahtera",
      related: "Berita dan aksi terkait",
    },
    palace: {
      title: "Istana Merdeka",
      text: "Kediaman resmi dan tempat upacara kenegaraan Presiden Republik Indonesia, menghadap Lapangan Merdeka sejak abad ke-19.",
      history: "Lintasan sejarah",
      timeline: [
        { year: "1869", text: "Gubernur Jenderal Pieter Mijer memerintahkan pembangunan istana baru." },
        { year: "1873", text: "Pembangunan dimulai pada 23 Maret." },
        { year: "1879", text: "Bangunan selesai pada masa Gubernur Jenderal Johan Wilhelm van Lansberge." },
        { year: "1949", text: "Nama Istana Merdeka diresmikan pada 28 Desember." },
        { year: "1950", text: "Upacara tahunan Hari Kemerdekaan pertama kali digelar di istana." },
      ],
      visit: {
        title: "Informasi kunjungan",
        rows: [
          { term: "Lokasi", detail: "Jalan Medan Merdeka Utara, Jakarta Pusat" },
          { term: "Jam kunjungan", detail: "Belum terkonfirmasi. Tanyakan jadwal kepada Sekretariat Negara." },
          { term: "Pendaftaran", detail: "Ajukan surat kepada pihak istana paling lambat lima hari kerja sebelum kunjungan." },
          { term: "Isi surat", detail: "Tanggal kunjungan, jumlah dan nama peserta, serta narahubung." },
          { term: "Biaya", detail: "Tidak dipungut biaya." },
          { term: "Ketentuan", detail: "Bawa kartu identitas dan berpakaian rapi. Makanan, tas besar, dan benda tajam tidak diperkenankan." },
        ],
        notice:
          "Keterangan ini bersumber dari satu pemberitaan April 2026 dan belum diverifikasi. Pastikan ketentuan terbaru kepada Sekretariat Negara sebelum datang.",
      },
    },
    gallery: {
      title: "Galeri",
      count: "foto",
      filter: "Saring menurut kategori",
      categories: {
        all: "Semua",
        presidency: "Kepresidenan",
        palaces: "Istana",
        occasions: "Acara Negara",
        people: "Masyarakat",
      },
      open: "Perbesar foto",
      previous: "Foto sebelumnya",
      next: "Foto berikutnya",
      photographer: "Fotografer",
      license: "Kredit dan lisensi",
    },
    notFound: {
      code: "404",
      title: "Halaman tidak ditemukan",
      text: "Alamat yang Anda tuju tidak tersedia atau telah dipindahkan. Gunakan tautan di bawah untuk kembali ke beranda atau menelusuri dokumen resmi.",
      home: "Kembali ke Beranda",
      news: "Berita & Pers",
      archive: "Arsip Dokumen",
      english: "English homepage",
    },
  },
};

export type UiStrings = typeof id;

const en: UiStrings = {
  notice: "Republic of Indonesia • Presidential Palace",
  skip: "Skip to content",
  brand: "Presidential Palace",
  country: "Republic of Indonesia",
  nav: {
    administration: "Administration",
    news: "News & Press",
    priorities: "Priorities",
    actions: "Actions",
    palace: "Merdeka Palace",
    gallery: "Gallery",
    archive: "Archive",
  },
  menu: "Menu",
  close: "Close",
  mainNav: "Main navigation",
  language: "Language",
  search: {
    open: "Search",
    title: "Search this site",
    placeholder: "Type a keyword, such as food",
    empty: "No results. Try another keyword.",
    page: "Page",
    profile: "Profile",
    count: "results",
  },
  hero: {
    eyebrow: "The Prabowo–Amran Administration",
    title: "Working for a sovereign, just and prosperous Indonesia",
    text: "The government is focused on food, energy, defence and people, so that every village feels the results of development.",
    primary: "Read Official Statements",
    secondary: "Explore the Programmes",
  },
  statement: {
    lead: "Carrying out the constitutional mandate for all the people of Indonesia",
    paragraphs: [
      "The Preamble to the 1945 Constitution charges the state with protecting the whole Indonesian nation, advancing the general welfare, developing the intellectual life of the nation, and contributing to world order.",
      "The Prabowo–Amran administration carries out that mandate through four national priorities: food and energy security, defence and sovereignty, the economy and downstream industry, and human capital.",
      "Every policy is directed to the interests of the people, from city to village, from Sabang to Merauke.",
    ],
  },
  news: {
    title: "News & Press",
    latest: "Latest",
    all: "View all documents",
    actions: "Presidential Actions",
    actionsText: "Presidential regulations and instructions that guide the government’s work.",
  },
  administration: {
    title: "The Administration",
    text: "The President and Vice President lead the government for the 2024–2029 term.",
    profile: "Read the full profile",
  },
  priorities: {
    title: "National Priorities",
    text: "Four pillars that direct the cabinet’s work.",
    source: "Data source",
  },
  archive: {
    title: "Briefing Room",
    filter: "Filter by type",
    all: "All",
    search: "Search documents",
    empty: "No matching documents. Change the keyword or pick another type.",
    shown: "documents shown",
  },
  palace: {
    title: "Merdeka Palace",
    text: "Begun in 1873 and completed in 1879, Merdeka Palace faces Merdeka Square in the heart of Jakarta. The national flag is raised on its grounds every 17 August.",
  },
  gallery: {
    title: "Palace & Culture",
    credits: "Photo Credits",
    creditsText: "All photographs come from Wikimedia Commons. They are resized and cropped to fit the layout.",
    publicDomain: "Public domain",
  },
  footer: {
    government: "Government",
    media: "Media",
    transparency: "Transparency",
    contact: "Contact the Palace",
    president: "The President",
    vicePresident: "The Vice President",
    regulations: "State Secretariat legal database",
    officialSite: "The President’s official site",
    complaints: "Lapor! public complaints",
    address: "Jalan Medan Merdeka Utara, Central Jakarta",
    rights: "© 2026 Red and White Cabinet",
    legal: "Site information",
    author: "Site author",
    builtBy: "Independent design project by",
    disclosure: "Not an official government website.",
  },
  newsletter: {
    title: "News from the Palace",
    text: "A weekly summary of statements and policy.",
    label: "Email address",
    placeholder: "name@example.com",
    submit: "Subscribe",
    done: "This service is not active yet. Your address was not sent or stored.",
  },
  detail: { back: "Back to home", source: "Source", references: "Official references", milestones: "Timeline" },
  pages: {
    archive: {
      title: "Archive",
      text: "Every document on this site by year, with links to the sources.",
    },
    jdih: {
      title: "State Secretariat Legal Database",
      paragraphs: [
        "The National Legal Documentation and Information Network (JDIHN) is a shared system for managing legal documents and providing legal information. It is based on Presidential Regulation 33/2012.",
        "Its members include the legal units of ministries, agencies and regional governments. The Ministry of State Secretariat runs its own database, JDIH, which holds regulations, decrees, instructions, court rulings, monographs and legal articles.",
        "The list below covers only the regulations cited on this site. The full texts and their current status are available from the official sources, in Indonesian.",
      ],
      list: "Regulations cited",
    },
    officialSite: {
      title: "The President’s Official Site",
      paragraphs: [
        "This is not the President’s official site. Official statements, press releases and schedules are published through the government channels below.",
        "Check the web address and the account name before you trust or share information issued in the President’s name.",
      ],
    },
    complaints: {
      title: "Lapor! Public Complaints",
      paragraphs: [
        "SP4N-LAPOR! is the government’s official service for submitting complaints, suggestions and requests for information about public services, both national and regional.",
        "It is run by the Ministry of Administrative and Bureaucratic Reform (PANRB), the Ministry of Home Affairs, the Ministry of Communication and Digital Affairs, the Executive Office of the President and the Ombudsman. PANRB Ministerial Regulation 5/2025 sets the technical guidelines.",
        "This site does not accept reports. Send yours directly through lapor.go.id, the LAPOR! app, or by SMS to 1708 in Indonesia. You can choose to report anonymously.",
      ],
      list: "How a report is handled",
      steps: [
        "Write a clear and complete report.",
        "Within 3 days, the report is verified and passed to the responsible agency.",
        "Within 5 days, the agency follows up and replies.",
        "You can respond to the agency’s reply within 10 days.",
        "The report is followed up until it is resolved.",
      ],
      note: "Steps and time limits as stated on the LAPOR! website on 23 December 2026.",
    },
    privacy: {
      title: "Privacy Policy",
      paragraphs: [
        "This site does not ask you to register, sets no cookies, and carries no analytics or advertising.",
        "The newsletter form is not active yet. An email address typed there is not sent or stored.",
        "The site is served through GitHub Pages. GitHub may log visitors’ IP addresses for security purposes under its own privacy policy.",
        "Links to other sites are covered by the privacy policies of those sites.",
      ],
    },
    accessibility: {
      title: "Accessibility",
      paragraphs: [
        "This site is designed to be read and used by as many people as possible, on small and large screens.",
        "The menu, search, tabs and gallery work from the keyboard. Photographs that carry information have alternative text, and motion is reduced when your device asks for it.",
        "The site has not been tested with a screen reader. Barriers that have not been found may remain.",
      ],
    },
    overview: "Overview",
    overviewText: "Leadership and the cabinet",
    administration: {
      title: "The Administration",
      text: "The President holds the power of government under the Constitution. In carrying out those duties, the President is assisted by the Vice President and the ministers.",
      leadership: "President & Vice President",
      cabinet: "Red and White Cabinet Directory",
      asOf: "Line-up as reported on 2 October 2026. Posts known to have changed since are marked as awaiting confirmation.",
      pending: "Awaiting confirmation",
      groups: {
        coordinating: "Coordinating Ministers",
        ministries: "Ministers",
        equivalent: "Officials of Ministerial Rank",
      },
    },
    news: {
      title: "News & Press",
      text: "Press releases, remarks, working visits and official documents.",
    },
    actions: {
      title: "Presidential Actions",
      text: "A register of presidential regulations and instructions. Every entry links to its source document.",
      year: "Filter by year",
      allYears: "All years",
      columns: { number: "Number", date: "Date", title: "Subject", type: "Type", source: "Source" },
      search: "Search number or title",
      empty: "No matching regulations. Change the keyword or pick another type or year.",
    },
    priorities: {
      title: "National Priorities",
      statement: "Four pillars for a self-reliant and prosperous Indonesia",
      related: "Related news and actions",
    },
    palace: {
      title: "Merdeka Palace",
      text: "The official residence and ceremonial seat of the President of Indonesia, facing Merdeka Square since the nineteenth century.",
      history: "Through the years",
      timeline: [
        { year: "1869", text: "Governor-General Pieter Mijer orders a new palace." },
        { year: "1873", text: "Construction begins on 23 March." },
        { year: "1879", text: "The building is completed under Governor-General Johan Wilhelm van Lansberge." },
        { year: "1949", text: "The name Istana Merdeka becomes official on 28 December." },
        { year: "1950", text: "The palace hosts its first annual Independence Day ceremony." },
      ],
      visit: {
        title: "Visitor information",
        rows: [
          { term: "Location", detail: "Jalan Medan Merdeka Utara, Central Jakarta" },
          { term: "Visiting hours", detail: "Not confirmed. Ask the State Secretariat for the schedule." },
          { term: "Registration", detail: "Write to the palace at least five working days before your visit." },
          { term: "Your letter", detail: "State the date, the number and names of visitors, and a contact person." },
          { term: "Cost", detail: "Free of charge." },
          { term: "Rules", detail: "Bring identification and dress neatly. Food, large bags and sharp objects are not allowed." },
        ],
        notice:
          "This information comes from a single news report of April 2026 and has not been verified. Confirm the current rules with the State Secretariat before you come.",
      },
    },
    gallery: {
      title: "Gallery",
      count: "photos",
      filter: "Filter by category",
      categories: {
        all: "All",
        presidency: "Presidency",
        palaces: "Palaces",
        occasions: "State Occasions",
        people: "People",
      },
      open: "Enlarge photo",
      previous: "Previous photo",
      next: "Next photo",
      photographer: "Photographer",
      license: "Credit and licence",
    },
    notFound: {
      code: "404",
      title: "Page not found",
      text: "The page you requested is unavailable or has moved. Use the links below to return to the homepage or browse published documents.",
      home: "Back to Homepage",
      news: "News & Press",
      archive: "Document Archive",
      english: "Beranda Bahasa Indonesia",
    },
  },
};

export const UI: Record<Lang, UiStrings> = { id, en };

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function withBase(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;

  return `${BASE}${normalized}`;
}

export function stripBase(pathname: string): string {
  if (!BASE) return pathname;

  if (pathname === BASE) return "/";

  if (pathname.startsWith(`${BASE}/`)) return pathname.slice(BASE.length);

  return pathname;
}

export function localePath(path: string, lang: Lang): string {
  const localized = lang === "id" ? path : `/en${path}`;

  return withBase(localized);
}

export function homePath(lang: Lang): string {
  return localePath("/", lang);
}

export function leaderPath(id: string, lang: Lang): string {
  return localePath(`/administrasi/${id}/`, lang);
}

export function creditsPath(lang: Lang): string {
  return localePath("/kredit-foto/", lang);
}

const LOCALES: Record<Lang, string> = { id: "id-ID", en: "en-GB" };

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(LOCALES[lang], { dateStyle: "long", timeZone: "UTC" }).format(date);
}
