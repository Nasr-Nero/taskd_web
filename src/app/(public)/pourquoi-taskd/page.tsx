import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Pourquoi TaskD' };

const reasons = [
  { title: 'Des candidats évalués', text: 'Chaque postulant passe un quiz conçu par le délégueur : vous comparez des scores, pas seulement des CV.' },
  { title: 'Un budget maîtrisé', text: 'Vous fixez une plage de budget par tâche, en XOF, et vous voyez tout de suite qui y répond.' },
  { title: 'Un suivi clair', text: 'Offres, candidatures, tâches en cours et historique : tout est au même endroit.' },
];

export default function WhyPage() {
  return (
    <div className="page-container pt-8">
      <h1 className="page-title max-w-[700px]">Pourquoi choisir TaskD</h1>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {reasons.map((r) => (
          <section key={r.title} className="card p-8">
            <h2 className="font-display text-xl font-bold">{r.title}</h2>
            <p className="mt-3 leading-7 text-muted">{r.text}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
