// Données de démonstration. Remplacez par les appels API dans src/features/*/api.ts
import type { Applicant, Offer, Quiz, Review, Task } from '@/types';

const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum.';

const SKILLS = ['Web Design', 'Java', 'Marketing', 'DevOps', 'Developpement mobile'];

const tasks: Task[] = ['Back-End Developer', 'Maintenance DevOps', 'Front-End Developer'].map((title, i) => ({
  id: `t${i + 1}`,
  title,
  description: LOREM,
  deadline: '2027-01-15',
  skills: SKILLS,
  level: 'Expert',
  budget: { currency: 'XOF', min: 30000, max: 60000 },
  attachments: [],
}));

const OFFER_IMAGES = [
  '/images/offers/offer-1.png',
  '/images/offers/offer-2.png',
  '/images/offers/offer-3.png',
  '/images/offers/offer-4.png',
];

export const offers: Offer[] = Array.from({ length: 6 }, (_, i) => ({
  id: `o${i + 1}`,
  title: 'Conception de site web',
  description: LOREM,
  image: OFFER_IMAGES[i % OFFER_IMAGES.length],
  budget: { currency: 'XOF', min: 30000, max: 60000 },
  deadline: '2027-01-15',
  skills: SKILLS,
  delegator: 'JAGOU Karis',
  tasks,
}));

const reviews: Review[] = [
  { id: 'r1', author: 'GADO Renée', authorRole: 'Expert en cybersécurité', rating: 4, date: 'Aujourd’hui, 09:27', comment: LOREM },
  { id: 'r2', author: 'ADAMA Traoré', authorRole: 'DG de la banque TANG', rating: 3, date: 'Aujourd’hui, 09:27', comment: LOREM },
  { id: 'r3', author: 'AISSATOU Tama', authorRole: 'Assistante clientèle', rating: 4, date: 'Aujourd’hui, 09:27', comment: LOREM },
  { id: 'r4', author: 'ADAMA Traoré', authorRole: 'DG de la banque TANG', rating: 3, date: 'Aujourd’hui, 09:27', comment: LOREM },
];

export const reviewsMock = reviews;

const mk = (id: string, name: string, score: number): Applicant => ({
  id,
  name,
  title: 'Expert en cybersécurité',
  avatar: '/images/illustrations/woman.png',
  email: 'jimhessanon@gmail.com',
  phone: '+229 61000000',
  rating: 4.0,
  reviewCount: 54,
  bio: LOREM,
  quizScore: score,
  stats: { tasksDone: 45, recommendations: 45, hoursWorked: 45 },
  reviews,
  experiences: Array.from({ length: 3 }, (_, k) => ({
    id: `e${k}`, company: 'JFRH Enterprise', position: 'Expert en cybersécurité', period: 'Septembre 2017 - Aujourd’hui',
  })),
  education: [
    { id: 'f1', company: 'Ecole polytechnique d’abomey Calavi', position: 'Diplôme d’ingénieur informatique', period: 'Septembre 2017 - Aujourd’hui' },
    { id: 'f2', company: 'Ecole secondaire les rois', position: 'Obtention du Baccalauréat', period: 'Septembre 2017 - Aujourd’hui' },
  ],
});

export const applicants: Applicant[] = [
  mk('a1', 'DASILVA Elene', 65),
  mk('a2', 'DOMINGO Fulgence', 45),
  mk('a3', 'AZIFAN Rose', 15),
  mk('a4', 'TAKO Bernice', 65),
  mk('a5', 'HESSANON Jim', 65),
  mk('a6', 'DASILVA Elene', 65),
];

export const quizMock: Quiz = {
  id: 'q1',
  title: 'Quiz réseaux',
  questions: [
    {
      id: 'qq1',
      prompt: 'Quel est le terme de réseautage utilisé à la fois pour désigner les répéteurs multiports et un dispositif au centre d’un réseau à topologie en étoile ?',
      options: [
        { id: 'a', label: 'Pont' },
        { id: 'b', label: 'Port' },
        { id: 'c', label: 'Concentrateur', correct: true },
      ],
    },
    {
      id: 'qq2',
      prompt: 'Quel protocole attribue automatiquement une adresse IP à un appareil ?',
      options: [
        { id: 'a', label: 'DNS' },
        { id: 'b', label: 'DHCP', correct: true },
        { id: 'c', label: 'FTP' },
      ],
    },
    {
      id: 'qq3',
      prompt: 'Combien de couches compte le modèle OSI ?',
      options: [
        { id: 'a', label: '4' },
        { id: 'b', label: '5' },
        { id: 'c', label: '7', correct: true },
      ],
    },
  ],
};
