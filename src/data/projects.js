import cinema from '../assets/cinema.png';
import snippets from '../assets/snippets.png';
import snippets2 from '../assets/snippets2.png';
import gitlab1 from '../assets/gitlab1.PNG';
import gitlab2 from '../assets/gitlab2.PNG';
import gitlab3 from '../assets/gitlab3.PNG';
import gestion from '../assets/gestion.png';
import gestion2 from '../assets/gestion2.png';
import gestion3 from '../assets/gestion3.png';
import gestion4 from '../assets/gestion4.png';
import gestion5 from '../assets/gestion5.png';
import portfolio from '../assets/portfolio.png';
import skyAccueil from '../assets/skyscent-accueil.webp';
import skyRecommandations from '../assets/skyscent-recommandations.webp';
import skyCatalogue from '../assets/skyscent-catalogue.webp';
import skyCarte from '../assets/skyscent-carte.webp';
import skyProfil from '../assets/skyscent-profil.webp';
import skyHistorique from '../assets/skyscent-historique.webp';
import skyFavoris from '../assets/skyscent-favoris.webp';
import skyStatistiques from '../assets/skyscent-statistiques.webp';
import skyParametres from '../assets/skyscent-parametres.webp';

import datatrackOverview from '../assets/datatrack-overview.png';
import datatrackProducts from '../assets/datatrack-products.png';
import datatrackClients from '../assets/datatrack-clients.png';
import datatrackOrders from '../assets/datatrack-orders.png';
import datatrackQuality from '../assets/datatrack-quality.png';

