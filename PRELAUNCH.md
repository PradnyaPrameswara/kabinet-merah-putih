# Pre-launch sign-off

Items that need a human decision before this site goes public. Last reviewed 23 December 2026. Only the project owner ticks items off.

## Blocking

- [ ] **Authorisation.** Written approval to publish as an official channel and to use the state emblem. The visible "Purwarupa" / "Prototype" badge and notices and the "Situs Resmi" utility-bar copy were removed at the project owner's direction on 23 December 2026. Until approval, keep `noindex` (`BaseLayout.astro`) and the footer line "Bukan situs resmi pemerintah." (`footer.disclosure` in `src/data/ui.ts`).
- [ ] **presidenri.go.id figures.** The site blocked direct access, so these come from search summaries. Compare each with the original page.

  | Claim | File |
  | --- | --- |
  | Growth of 5.47%, inflation of 3%, investment of Rp1,539 trillion (January–September 2026) | `documents/fakta-ekonomi-2026.md`, `priorities.json` |
  | Eight self-sufficient commodities, ahead of a four-year plan | `documents/fakta-swasembada-pangan.md`, `priorities.json` |
  | Rp23.97 trillion and 445,000 hectares handed over, 22 December 2026 | `documents/pengembalian-kawasan-hutan.md`, `priorities.json` |
  | Energy supply meeting in Hambalang, 20 December 2026 | `documents/pasokan-energi-nataru.md` |

- [ ] **Lead photograph.** The inauguration story uses a press photo from 23 November 2026, captioned as such. Replace it with an official photo of the 11 December inauguration: add it to `src/assets/photos` and `src/content/photos.json`, then change `photo` in `documents/pelantikan-wakil-presiden.md`.
- [ ] **Statement copy.** `statement` and `hero` in `src/data/ui.ts` were drafted for this prototype. The opening paraphrases the Preamble to the 1945 Constitution. The Palace must approve the wording in both languages.

## Check against a primary source

- [ ] **Prabowo Subianto's biography.** Dates match English Wikipedia, which contradicts itself on the academy graduation year (1970 in the introduction, 1974 in the body; the site uses 1974). Confirm with the State Secretariat.
- [ ] **Amran Sulaiman's biography.** From English Wikipedia only.
- [ ] **Merdeka Palace dates.** 1873 and 1879 match the State Secretariat and Wikipedia. Confirm the wording.
- [ ] **Wamena visit.** The date, 15 December 2026, is inferred from an ANTARA report.
- [ ] **5.4 million jobs.** The President's claim, reported by Beritasatu. The period it covers is unclear.
- [ ] **82.9 million meal recipients.** The 2026 target of the National Nutrition Agency, not a result.
- [ ] **Events dated from photo records.** The ASEAN summit, the Advisory Council appointment, the Brazil agreements and the 23 November statement rely on Wikimedia Commons descriptions. Find official releases.
- [ ] **Cabinet line-up** (`offices.json`, `/administrasi/`). Names come from one BeritaSatu article dated 2 October 2026. Replace with the State Secretariat's current list. Three posts are shown as awaiting confirmation:
  - Minister of Agriculture: vacant since 11 December 2026; no successor found as of 20 December.
  - Presidential Chief of Staff: the October holder was reportedly replaced in November by an acting head.
  - Cabinet Secretary: not in the source list.
  Five officials of ministerial rank were added from the same article: the heads of the National Nutrition Agency, State Intelligence Agency and National Police, the Attorney General and the TNI Commander. Confirm who belongs in that group.
- [ ] **English office titles.** Translated for the prototype. Confirm the official English names.
- [ ] **Regulations added for `/kinerja/`.** Perpres 115/2025, 1/2026, 4/2026 and 14/2026 and Inpres 1/2025. Numbers and dates come from BPK search results; the texts were not read in full. Check the short titles of 4/2026 and 14/2026. The archive is a selection, not a complete record: nothing after March 2026 is included.
- [ ] **Palace rooms and history** (`palace.json`, `/istana-merdeka/`). From English Wikipedia. Some press reports credit the Drossaers firm as contractor, not designer. Confirm where the heirloom flag is kept today.
- [ ] **Public visits** (`pages.palace.visit` in `src/data/ui.ts`). Visiting hours are shown as not confirmed. Rules come from one news article of 21 April 2026. Confirm schedule, address for requests and current status with the State Secretariat.
- [ ] **Photo dates in the gallery.** Taken from Wikimedia Commons metadata. The photo of the 81st TNI anniversary shows no date there because Commons says 1 October 2026 and the caption says 5 October.
- [ ] **Photos of earlier events.** `/istana-merdeka/` shows President Joko Widodo receiving an ambassador (2020), the homepage shows the 2021 Independence Day ceremony, and `/prioritas/` shows Tanjung Priok in 2006. Alt text gives the dates; the first also has a visible caption. Replace them with current official photos where possible.
- [ ] **Air Force honour guard photo.** Commons says "at the palace", 17 August 2026, without naming which palace. Confirm.
- [ ] **Official channels** (`/laman-resmi/`, `src/data/references.ts`). `presidenri.go.id` blocks automated checks, so open it by hand and compare its own list of social accounts. The YouTube channel describes itself as official. The Instagram account rests on October 2024 press reports and a Jakarta government fact-check. No X, Facebook or TikTok account is listed because none was confirmed.
- [ ] **SP4N-LAPOR!** (`/lapor/`). The managing bodies, SMS 1708, PANRB Regulation 5/2025, the steps and the 3, 5 and 10-day limits come from lapor.go.id on 23 December 2026. Other government pages count working days, and one describes the 5-day limit as an initial response only. Confirm with the Ministry of PANRB.
- [ ] **JDIH** (`/jdih/`). The description follows Perpres 33/2012 and the categories on jdih.setneg.go.id. Confirm the wording. Most regulation links go to the BPK database, not to JDIH Setneg.
- [ ] **English text.** Written for the prototype. Needs review by a professional translator, especially titles of regulations.

## Before going live

- [ ] **Photo rights.** Confirm each licence on `/kredit-foto/` and ask the Palace for originals where possible.
- [ ] **Footer copyright line.** "© 2026 Kabinet Merah Putih" names the cabinet as rights holder. Confirm the correct holder.
- [ ] **Privacy and accessibility pages.** Drafted from how the site works today. Have them reviewed.
- [ ] **Newsletter.** Connect a service with a privacy notice, or remove the form. It currently sends and stores nothing.
- [ ] **UI SDK.** `@ui-sdk/react` is a beta release. Recheck the archive filter after each upgrade.
- [ ] **Accessibility.** Test with a screen reader and by keyboard. Only automated and visual checks have been done.
