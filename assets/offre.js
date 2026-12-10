/* Termes d’offre EXIOR. Seule source des montants, du délai et du paiement.
   Décision Guillaume, 19.11.2026. Le document 01 fixe les phrases publiques. */
var EXIOR_OFFRE = {
  marque: "EXIOR",
  produit: "EXIOR Architecture",
  prix: "990\u00a0€",
  prixHt: "990\u00a0€",
  prixMontant: "990",
  devise: "EUR",
  paiement: "paiement unique",
  delai: "7 jours ouvrés",
  declencheur: "après paiement et dossier complet",
  perimetre: "Collecte, cartographie du périmètre convenu, analyse économique, alternatives, architecture cible, plan de transformation, proposition de déploiement et proposition d’exploitation.",
  hors: "Le déploiement et l’exploitation ne sont pas inclus. Aucun achat supplémentaire n’est obligatoire.",
  cta: "Commander mon architecture — 990 €",
  stripe: "https://buy.stripe.com/fZu5kC0Zqenp5VF6h77IY05",
  email: "exior.tech@gmail.com"
};

function exiorEsc(value) {
  return String(value).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