const projects = [
  {
    title: 'DataTrack — Analyse des ventes',
    description: 'Tableau de bord interactif développé avec Python, SQL et Streamlit pour analyser des ventes fictives, comparer deux périodes et vérifier la qualité des données.',
    image: datatrackOverview,
    media: [
      { type: 'image', src: datatrackOverview, alt: 'DataTrack — Vue générale et indicateurs clés (données fictives)' },
      { type: 'image', src: datatrackProducts, alt: 'DataTrack — Analyse des produits (données fictives)' },
      { type: 'image', src: datatrackClients, alt: 'DataTrack — Analyse des clients et des villes (données fictives)' },
      { type: 'image', src: datatrackOrders, alt: 'DataTrack — Exploration et export des commandes (données fictives)' },
      { type: 'image', src: datatrackQuality, alt: 'DataTrack — Contrôles de qualité des données (données fictives)' },
    ],
    tags: ['Python', 'SQL', 'Streamlit', 'Pandas', 'SQLite'],
    type: 'Projet personnel',
    highlights: ['Indicateurs et filtres interactifs', 'Contrôles de qualité des données', 'Tests automatisés'],
    github: 'https://github.com/loun0009/DataTrack',
  },
  {
    title: "Gestionnaire d'emploi du temps",
    description: "Projet scolaire en groupe d'application web de gestion d'emploi du temps de professeur grâce à l'importation d'un tableau excel, ou par attribution de cours sur l'application.",
    image: gestion,
    media: [
      { type: 'image', src: gestion, alt: "Gestionnaire d'emploi du temps" },
      { type: 'image', src: gestion2, alt: "Gestionnaire d'emploi du temps - aperçu 2" },
      { type: 'image', src: gestion3, alt: "Gestionnaire d'emploi du temps - aperçu 3" },
      { type: 'image', src: gestion4, alt: "Gestionnaire d'emploi du temps - aperçu 4" },
      { type: 'image', src: gestion5, alt: "Gestionnaire d'emploi du temps - aperçu 5" },
    ],
    tags: ['JavaScript','React', 'PHP', 'Symfony', 'Tailwind'],
    type: 'Projet scolaire',
    highlights: ['Gestion des imports Excel', 'Travail en équipe', 'Organisation métier des plannings'],
    github: 'https://github.com/loun0009/Projet-gestion',
  },
  {
    title: 'Liste de snippets',
    description: 'Petit site web pour la decouverte de TypeScript et Prisma, le site permet de consulter et de rédiger des petits extrait de code comme des articles. ',
    image: snippets,
    media: [
      { type: 'image', src: snippets, alt: 'Liste de snippets' },
      { type: 'image', src: snippets2, alt: 'Liste de snippets - détail' },
    ],
    tags: ['Javascript', 'TypeScript', 'CSS', 'Prisma'],
    type: 'Projet scolaire',
    highlights: ['Découverte de Prisma', 'Publication de contenu', 'Exploration TypeScript'],
    github: 'https://github.com/loun0009/Snippets',
  },
  {
    title: 'Catalogue de film',
    description: 'Projet scolaire en binôme, pour la découverte de PHP, voici un site un en PHP qui répertorie des films depuis une base de données avec leur synopsis et acteur principaux avec un style imposé. ',
    image: cinema,
    media: [{ type: 'image', src: cinema, alt: 'Catalogue de film' }],
    tags: ['PHP', 'CSS'],
    type: 'Projet scolaire',
    highlights: ['Connexion base de données', 'Travail en binôme', 'Respect d’un cadre visuel imposé'],
    github: 'https://github.com/loun0009/Catalogue-film',
  },
  {
    title: 'Gitlab manager',
    description: 'Application web de gestion de projet Gitlab, permettant de visualiser les projets, les membres, les issues et les merge requests d\'un groupe Gitlab via l\'API Gitlab.',
    image: gitlab1,
    media: [
      { type: 'image', src: gitlab1, alt: 'Gitlab manager' },
      { type: 'image', src: gitlab2, alt: 'Gitlab manager - aperçu 2' },
      { type: 'image', src: gitlab3, alt: 'Gitlab manager - aperçu 3' },
    ],
    tags: ['JavaScript', 'React Native','Expo', 'Gitlab API'],
    type: 'Application mobile',
    highlights: ['Consommation API GitLab', 'Visualisation de données projet', 'Expérience mobile avec Expo'],
    github: 'https://github.com/loun0009/gitlab-manager',
  },
  {
    title: 'Portfolio',
    description: 'Mon portfolio personnel, réalisé avec React et Tailwind CSS, pour présenter mes compétences, projets et mon parcours scolaire.',
    image: portfolio,
    media: [{ type: 'image', src: portfolio, alt: 'Portfolio' }],
    tags: ['JavaScript', 'React', 'Tailwind'],
    type: 'Vitrine',
    highlights: ['Direction visuelle sur mesure', 'Animations légères', 'Présentation structurée du profil'],
    github: 'https://github.com/loun0009/portfolio',
  },
  {
    title: 'SkyScent',
    description: 'Application mobile de recommandations de parfums personnalisées selon la météo, les préférences et l’occasion. Catalogue de 607 références, collection, favoris, historique et statistiques. Les écrans personnels illustrent un compte de démonstration avec des données fictives.',
    image: skyAccueil,
    media: [
      { type: 'image', src: skyAccueil, alt: 'SkyScent — Accueil et météo personnalisée' },
      { type: 'image', src: skyRecommandations, alt: 'SkyScent — Collection personnelle et recommandations expliquées' },
      { type: 'image', src: skyCatalogue, alt: 'SkyScent — Catalogue de 607 parfums avec recherche et filtres' },
      { type: 'image', src: skyCarte, alt: 'SkyScent — Carte des parfumeries à proximité' },
      { type: 'image', src: skyProfil, alt: 'SkyScent — Profil et raccourcis (compte de démonstration)' },
      { type: 'image', src: skyHistorique, alt: 'SkyScent — Historique de port (données fictives)' },
      { type: 'image', src: skyFavoris, alt: 'SkyScent — Parfums favoris (données fictives)' },
      { type: 'image', src: skyStatistiques, alt: 'SkyScent — Statistiques calculées sur un historique fictif' },
      { type: 'image', src: skyParametres, alt: 'SkyScent — Paramètres et rappel quotidien simulé' },
    ],
    tags: ['TypeScript', 'React Native', 'Supabase', 'Expo'],
    type: 'Application mobile',
    highlights: ['Recommandations météo explicables', 'Catalogue de 607 parfums', 'Suivi personnel et statistiques'],
    github: 'https://github.com/loun0009/Skyscent',
  }
];

export default projects
