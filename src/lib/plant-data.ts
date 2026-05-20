
export interface Plant {
  id: string;
  commonName: string;
  scientificName: string;
  family: string;
  origin: string;
  characteristics: string;
  category: 'Indoor' | 'Outdoor' | 'Succulent' | 'Flowering';
  lightRequirement: 'Low' | 'Medium' | 'High';
  waterRequirement: 'Low' | 'Medium' | 'High';
  imageUrl: string;
}

export const PLANTS: Plant[] = [
  {
    id: '1',
    commonName: 'Monstera Deliciosa',
    scientificName: 'Monstera deliciosa',
    family: 'Araceae',
    origin: 'Central America',
    characteristics: 'Large, heart-shaped leaves with iconic natural holes (fenestrations). A vigorous climber.',
    category: 'Indoor',
    lightRequirement: 'Medium',
    waterRequirement: 'Medium',
    imageUrl: 'https://picsum.photos/seed/monstera/800/600',
  },
  {
    id: '2',
    commonName: 'Snake Plant',
    scientificName: 'Dracaena trifasciata',
    family: 'Asparagaceae',
    origin: 'West Africa',
    characteristics: 'Upright, sword-like leaves with yellow or silver-green patterns. Extremely hardy.',
    category: 'Indoor',
    lightRequirement: 'Low',
    waterRequirement: 'Low',
    imageUrl: 'https://picsum.photos/seed/snakeplant/800/600',
  },
  {
    id: '3',
    commonName: 'Fiddle Leaf Fig',
    scientificName: 'Ficus lyrata',
    family: 'Moraceae',
    origin: 'Western Africa',
    characteristics: 'Broad, violin-shaped leaves with prominent veins. Grows as a stunning indoor tree.',
    category: 'Indoor',
    lightRequirement: 'High',
    waterRequirement: 'Medium',
    imageUrl: 'https://picsum.photos/seed/fiddleleaf/800/600',
  },
  {
    id: '4',
    commonName: 'Golden Pothos',
    scientificName: 'Epipremnum aureum',
    family: 'Araceae',
    origin: 'French Polynesia',
    characteristics: 'Heart-shaped green leaves with yellow variegation. Trails beautifully from shelves.',
    category: 'Indoor',
    lightRequirement: 'Low',
    waterRequirement: 'Medium',
    imageUrl: 'https://picsum.photos/seed/pothos/800/600',
  },
  {
    id: '5',
    commonName: 'Echeveria Elegans',
    scientificName: 'Echeveria elegans',
    family: 'Crassulaceae',
    origin: 'Mexico',
    characteristics: 'Tight rosettes of fleshy, silvery-blue leaves. Produces pinkish-yellow flowers.',
    category: 'Succulent',
    lightRequirement: 'High',
    waterRequirement: 'Low',
    imageUrl: 'https://picsum.photos/seed/succulents/800/600',
  },
  {
    id: '6',
    commonName: 'Peace Lily',
    scientificName: 'Spathiphyllum',
    family: 'Araceae',
    origin: 'Tropical Americas',
    characteristics: 'Elegant white spathes (flowers) surrounded by glossy dark green leaves. Great air purifier.',
    category: 'Flowering',
    lightRequirement: 'Low',
    waterRequirement: 'High',
    imageUrl: 'https://picsum.photos/seed/peacelily/800/600',
  },
  {
    id: '7',
    commonName: 'Aloe Vera',
    scientificName: 'Aloe barbadensis miller',
    family: 'Asphodelaceae',
    origin: 'Arabian Peninsula',
    characteristics: 'Fleshy leaves filled with soothing gel. Serrated edges and thick, succulent base.',
    category: 'Succulent',
    lightRequirement: 'High',
    waterRequirement: 'Low',
    imageUrl: 'https://picsum.photos/seed/aloe/800/600',
  },
  {
    id: '8',
    commonName: 'Spider Plant',
    scientificName: 'Chlorophytum comosum',
    family: 'Asparagaceae',
    origin: 'Southern Africa',
    characteristics: 'Long, arching grass-like leaves with white stripes. Produces "babies" on long runners.',
    category: 'Indoor',
    lightRequirement: 'Medium',
    waterRequirement: 'Medium',
    imageUrl: 'https://picsum.photos/seed/spiderplant/800/600',
  }
];
