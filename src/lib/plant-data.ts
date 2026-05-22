import { PlaceHolderImages } from './placeholder-images';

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
  imageHint: string;
}

const getImage = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  if (img) {
    return {
      url: img.imageUrl,
      hint: img.imageHint
    };
  }
  // Fallback if ID doesn't match
  return {
    url: `https://picsum.photos/seed/${id}/800/600`,
    hint: 'plant'
  };
};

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
    imageUrl: getImage('monstera').url,
    imageHint: getImage('monstera').hint,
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
    imageUrl: getImage('snakeplant').url,
    imageHint: getImage('snakeplant').hint,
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
    imageUrl: getImage('fiddleleaf').url,
    imageHint: getImage('fiddleleaf').hint,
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
    imageUrl: getImage('pothos').url,
    imageHint: getImage('pothos').hint,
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
    imageUrl: getImage('succulents').url,
    imageHint: getImage('succulents').hint,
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
    imageUrl: getImage('peacelily').url,
    imageHint: getImage('peacelily').hint,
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
    imageUrl: getImage('aloe').url,
    imageHint: getImage('aloe').hint,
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
    imageUrl: getImage('spiderplant').url,
    imageHint: getImage('spiderplant').hint,
  }
];
