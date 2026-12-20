# STORM LANTERN — press for the clinic, or hide and live

![cover](screenshots/01-cover.png)

A seaplane medevac flight game. Every leg is one priced decision:
**1 PRESS** 14.8 NM to Vela Clinic for $900 (fever 104.1°) through the
storm, or **2 HIDE** 6.2 NM to Kala Cove for $320 and wait it out.

Throttle is the second lever, and it is real: burn grows with throttle
squared, so a full 3.2 t tank reaches **12.0 NM at 100%** (not enough)
but **18.1 NM at 62%** (enough). The reach lines are painted on the
water between the giant dials. Your starboard float is cracked 38% —
repairs are charged per system in the delivered ledger, so land
gentle (78 KT, 200 FT) or pay for it.

36 legs, 24 ports, 18 hazards — counted on the cover HUD, beside a
giant compass heading tape (HDG 047°, clinic bug 052°) and four
detailed dials (limit arcs, tick numerals, digital windows). The
cover composition stays open — lighthouse, windmill, storm shaft —
with the depth compressed into two slim chips and the small row:
**5 work kinds** (medevac fever clock, freight +12% burn, mail
deadline, pax bank limit, survey photo band; leg counts + **48
generated landing strips**, 2 per port, in the work chip), **3
damage systems** (floats 38%, wing 22% bank drift, tail 14% heading
wobble; repair total -$272 in the damage chip, per-system $ in the
ledger), a **fuel planner** pricing 50/62/75/100% throttle against
the leg (chase shot), a **landing profile** naming the generated
strip with glide gate 78 KT / 200 FT and touchdown zone (touchdown
shot), and the signature **storm-lantern chain** living in the
world: 12 lanterns on posts mark the safe water, lit ones glow and
reflect, relit ones ring green, the storm blows 5 dark on the press
route with DARK +$40 tags — fly level past a dark one to relight
it, cross it banked and the reef scrapes your floats. Ledger:
$900 pay + $160 lantern bonus - $62 fuel - $272 repairs = **$726
net** (debrief shot). The world is a shaded perspective valley:
converging water lane, field patches, beach/cliff shorelines,
faceted snow-capped ridges.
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
