import { Transaction } from '../types';

export const CATEGORIES = ['Alimentation', 'Transport', 'Loisirs', 'Factures', 'Shopping'];

const cleDuMois = (date: Date) => `${date.getFullYear()}-${date.getMonth()}`;

/** Les transactions du mois de `maintenant`, au calendrier local. */
export function duMois(transactions: Transaction[], maintenant = new Date()) {
  const mois = cleDuMois(maintenant);
  return transactions.filter((t) => cleDuMois(new Date(t.date)) === mois);
}

export function total(transactions: Transaction[], type: Transaction['type']) {
  return transactions.filter((t) => t.type === type).reduce((somme, t) => somme + t.montant, 0);
}

export function depensesParCategorie(transactions: Transaction[]) {
  const sommes: Record<string, number> = {};
  for (const t of transactions) {
    if (t.type === 'depense') sommes[t.categorie] = (sommes[t.categorie] ?? 0) + t.montant;
  }
  return sommes;
}

/** Moyenne sur les seuls mois qui ont au moins une dépense. */
export function moyenneMensuelle(transactions: Transaction[]) {
  const mois = new Set(
    transactions.filter((t) => t.type === 'depense').map((t) => cleDuMois(new Date(t.date))),
  );
  return total(transactions, 'depense') / Math.max(mois.size, 1);
}
