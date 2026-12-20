# STORM LANTERN — press for the clinic, or hide and live

![cover](screenshots/01-cover.png)

A seaplane medevac flight game. Every leg is one priced decision:
**1 PRESS** 14.8 NM to Vela Clinic for $900 (fever 104.1°) through the
storm, or **2 HIDE** 6.2 NM to Kala Cove for $320 and wait it out.

Throttle is the second lever, and it is real: burn grows with throttle
squared, so a full 3.2 t tank reaches **12.0 NM at 100%** (not enough)
but **18.1 NM at 62%** (enough). The reach lines are painted on the
water between the giant dials. Your starboard float is cracked 38% —
repair is float% × $3, charged in the delivered ledger, so land gentle
(78 KT, 200 FT) or pay for it.

36 legs, 24 ports, 18 hazards — counted on the cover HUD, beside a
giant compass heading tape (HDG 047°, clinic bug 052°) and four
detailed dials (limit arcs, tick numerals, digital windows). The
world is a shaded perspective valley: converging water lane, field
patches, beach/cliff shorelines, faceted snow-capped ridges.
Skilled play (62% throttle, gentle
landings, press only when reachable) banks a profit across the season;
blind full-throttle pressing loses money — both proven by the built-in
bot test (`index.html?test=1`).

## Controls
- `1` / `2` — choose PRESS / HIDE fork
- `↑` `↓` — throttle · `←` `→` — bank
- `Enter` — land when the lane is ahead, then next leg
- `G` — guide line · `R` — restart leg · click plaques to choose

## Run
Open `index.html` in any browser. No build step, no dependencies.
Shot poses: `?scene=cover|chase|touchdown|debrief`, proof: `?test=1`.

VM in-session authored rewrite, 20 Dec 2026. MIT licensed.
