// lib/vaktet.js — cili rresht i kalendarit i takon një date.
//
// Rreshtat s'kanë vit ("31-Dec"), prandaj të dy vitet janë në faqe dhe rreshti
// zgjidhet sipas vitit të datës së kërkuar. Më 31 dhjetor "nesër" merret vetë
// nga kalendari i ri.
//
// Për vitin tjetër: riemërto vaktet-e-namazit.json me vitin që mbaron
// (p.sh. -2027), vendos të riun në vend të tij dhe rrite VITI_PARAPRAK.

import vaktet from "../data/vaktet-e-namazit.json";
import vaktetParaprak from "../data/vaktet-e-namazit-2026.json";

/** Datat deri në fund të këtij viti marrin kalendarin "-2026". */
const VITI_PARAPRAK = 2026;

const MUAJT_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Rreshti i kalendarit për `data`, i zhvendosur për `ditë` (1 = nesër, -1 = dje). */
export function vaktiPer(data, ditë = 0) {
  const d = new Date(data.getFullYear(), data.getMonth(), data.getDate() + ditë);
  const rreshtat = d.getFullYear() <= VITI_PARAPRAK ? vaktetParaprak : vaktet;
  const gjej = (dita) => rreshtat.find((v) => v.Date === `${dita}-${MUAJT_EN[d.getMonth()]}`);
  // Kalendari s'ka 29 shkurt: merren kohët e 28 shkurtit.
  return gjej(d.getDate()) ?? (d.getMonth() === 1 && d.getDate() === 29 ? gjej(28) : undefined) ?? rreshtat[0];
}
