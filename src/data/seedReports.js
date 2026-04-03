// seedReports - 15 hardcoded danger reports across Agadir neighborhoods
// Realistic locations: Talborjt, Hay Mohammadi, Bensergao, Centre Ville
// Categories: harassment, poor_lighting, unsafe_area, suspicious_person

export const SEED_REPORTS = [
  {
    id: 1,
    lat: 30.4182,
    lng: -9.5871,
    category: 'harassment',
    timeOfDay: 'Nuit',
    description: 'Harcèlement verbal fréquent près de la gare CTM. Éviter après 21h.',
    address: 'Gare CTM, Talborjt'
  },
  {
    id: 2,
    lat: 30.4234,
    lng: -9.5812,
    category: 'poor_lighting',
    timeOfDay: 'Soir',
    description: 'Rue sans éclairage depuis 3 semaines. multiple incidents.',
    address: 'Rue Ibnou Khatib, Talborjt'
  },
  {
    id: 3,
    lat: 30.4156,
    lng: -9.5756,
    category: 'unsafe_area',
    timeOfDay: 'Nuit',
    description: 'Zone fréquentée par des dealers. Femmes seules évitées.',
    address: 'Hay Mohammadi, bloc 7'
  },
  {
    id: 4,
    lat: 30.4289,
    lng: -9.5634,
    category: 'suspicious_person',
    timeOfDay: 'Matin',
    description: 'Homme suivant des étudiantes près de la fac. Signaler.',
    address: 'Université Ibn Zohr'
  },
  {
    id: 5,
    lat: 30.4378,
    lng: -9.5498,
    category: 'harassment',
    timeOfDay: 'Soir',
    description: 'Groupe d\'hommes harcelant les femmes sur la plage.',
    address: 'Plage中添加, Bensergao'
  },
  {
    id: 6,
    lat: 30.4423,
    lng: -9.5567,
    category: 'poor_lighting',
    timeOfDay: 'Nuit',
    description: 'Passage souterrain très sombre et désert la nuit.',
    address: 'Passage sous-terrain, Bensergao'
  },
  {
    id: 7,
    lat: 30.4198,
    lng: -9.5701,
    category: 'unsafe_area',
    timeOfDay: 'Nuit',
    description: 'Rue étroite souvent utilisée pour des vols.',
    address: 'Derb Lakhdim, Hay Mohammadi'
  },
  {
    id: 8,
    lat: 30.4256,
    lng: -9.5543,
    category: 'harassment',
    timeOfDay: 'Après-midi',
    description: 'Témoignage: compliments insistants et suivants.',
    address: 'Avenue Mohammed V, Centre Ville'
  },
  {
    id: 9,
    lat: 30.4312,
    lng: -9.5489,
    category: 'poor_lighting',
    timeOfDay: 'Soir',
    description: 'Parking souterrain sans éclairage fonctionnel.',
    address: 'Marjane Mall, Bensergao'
  },
  {
    id: 10,
    lat: 30.4167,
    lng: -9.5789,
    category: 'suspicious_person',
    timeOfDay: 'Soir',
    description: 'Personne étrange rôdant près de l\'école primaire.',
    address: 'École Primaire Talborjt'
  },
  {
    id: 11,
    lat: 30.4389,
    lng: -9.5423,
    category: 'unsafe_area',
    timeOfDay: 'Nuit',
    description: 'Terrain vague mal éclairé, frequented par des sans-abri.',
    address: 'Terrain vague, Bensergao Est'
  },
  {
    id: 12,
    lat: 30.4212,
    lng: -9.5656,
    category: 'harassment',
    timeOfDay: 'Matin',
    description: 'Driver making inappropriate comments to women passengers.',
    address: 'Arrêt de bus, Hay Mohammadi'
  },
  {
    id: 13,
    lat: 30.4334,
    lng: -9.5512,
    category: 'poor_lighting',
    timeOfDay: 'Nuit',
    description: 'Rue complètement sombre depuis le Ramadan.',
    address: 'Rue Tiznit, Bensergao'
  },
  {
    id: 14,
    lat: 30.4245,
    lng: -9.5612,
    category: 'unsafe_area',
    timeOfDay: 'Nuit',
    description: 'Construction abandonnée, squattée la nuit.',
    address: 'Chantier abandonné, Centre Ville'
  },
  {
    id: 15,
    lat: 30.4156,
    lng: -9.5834,
    category: 'suspicious_person',
    timeOfDay: 'Après-midi',
    description: 'Homme filmant les femmes avec son téléphone.',
    address: 'Marché Central, Talborjt'
  }
];

export const DANGER_ZONES = [
  {
    id: 1,
    level: 'danger',
    coordinates: [
      [30.4182, -9.5871],
      [30.4198, -9.5850],
      [30.4185, -9.5834],
      [30.4170, -9.5855]
    ]
  },
  {
    id: 2,
    level: 'danger',
    coordinates: [
      [30.4156, -9.5756],
      [30.4168, -9.5740],
      [30.4150, -9.5725],
      [30.4140, -9.5745]
    ]
  },
  {
    id: 3,
    level: 'caution',
    coordinates: [
      [30.4256, -9.5543],
      [30.4268, -9.5530],
      [30.4258, -9.5515],
      [30.4248, -9.5530]
    ]
  }
];
