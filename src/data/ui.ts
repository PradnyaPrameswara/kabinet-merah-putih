import type { Lang } from "@/types";

const id = {
  notice: "Situs Resmi Pemerintahan Republik Indonesia — Istana Kepresidenan",
  prototype: "Purwarupa",
  prototypeNote:
    "Purwarupa desain. Belum disahkan sebagai kanal resmi. Rujuk presidenri.go.id untuk informasi resmi.",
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
    read: "Baca selengkapnya",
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
    text: "Dokumen resmi, lembar fakta, dan pidato.",
    filter: "Saring menurut jenis",
    all: "Semua",
    search: "Cari dokumen",
    empty: "Tidak ada dokumen yang cocok. Ubah kata kunci atau pilih jenis lain.",
    shown: "dokumen ditampilkan",
  },
  palace: {
    title: "Istana Merdeka",
    text: "Dibangun mulai 1873 dan selesai pada 1879, Istana Merdeka menghadap Lapangan Merdeka di jantung Jakarta. Di halamannya, bendera Merah Putih dikibarkan setiap 17 Agustus.",
    facts: [
      { value: "1873", label: "pembangunan dimulai" },
      { value: "1879", label: "bangunan selesai" },
      { value: "17 Agustus", label: "upacara kemerdekaan tahunan" },
    ],
  },
  gallery: {
    title: "Istana & Kebudayaan",
    credits: "Kredit foto",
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
    complaints: "Lapor! Pengaduan Rakyat",
    officialSite: "Laman resmi Presiden",
    address: "Jalan Medan Merdeka Utara, Jakarta Pusat",
    rights: "Hak cipta © 2026 Istana Kepresidenan Republik Indonesia",
    builtBy: "Purwarupa dibuat oleh",
  },
  newsletter: {
    title: "Kabar dari Istana",
    text: "Ringkasan mingguan pernyataan dan kebijakan.",
    label: "Alamat surel",
    placeholder: "nama@contoh.id",
    submit: "Berlangganan",
    done: "Layanan ini belum aktif pada purwarupa. Alamat Anda tidak dikirim atau disimpan.",
  },
  detail: { back: "Kembali ke beranda", source: "Sumber", milestones: "Riwayat singkat" },
  pages: {
    overview: "Ikhtisar",
    overviewText: "Pimpinan dan susunan kabinet",
    administration: {
      title: "Administrasi",
      text: "Presiden memegang kekuasaan pemerintahan menurut Undang-Undang Dasar. Dalam menjalankan tugasnya, Presiden dibantu oleh Wakil Presiden dan para menteri.",
      jump: "Langsung ke",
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
      updated: "Diperbarui",
      archive: "Arsip berita",
      results: "Hasil pencarian",
    },
    actions: {
      title: "Kinerja & Aksi",
      text: "Register peraturan dan instruksi Presiden. Setiap entri bertaut ke dokumen sumber.",
      total: "Regulasi dalam arsip",
      period: "Tahun",
      year: "Saring menurut tahun",
      allYears: "Semua tahun",
      columns: { number: "Nomor", date: "Tanggal", title: "Tentang", type: "Jenis", source: "Sumber" },
      search: "Cari nomor atau judul",
      empty: "Tidak ada regulasi yang cocok. Ubah kata kunci atau pilih jenis dan tahun lain.",
    },
    priorities: {
      title: "Prioritas Nasional",
      statement: "Empat pilar bagi Indonesia yang mandiri dan sejahtera",
      strip: "Daftar pilar",
      highlights: "Pokok kebijakan",
      related: "Berita dan aksi terkait",
    },
    palace: {
      title: "Istana Merdeka",
      kicker: "Jalan Medan Merdeka Utara, Jakarta",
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
      kicker: "Arsip foto",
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
  },
};

export type UiStrings = typeof id;

const en: UiStrings = {
  notice: "Official Website of the Government of Indonesia — Presidential Palace",
  prototype: "Prototype",
  prototypeNote:
    "Design prototype. Not yet authorised as an official channel. See presidenri.go.id for official information.",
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
    read: "Read more",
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
    text: "Official documents, fact sheets and remarks.",
    filter: "Filter by type",
    all: "All",
    search: "Search documents",
    empty: "No matching documents. Change the keyword or pick another type.",
    shown: "documents shown",
  },
  palace: {
    title: "Merdeka Palace",
    text: "Begun in 1873 and completed in 1879, Merdeka Palace faces Merdeka Square in the heart of Jakarta. The national flag is raised on its grounds every 17 August.",
    facts: [
      { value: "1873", label: "construction began" },
      { value: "1879", label: "building completed" },
      { value: "17 August", label: "annual independence ceremony" },
    ],
  },
  gallery: {
    title: "Palace & Culture",
    credits: "Photo credits",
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
    complaints: "Lapor! public complaints",
    officialSite: "The President’s official site",
    address: "Jalan Medan Merdeka Utara, Central Jakarta",
    rights: "Copyright © 2026 Presidential Palace of the Republic of Indonesia",
    builtBy: "Prototype built by",
  },
  newsletter: {
    title: "News from the Palace",
    text: "A weekly summary of statements and policy.",
    label: "Email address",
    placeholder: "name@example.com",
    submit: "Subscribe",
    done: "This service is not active in the prototype. Your address was not sent or stored.",
  },
  detail: { back: "Back to home", source: "Source", milestones: "Timeline" },
  pages: {
    overview: "Overview",
    overviewText: "Leadership and the cabinet",
    administration: {
      title: "The Administration",
      text: "The President holds the power of government under the Constitution. In carrying out those duties, the President is assisted by the Vice President and the ministers.",
      jump: "Jump to",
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
      updated: "Updated",
      archive: "News archive",
      results: "Search results",
    },
    actions: {
      title: "Presidential Actions",
      text: "A register of presidential regulations and instructions. Every entry links to its source document.",
      total: "Regulations on file",
      period: "Years",
      year: "Filter by year",
      allYears: "All years",
      columns: { number: "Number", date: "Date", title: "Subject", type: "Type", source: "Source" },
      search: "Search number or title",
      empty: "No matching regulations. Change the keyword or pick another type or year.",
    },
    priorities: {
      title: "National Priorities",
      statement: "Four pillars for a self-reliant and prosperous Indonesia",
      strip: "List of pillars",
      highlights: "Policy highlights",
      related: "Related news and actions",
    },
    palace: {
      title: "Merdeka Palace",
      kicker: "Jalan Medan Merdeka Utara, Jakarta",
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
      kicker: "Photo archive",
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
