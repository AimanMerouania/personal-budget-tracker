import { describe, expect, it } from 'vitest';
import { Transaction } from '../types';
import { depensesParCategorie, duMois, moyenneMensuelle, total } from './calculs';

const transaction = (
  montant: number,
  date: Date,
  categorie = 'Alimentation',
  type: Transaction['type'] = 'depense',
): Transaction => ({ id: `${montant}`, montant, categorie, description: '', date: date.toISOString(), type });

const janvier = new Date(2027, 0, 15);
const transactions = [
  transaction(30, new Date(2027, 0, 1, 0, 30)),
  transaction(20, new Date(2027, 0, 31, 23, 30), 'Transport'),
  transaction(100, new Date(2026, 11, 31, 23, 30)),
  transaction(50, new Date(2026, 0, 15)),
  transaction(2000, janvier, 'Salaire', 'revenu'),
];

describe('duMois', () => {
  it('garde le mois en cours, du premier au dernier jour', () => {
    expect(duMois(transactions, janvier).map((t) => t.montant)).toEqual([30, 20, 2000]);
  });

  it('ne confond pas deux années', () => {
    expect(duMois(transactions, janvier)).not.toContainEqual(transactions[3]);
  });
});

describe('total et catégories', () => {
  it('sépare les dépenses des revenus', () => {
    expect(total(duMois(transactions, janvier), 'depense')).toBe(50);
    expect(total(duMois(transactions, janvier), 'revenu')).toBe(2000);
  });

  it('additionne les dépenses par catégorie, sans les revenus', () => {
    expect(depensesParCategorie(transactions)).toEqual({ Alimentation: 180, Transport: 20 });
  });
});

describe('moyenneMensuelle', () => {
  it('compte seulement les mois avec une dépense', () => {
    expect(moyenneMensuelle(transactions)).toBeCloseTo(200 / 3);
  });

  it('vaut zéro sans dépense', () => {
    expect(moyenneMensuelle([])).toBe(0);
  });
});
