// DummyJSON liefert die Preise in US-Dollar. Der Shop rechnet in Schweizer Franken.
// Fester Kurs (Stand Dezember 2026: 1 USD ≈ 0.82 CHF). Bei Bedarf hier anpassen.
export const USD_TO_CHF = 0.82;

// Rechnet USD in CHF um und rundet auf 5 Rappen, wie in der Schweiz üblich.
export function toChf(usd) {
  return Math.round(usd * USD_TO_CHF * 20) / 20;
}
