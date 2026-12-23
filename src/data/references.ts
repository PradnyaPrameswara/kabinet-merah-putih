import type { Localized } from "@/types";

interface Reference {
  name: string;
  href: string;
  note: Localized;
}

/* Official sources listed at the foot of the reference pages in the footer menu. */
export const REFERENCES = {
  jdih: [
    {
      name: "jdih.setneg.go.id",
      href: "https://jdih.setneg.go.id/",
      note: { id: "JDIH Kementerian Sekretariat Negara", en: "Legal database of the Ministry of State Secretariat" },
    },
    {
      name: "peraturan.bpk.go.id",
      href: "https://peraturan.bpk.go.id/",
      note: { id: "Basis data peraturan Badan Pemeriksa Keuangan", en: "Regulation database of the Audit Board" },
    },
    {
      name: "jdihn.go.id",
      href: "https://jdihn.go.id/",
      note: { id: "Portal JDIH Nasional", en: "National JDIH portal" },
    },
    {
      name: "Perpres 33/2012",
      href: "https://peraturan.bpk.go.id/Details/41277/perpres-no-33-tahun-2012",
      note: { id: "Dasar hukum JDIH Nasional", en: "Legal basis of the national network" },
    },
  ],
  officialSite: [
    {
      name: "presidenri.go.id",
      href: "https://presidenri.go.id/",
      note: { id: "Laman resmi Presiden Republik Indonesia", en: "Official website of the President of Indonesia" },
    },
    {
      name: "setneg.go.id",
      href: "https://www.setneg.go.id/",
      note: { id: "Kementerian Sekretariat Negara", en: "Ministry of State Secretariat" },
    },
    {
      name: "YouTube: Sekretariat Presiden",
      href: "https://www.youtube.com/@SekretariatPresiden",
      note: {
        id: "Saluran resmi Sekretariat Presiden, dikelola oleh Biro Pers, Media, dan Informasi",
        en: "Official channel of the Presidential Secretariat, run by its press bureau",
      },
    },
    {
      name: "Instagram: @presidenrepublikindonesia",
      href: "https://www.instagram.com/presidenrepublikindonesia/",
      note: {
        id: "Akun lembaga kepresidenan, bukan akun pribadi Presiden",
        en: "Account of the presidency as an institution, not a personal account",
      },
    },
  ],
  complaints: [
    {
      name: "lapor.go.id",
      href: "https://www.lapor.go.id/",
      note: { id: "Kirim dan pantau laporan", en: "Submit and track a report (in Indonesian)" },
    },
    {
      name: "lapor.go.id/about",
      href: "https://www.lapor.go.id/about",
      note: { id: "Penjelasan resmi tentang SP4N-LAPOR!", en: "Official description of SP4N-LAPOR! (in Indonesian)" },
    },
    {
      name: "ombudsman.go.id",
      href: "https://ombudsman.go.id/",
      note: { id: "Ombudsman Republik Indonesia, pengawas pelayanan publik", en: "The Ombudsman, which oversees public services" },
    },
  ],
} satisfies Record<string, Reference[]>;
