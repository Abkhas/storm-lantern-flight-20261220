// STORM LANTERN entrypoint. At submit time the fresh make.fun kit starter
// replaces this file: it imports buildDossier from vendor/ and writes
// dossier.json from index.html + screenshots/. Do not hand-write
// dossier.json; the gate rebuilds it byte-for-byte with the kit library.
export const ENTRY = {
  title: "STORM LANTERN — press 14.8 NM for $900 or hide 6.2 NM for $320",
  screenshots: [
    "screenshots/01-cover.png",
    "screenshots/02-chase.png",
    "screenshots/03-touchdown.png",
    "screenshots/04-debrief.png",
  ],
};
