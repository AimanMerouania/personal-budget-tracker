import { CATEGORIES } from '../utils/calculs';

/** Une couleur fixe par catégorie : elle ne change pas quand une autre disparaît. */
const COULEURS: Record<string, string> = {
  Alimentation: '#2a78d6',
  Transport: '#008300',
  Loisirs: '#e87ba4',
  Factures: '#eda100',
  Shopping: '#1baf7a',
};
const AUTRE = '#64748b';

const RAYON = 70;
const TOUR = 2 * Math.PI * RAYON;

const euros = (montant: number) => montant.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });

export default function GraphiqueDepenses({ sommes }: { sommes: Record<string, number> }) {
  const parts = Object.entries(sommes)
    .filter(([, montant]) => montant > 0)
    .sort(([a], [b]) => CATEGORIES.indexOf(a) - CATEGORIES.indexOf(b));
  const totalDepenses = parts.reduce((somme, [, montant]) => somme + montant, 0);

  if (totalDepenses === 0) return <p className="text-gray-500">Aucune dépense ce mois-ci.</p>;

  let debut = 0;
  return (
    <div className="w-full flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-6">
      <svg viewBox="0 0 180 180" className="w-44 h-44 shrink-0" role="img" aria-label={`Dépenses du mois : ${euros(totalDepenses)}`}>
        {parts.map(([categorie, montant]) => {
          const longueur = (montant / totalDepenses) * TOUR;
          // Un petit blanc sépare les parts, sauf quand il n'y en a qu'une.
          const visible = parts.length > 1 ? Math.max(longueur - 2, 1) : longueur;
          const depart = debut;
          debut += longueur;
          return (
            <circle
              key={categorie}
              cx="90"
              cy="90"
              r={RAYON}
              fill="none"
              stroke={COULEURS[categorie] ?? AUTRE}
              strokeWidth="26"
              strokeDasharray={`${visible} ${TOUR - visible}`}
              strokeDashoffset={-depart}
              transform="rotate(-90 90 90)"
            >
              <title>{`${categorie} : ${euros(montant)}`}</title>
            </circle>
          );
        })}
        <text x="90" y="96" textAnchor="middle" className="fill-gray-900 text-base font-bold">
          {euros(totalDepenses)}
        </text>
      </svg>
      <ul className="w-full space-y-2 text-sm">
        {parts.map(([categorie, montant]) => (
          <li key={categorie} className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: COULEURS[categorie] ?? AUTRE }} />
            <span className="grow">{categorie}</span>
            <span className="font-medium whitespace-nowrap">{euros(montant)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
