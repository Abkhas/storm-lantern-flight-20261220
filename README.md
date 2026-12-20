# STORM LANTERN — press for the clinic, or hide and live

[![make.fun](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/c/best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/Abkhas/storm-lantern-flight-20261220/rank.svg)](https://make.fun/c/best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/Abkhas/storm-lantern-flight-20261220/reward.svg)](https://make.fun/c/best-flight-game-20261219-1200)

Entry for [best-flight-game-20261219-1200](https://make.fun/bounty/best-flight-game-20261219-1200) on make.fun.

![cover](screenshots/1-cover.jpg)

A seaplane medevac flight game, iter11 cover (timed discipline
fork priced kt/$/s, swapped in for the throttle bar, chips and
flank dials — fewer cover elements, bigger chase aircraft/ring). Every leg is one
priced decision: **1 PRESS** 14.8 NM to Vela Clinic for $900 (fever
104.1°) through the storm, or **2 HIDE** 6.2 NM to Kala Cove for $320
and wait it out.

Flight state is one giant readout bar — **SPD 98 KT · HDG
047°→052° · ALT 840 FT** (ALT the biggest number on the bar) — and
an **18 KT crosswind** bends in off the storm side and drifts you
off the lane: bank into it to hold the turn to the clinic. The **bank arc**
over the wings is green to the 18° lantern-relight limit, amber to
the 24° pay limit, red beyond; steep bank bleeds speed (**-4 KT** at
18°) and climb. One **throttle bar** prices the energy decision:
burn grows with throttle squared, so a full 3.2 t tank reaches
**18.1 NM at 62%** (enough) but only **12.0 NM at 100%** (dry).
Breadth is ONE slim campaign strip along the bottom — all 36 legs as
dots coloured by work kind, current leg ringed, **36 LEGS · 24 PORTS ·
5 WORK · 48 STRIPS**. The bottom bar is the **timed** in-flight
discipline fork, priced in **kt/$/s**: the **840 FT clear slot**
(ALT, the giant readout) closes into smoke at 3.0 NM flown —
**SLOT CLOSES 66s** on the cover — and you must pick before it
shuts: **S sink into SMOKE 400 FT, -$80, keeps 98 KT, +0s** (murk
hides half the dark lantern chain: 2 relights lost) or **W climb
into ICE 1400 FT, -$75, drops to 86 KT (-12 KT drag), +76s late**
on the fever clock (+18% burn cuts reach 18.1 to 15.3 NM, wing
ice +9%). Near-equal on the clinic leg; smoke wins short shelter
legs, ice cannot reach on long ones, and dithering past the
countdown closes the slot into smoke for you. Ahead above
the nose, the gold lantern ring stands with sky through it and the
water runway spills out below it toward you, the chase aircraft
filling the frame — the storm-lantern
chain living in the world: 12 lanterns mark the safe water, the
storm blows 5 dark on the press route, fly level (≤18°) past a dark
one to relight it for +$40, cross it banked and the reef scrapes
your floats. Behind the sparse cover the model still carries 5 work
kinds (medevac fever clock, freight +12% burn, mail deadline, pax
bank limit, survey photo band), 48 generated landing strips, 3
damage systems (floats/wing/tail) and a fuel planner.

The three small-row shots are single-giant-proof posters, legible at
sheet size: **62% → 18.1 NM ✓ / 100% → 12.0 NM ✕**, **TOUCHDOWN
78 KT · gentle +2% float vs hard +26%**, and the delivered ledger
**$900 + $160 − $334 = NET $726**. Skilled play (62% throttle, bank
discipline, gentle landings, press only when reachable) banks a
profit across the season; blind full-throttle pressing loses money —
both proven by the built-in bot test (`game/index.html?test=1`, checks
include wind-drift cancellation at 24° bank and bank energy bleed).

## Controls
- `1` / `2` — choose PRESS / HIDE fork
- `↑` `↓` — throttle · `←` `→` — bank (into the wind)
- `W` — climb into icing 1400 FT · `S` — sink into smoke 400 FT
- `Enter` — land when the lane is ahead, then next leg
- `R` — restart leg · click plaques to choose

## Run
Open `game/index.html` in any browser. No build step, no dependencies.
Shot poses: `?scene=cover|chase|touchdown|debrief`, proof: `?test=1`.

VM in-session authored rewrite, iter11 (timed kt/$/s fork swapped
for throttle bar + chips + flank dials, bigger chase/ring), 20 Dec
2026. MIT licensed.
