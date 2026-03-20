export const RACE_INFO = {
  name: "Trail Alpes",
  date: "2026-06-20",
  distance: "76km",
  elevation: "5000D+",
};

export const EVENTS = [
  { date: "2026-04-18", label: "5km Route", emoji: "🏁", color: "amber", target: "18'–19'" },
  { date: "2026-04-26", label: "Backyard Ultra", emoji: "💀", color: "purple", target: "~56km" },
  { date: "2026-05-03", label: "Trail 11km", emoji: "🏔", color: "teal", target: "Top 30" },
  { date: "2026-06-20", label: "COURSE 76km", emoji: "🏆", color: "red", target: "76km / 5000D+" },
];

// Types: EF, VMA, TEMPO, RENFO, TRAIL, RANDO, WC, RACE, REPOS
export const PLAN = [
  // ── PHASE 1 ──────────────────────────────────────────────
  { phase: 1, phaseLabel: "Affûtage route + charge progressive", week: 1, weekLabel: "31 mar – 6 avr", date: "2026-03-31", day: "Lun", type: "REPOS", content: "", km: null, dp: null, note: "" },
  { phase: 1, week: 1, date: "2026-04-01", day: "Mar", type: "VMA",   content: "Fractionné 10×400m allure 5km — récup 1' — route", km: 8,  dp: null, note: "" },
  { phase: 1, week: 1, date: "2026-04-02", day: "Mer", type: "RENFO", content: "Escalier + gainage 45' — squats, fentes, planches", km: null, dp: null, note: "1× renfo/sem" },
  { phase: 1, week: 1, date: "2026-04-03", day: "Jeu", type: "EF",    content: "Footing récup route 50'", km: 10, dp: null, note: "" },
  { phase: 1, week: 1, date: "2026-04-04", day: "Ven", type: "REPOS", content: "", km: null, dp: null, note: "" },
  { phase: 1, week: 1, date: "2026-04-05", day: "Sam", type: "TEMPO", content: "3×2km allure 5km (3:45/km) — récup 2' — route", km: 12, dp: null, note: "" },
  { phase: 1, week: 1, date: "2026-04-06", day: "Dim", type: "TRAIL", content: "Sortie trail EF garrigue — plaisir, pas de chrono", km: 14, dp: 300, note: "" },

  { phase: 1, phaseLabel: null, week: 2, weekLabel: "7 – 13 avr", date: "2026-04-07", day: "Lun", type: "REPOS", content: "", km: null, dp: null, note: "Affûtage 5km" },
  { phase: 1, week: 2, date: "2026-04-08", day: "Mar", type: "VMA",   content: "6×600m allure 5km cible — récup 2' — route", km: 8,  dp: null, note: "" },
  { phase: 1, week: 2, date: "2026-04-09", day: "Mer", type: "RENFO", content: "Escalier + renfo léger 30'", km: null, dp: null, note: "" },
  { phase: 1, week: 2, date: "2026-04-10", day: "Jeu", type: "EF",    content: "Footing léger route 30'", km: 7, dp: null, note: "" },
  { phase: 1, week: 2, date: "2026-04-11", day: "Ven", type: "REPOS", content: "Récup active, marche", km: null, dp: null, note: "" },
  { phase: 1, week: 2, date: "2026-04-12", day: "Sam", type: "TEMPO", content: "2×1km allure race + strides — 30' total — route", km: 6, dp: null, note: "" },
  { phase: 1, week: 2, date: "2026-04-13", day: "Dim", type: "EF",    content: "Footing récup route 45'", km: 10, dp: null, note: "" },

  { phase: 1, week: 3, weekLabel: "14 – 20 avr", date: "2026-04-14", day: "Lun", type: "REPOS", content: "", km: null, dp: null, note: "🏁 5KM VEN 18/04" },
  { phase: 1, week: 3, date: "2026-04-15", day: "Mar", type: "EF",    content: "Footing léger route 30' — aucune intensité", km: 6, dp: null, note: "" },
  { phase: 1, week: 3, date: "2026-04-16", day: "Mer", type: "TEMPO", content: "4×200m strides route — activation vitesse, 20'", km: 5, dp: null, note: "" },
  { phase: 1, week: 3, date: "2026-04-17", day: "Jeu", type: "REPOS", content: "Veille de course", km: null, dp: null, note: "" },
  { phase: 1, week: 3, date: "2026-04-18", day: "Ven", type: "RACE",  content: "5KM ROUTE — Objectif 18'00–19'00 · allure 3:36–3:48/km", km: 5, dp: null, note: "🏁 COURSE", isEvent: true },
  { phase: 1, week: 3, date: "2026-04-19", day: "Sam", type: "EF",    content: "Récup active route 30'", km: 6, dp: null, note: "" },
  { phase: 1, week: 3, date: "2026-04-20", day: "Dim", type: "TRAIL", content: "Sortie trail EF garrigue — relance progressive", km: 16, dp: 300, note: "" },

  { phase: 1, week: 4, weekLabel: "21 – 27 avr", date: "2026-04-21", day: "Lun", type: "EF",    content: "Footing récup post-5km route 30'", km: 6, dp: null, note: "💀 BACKYARD SAM 25/04" },
  { phase: 1, week: 4, date: "2026-04-22", day: "Mar", type: "RENFO", content: "Escalier + renfo complet — dernier renfo avant Backyard", km: null, dp: null, note: "" },
  { phase: 1, week: 4, date: "2026-04-23", day: "Mer", type: "EF",    content: "Footing route 40' — jambes mobiles, aucun effort", km: 8, dp: null, note: "" },
  { phase: 1, week: 4, date: "2026-04-24", day: "Jeu", type: "REPOS", content: "Prépa Backyard — nutrition, matériel, sommeil++", km: null, dp: null, note: "" },
  { phase: 1, week: 4, date: "2026-04-25", day: "Ven", type: "REPOS", content: "Voyage / installation", km: null, dp: null, note: "" },
  { phase: 1, week: 4, date: "2026-04-26", day: "Sam", type: "RACE",  content: "BACKYARD ULTRA — ~56km max · 7km/200D+ par loop · EF STRICT · Alim 1×/h", km: 56, dp: 1600, note: "💀 BACKYARD", isEvent: true },
  { phase: 1, week: 4, date: "2026-04-27", day: "Dim", type: "REPOS", content: "Récup Backyard — marche douce, pas de course", km: null, dp: null, note: "" },

  // ── PHASE 2 ──────────────────────────────────────────────
  { phase: 2, phaseLabel: "Récupération Backyard + montée en trail", week: 5, weekLabel: "28 avr – 4 mai", date: "2026-04-28", day: "Lun", type: "REPOS", content: "J+2 Backyard", km: null, dp: null, note: "🏔 TRAIL 11KM SAM 03/05" },
  { phase: 2, week: 5, date: "2026-04-29", day: "Mar", type: "EF",    content: "Marche/footing récup route 30' — écoute du corps", km: 5, dp: null, note: "" },
  { phase: 2, week: 5, date: "2026-04-30", day: "Mer", type: "EF",    content: "Footing léger route 35' — si jambes lourdes: repos", km: 7, dp: null, note: "" },
  { phase: 2, week: 5, date: "2026-05-01", day: "Jeu", type: "REPOS", content: "Récup active", km: null, dp: null, note: "" },
  { phase: 2, week: 5, date: "2026-05-02", day: "Ven", type: "TEMPO", content: "3×400m activation allure trail — 20' route", km: 5, dp: null, note: "" },
  { phase: 2, week: 5, date: "2026-05-03", day: "Sam", type: "RACE",  content: "TRAIL 11KM Garrigues — Objectif Top 30 · départ prudent si jambes lourdes", km: 11, dp: 400, note: "🏔 COURSE", isEvent: true },
  { phase: 2, week: 5, date: "2026-05-04", day: "Dim", type: "EF",    content: "Footing récup route 40'", km: 8, dp: null, note: "" },

  { phase: 2, week: 6, weekLabel: "5 – 11 mai", date: "2026-05-05", day: "Lun", type: "REPOS", content: "Récup trail", km: null, dp: null, note: "🌿 TRAIL GARRIGUE 8–10/05" },
  { phase: 2, week: 6, date: "2026-05-06", day: "Mar", type: "RENFO", content: "Escalier intensif + renfo jambes — préparer les quadris", km: null, dp: null, note: "" },
  { phase: 2, week: 6, date: "2026-05-07", day: "Mer", type: "EF",    content: "Footing route 45' — mobilité avant WE trail", km: 9, dp: null, note: "" },
  { phase: 2, week: 6, date: "2026-05-08", day: "Jeu", type: "TRAIL", content: "Trail Garrigue J1 — sortie longue EF, D+ progressif", km: 22, dp: 1000, note: "🌿 Trail Garrigue" },
  { phase: 2, week: 6, date: "2026-05-09", day: "Ven", type: "TRAIL", content: "Trail Garrigue J2 — technique montée/descente", km: 20, dp: 900, note: "" },
  { phase: 2, week: 6, date: "2026-05-10", day: "Sam", type: "TRAIL", content: "Trail Garrigue J3 — sortie endurance, terrain varié", km: 18, dp: 800, note: "" },
  { phase: 2, week: 6, date: "2026-05-11", day: "Dim", type: "REPOS", content: "Récup active", km: null, dp: null, note: "" },

  { phase: 2, week: 7, weekLabel: "12 – 18 mai", date: "2026-05-12", day: "Lun", type: "REPOS", content: "Récup WE trail", km: null, dp: null, note: "" },
  { phase: 2, week: 7, date: "2026-05-13", day: "Mar", type: "VMA",   content: "8×400m + 2×1km allure trail — route", km: 10, dp: null, note: "" },
  { phase: 2, week: 7, date: "2026-05-14", day: "Mer", type: "RENFO", content: "Escalier + renfo excentrique — fentes bulgares, step-down", km: null, dp: null, note: "" },
  { phase: 2, week: 7, date: "2026-05-15", day: "Jeu", type: "EF",    content: "Footing route 1h EF", km: 12, dp: null, note: "" },
  { phase: 2, week: 7, date: "2026-05-16", day: "Ven", type: "REPOS", content: "", km: null, dp: null, note: "" },
  { phase: 2, week: 7, date: "2026-05-17", day: "Sam", type: "TRAIL", content: "Sortie trail technique 2h — montée/descente Pic St Loup", km: 20, dp: 700, note: "" },
  { phase: 2, week: 7, date: "2026-05-18", day: "Dim", type: "EF",    content: "Footing route récup 50'", km: 10, dp: null, note: "" },

  // ── PHASE 3 ──────────────────────────────────────────────
  { phase: 3, phaseLabel: "Blocs de charge — spécificité alpine", week: 8, weekLabel: "19 – 25 mai", date: "2026-05-19", day: "Lun", type: "REPOS", content: "", km: null, dp: null, note: "Charge haute" },
  { phase: 3, week: 8, date: "2026-05-20", day: "Mar", type: "VMA",   content: "6×600m côte + récup descente route — pente 10%", km: 10, dp: 400, note: "" },
  { phase: 3, week: 8, date: "2026-05-21", day: "Mer", type: "RENFO", content: "Escalier 20' + renfo complet 30' — nordic hamstring, step-down", km: null, dp: null, note: "" },
  { phase: 3, week: 8, date: "2026-05-22", day: "Jeu", type: "EF",    content: "Footing route EF 1h15", km: 14, dp: null, note: "" },
  { phase: 3, week: 8, date: "2026-05-23", day: "Ven", type: "REPOS", content: "Prépa WC Rando", km: null, dp: null, note: "" },
  { phase: 3, week: 8, date: "2026-05-24", day: "Sam", type: "TRAIL", content: "Trail technique 2h30 — alternance marche rapide / run D+", km: 22, dp: 900, note: "" },
  { phase: 3, week: 8, date: "2026-05-25", day: "Dim", type: "EF",    content: "Footing route 45' récup — active recovery avant WC", km: 9, dp: null, note: "" },

  { phase: 3, week: 9, weekLabel: "26 mai – 1 jun", date: "2026-05-26", day: "Lun", type: "REPOS", content: "", km: null, dp: null, note: "⛰️ WC RANDO 30/05–01/06" },
  { phase: 3, week: 9, date: "2026-05-27", day: "Mar", type: "EF",    content: "Footing route 40' — jambes légères", km: 8, dp: null, note: "" },
  { phase: 3, week: 9, date: "2026-05-28", day: "Mer", type: "RENFO", content: "Escalier 15' + mobilité 20' — maintien, pas de fatigue", km: null, dp: null, note: "" },
  { phase: 3, week: 9, date: "2026-05-29", day: "Jeu", type: "REPOS", content: "Voyage / installation", km: null, dp: null, note: "" },
  { phase: 3, week: 9, date: "2026-05-30", day: "Ven", type: "WC",    content: "WC Rando J1 — ~28km / 1700D+ — montées actives, bâtons", km: 28, dp: 1700, note: "⛰️ WC Rando" },
  { phase: 3, week: 9, date: "2026-05-31", day: "Sam", type: "WC",    content: "WC Rando J2 — ~30km / 1800D+ — jour le + chargé, gestion fatigue", km: 30, dp: 1800, note: "" },
  { phase: 3, week: 9, date: "2026-06-01", day: "Dim", type: "WC",    content: "WC Rando J3 — ~22km / 1500D+ — finir propre", km: 22, dp: 1500, note: "" },

  { phase: 3, week: 10, weekLabel: "2 – 8 juin", date: "2026-06-02", day: "Lun", type: "REPOS", content: "J+2 WC Rando", km: null, dp: null, note: "⬇️ WC TRAIL DESCENTE 6–7/06" },
  { phase: 3, week: 10, date: "2026-06-03", day: "Mar", type: "EF",   content: "Footing récup route 40' — bilan musculaire", km: 8, dp: null, note: "" },
  { phase: 3, week: 10, date: "2026-06-04", day: "Mer", type: "EF",   content: "Footing route 50' + strides — relance appuis trail", km: 10, dp: null, note: "" },
  { phase: 3, week: 10, date: "2026-06-05", day: "Jeu", type: "REPOS", content: "Voyage / installation", km: null, dp: null, note: "" },
  { phase: 3, week: 10, date: "2026-06-06", day: "Ven", type: "REPOS", content: "Récup avant WC", km: null, dp: null, note: "" },
  { phase: 3, week: 10, date: "2026-06-07", day: "Sam", type: "TRAIL", content: "WC Trail 20km — travail descente, technique, relâché, confiance", km: 20, dp: 1000, note: "⬇️ Dernier bloc" },
  { phase: 3, week: 10, date: "2026-06-08", day: "Dim", type: "TRAIL", content: "WC Trail 20km — descente + D+ — simulation fin de course", km: 20, dp: 1000, note: "" },

  // ── PHASE 4 ──────────────────────────────────────────────
  { phase: 4, phaseLabel: "Affûtage — Fraîcheur maximale", week: 11, weekLabel: "9 – 15 juin", date: "2026-06-09", day: "Lun", type: "REPOS", content: "J+2 WC trail", km: null, dp: null, note: "↘ Volume –35%" },
  { phase: 4, week: 11, date: "2026-06-10", day: "Mar", type: "EF",   content: "Footing route 35' — sensations?", km: 7, dp: null, note: "" },
  { phase: 4, week: 11, date: "2026-06-11", day: "Mer", type: "TEMPO", content: "2×1km allure trail race + 4 strides route — 25' total", km: 7, dp: null, note: "" },
  { phase: 4, week: 11, date: "2026-06-12", day: "Jeu", type: "REPOS", content: "", km: null, dp: null, note: "" },
  { phase: 4, week: 11, date: "2026-06-13", day: "Ven", type: "EF",   content: "Footing route léger 30'", km: 6, dp: null, note: "" },
  { phase: 4, week: 11, date: "2026-06-14", day: "Sam", type: "TRAIL", content: "Trail 1h — terrain similaire course, pas d'effort", km: 12, dp: 400, note: "" },
  { phase: 4, week: 11, date: "2026-06-15", day: "Dim", type: "EF",   content: "Footing route 35' — jambes légères++", km: 7, dp: null, note: "" },

  { phase: 4, week: 12, weekLabel: "16 – 20 juin", date: "2026-06-16", day: "Lun", type: "REPOS", content: "", km: null, dp: null, note: "🏆 COURSE SAM 20/06" },
  { phase: 4, week: 12, date: "2026-06-17", day: "Mar", type: "EF",   content: "Footing route 25' + 4 strides — activation", km: 5, dp: null, note: "" },
  { phase: 4, week: 12, date: "2026-06-18", day: "Mer", type: "REPOS", content: "Voyage vers les Alpes — récup, alimentation, sommeil++", km: null, dp: null, note: "" },
  { phase: 4, week: 12, date: "2026-06-19", day: "Jeu", type: "EF",   content: "Footing route 20' sur site — reconnaissance si possible", km: 4, dp: null, note: "" },
  { phase: 4, week: 12, date: "2026-06-20", day: "Ven", type: "REPOS", content: "Veille de course — nutrition, logistique. Dormir tôt.", km: null, dp: null, note: "" },
  { phase: 4, week: 12, date: "2026-06-21", day: "Sam", type: "RACE",  content: "76KM / 5000D+ — ALPES · EF montée · Descente relâchée · 200–250 cal/h", km: 76, dp: 5000, note: "🏆 OBJECTIF", isEvent: true },
  { phase: 4, week: 12, date: "2026-06-22", day: "Dim", type: "REPOS", content: "Récup post-course 🎉", km: null, dp: null, note: "" },
];
