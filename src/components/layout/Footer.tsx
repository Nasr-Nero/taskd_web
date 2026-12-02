import Link from 'next/link';
import { Facebook, Linkedin, Twitter } from 'lucide-react';
import { Logo } from './Logo';

const columns = [
  { title: 'A propos', links: ['Qui sommes nous', 'Ce que nous proposons', 'Fonctionnement', 'Nouveauté'] },
  { title: 'Termes', links: ['Confidentialité et sécurité', 'Conditions d’utilisation', 'Informations supplémentaires', 'Devis d’échange'] },
  { title: 'Partenaires', links: ['MTN', 'Google', 'Alibaba', 'Amazon'] },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="page-container grid gap-10 pb-6 pt-10 md:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-12 text-base">Suivez-nous sur :</p>
          <div className="mt-4 flex gap-3">
            {[Facebook, Linkedin, Twitter].map((Icon, i) => (
              <a key={i} href="#" aria-label="Réseau social" className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h2 className="font-display text-base font-bold">{col.title}</h2>
            <ul className="mt-8 space-y-4">
              {col.links.map((l) => (
                <li key={l}><Link href="#" className="text-base text-white/90 hover:text-white">{l}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="page-container border-t border-white/25 py-8 text-center text-base text-white/70">
        © {new Date().getFullYear()} TaskD, tous droits réservés
      </div>
    </footer>
  );
}
