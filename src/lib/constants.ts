import type { Currency, Level } from '@/types';

export const ROUTES = {
  home: '/',
  searchTask: '/chercher-une-tache',
  why: '/pourquoi-taskd',
  delegate: '/deleguer',
  newOffer: '/deleguer/offre/nouvelle',
  newTask: {
    info: '/deleguer/tache/nouvelle/taches',
    attachments: '/deleguer/tache/nouvelle/pieces-jointes',
    skills: '/deleguer/tache/nouvelle/competences',
    tests: '/deleguer/tache/nouvelle/tests',
  },
  login: '/connexion',
  signup: '/inscription',
  completeProfile: '/completer-profil',
  createCv: '/creer-cv',
  delegueur: {
    offers: '/delegueur/mes-offres',
    offer: (id: string) => `/delegueur/mes-offres/${id}`,
    applicant: (offerId: string, applicantId: string) => `/delegueur/mes-offres/${offerId}/postulants/${applicantId}`,
    findApplicant: '/delegueur/trouver-un-postulant',
    tracking: '/delegueur/suivi-de-taches',
    history: '/delegueur/historiques',
  },
  collaborateur: {
    offers: '/collaborateur/offres',
    offer: (id: string) => `/collaborateur/offres/${id}`,
    quiz: (id: string) => `/collaborateur/quiz/${id}`,
    quizResult: (id: string, score: number) => `/collaborateur/quiz/${id}/resultat?score=${score}`,
    tests: '/collaborateur/mes-tests',
    tracking: '/collaborateur/suivi-de-taches',
    history: '/collaborateur/historiques',
  },
} as const;

export const CURRENCIES: Currency[] = ['XOF', 'EUR', 'USD'];
export const LEVELS: Level[] = ['Débutant', 'Intermédiaire', 'Confirmé', 'Expert'];

export const SKILLS = [
  'Web Design', 'Java', 'Marketing', 'DevOps', 'Arduino', 'IA',
  'Developpement mobile', 'Intelligence artificielle', 'Datascience', 'UX/UI Design',
];

export const ACCEPTED_FILE_TYPES = ['jpg', 'png', 'pdf', 'docx', 'ppt'];
export const SESSION_COOKIE = 'taskd_session';
export const PASS_SCORE = 50;
