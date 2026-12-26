export interface GalleryImage {
  src: string;
  alt: string;
  category: string;
  width: number;
  height: number;
  categoryLabel: string;
}

export const galleryImages: GalleryImage[] = [
  // Ambiance / Dining Room
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80',
    alt: 'Elegant main dining room with warm ambient lighting and jaali screen partitions',
    category: 'ambiance',
    width: 1600,
    height: 1067,
    categoryLabel: 'Ambiance',
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80',
    alt: 'Intimate dining area with vaulted ceilings and amber pendant lights',
    category: 'ambiance',
    width: 1600,
    height: 1067,
    categoryLabel: 'Ambiance',
  },
  {
    src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1600&q=80',
    alt: 'Private dining alcove with hand-carved wooden screens',
    category: 'ambiance',
    width: 1600,
    height: 1067,
    categoryLabel: 'Ambiance',
  },
  {
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600&q=80',
    alt: 'Rooftop dining terrace with city skyline views',
    category: 'ambiance',
    width: 1600,
    height: 1067,
    categoryLabel: 'Ambiance',
  },

  // Culinary / Kitchen
  {
    src: 'https://images.unsplash.com/photo-1559847844-d721426df6ed?w=1600&q=80',
    alt: 'Traditional clay tandoor with chef preparing kebabs',
    category: 'culinary',
    width: 1600,
    height: 1067,
    categoryLabel: 'Culinary',
  },
  {
    src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&q=80',
    alt: 'Chef plating signature Hyderabadi dum biryani',
    category: 'culinary',
    width: 1600,
    height: 1067,
    categoryLabel: 'Culinary',
  },
  {
    src: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1600&q=80',
    alt: 'Open kitchen with copper vessels and spice jars',
    category: 'culinary',
    width: 1600,
    height: 1067,
    categoryLabel: 'Culinary',
  },

  // Plating / Food Close-ups
  {
    src: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1200&q=80',
    alt: 'Artfully plated pathar ka gosht with saffron garnish',
    category: 'plating',
    width: 1200,
    height: 1600,
    categoryLabel: 'Plating',
  },
  {
    src: 'https://images.unsplash.com/photo-1585937421618-67a5b5b5c5b5?w=1200&q=80',
    alt: 'Double ka meetha with rose petals and pistachio dust',
    category: 'plating',
    width: 1200,
    height: 1600,
    categoryLabel: 'Plating',
  },
  {
    src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200&q=80',
    alt: 'Irani chai with osmania biscuits on brass tray',
    category: 'plating',
    width: 1200,
    height: 1600,
    categoryLabel: 'Plating',
  },

  // Private Dining
  {
    src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80',
    alt: 'The Nizam Room private dining with crystal chandelier',
    category: 'private',
    width: 1600,
    height: 1067,
    categoryLabel: 'Private Dining',
  },
  {
    src: 'https://images.unsplash.com/photo-1518351712958-d85e6b1e5b6b?w=1600&q=80',
    alt: 'Private dining table set for celebration with floral centerpiece',
    category: 'private',
    width: 1600,
    height: 1067,
    categoryLabel: 'Private Dining',
  },

  // Beverages / Bar
  {
    src: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=1600&q=80',
    alt: 'Artisanal mocktails with fresh herbs and edible flowers',
    category: 'beverages',
    width: 1600,
    height: 1067,
    categoryLabel: 'Beverages',
  },
  {
    src: 'https://images.unsplash.com/photo-1514362545857-351b7783f3f5?w=1600&q=80',
    alt: 'Curated wine selection in temperature-controlled cellar',
    category: 'beverages',
    width: 1600,
    height: 1067,
    categoryLabel: 'Beverages',
  },

  // Exterior / Architecture
  {
    src: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1600&q=80',
    alt: 'Restaurant exterior with modern Indian architectural elements',
    category: 'exterior',
    width: 1600,
    height: 1067,
    categoryLabel: 'Exterior',
  },
  {
    src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80',
    alt: 'Entrance with carved wooden doors and brass accents',
    category: 'exterior',
    width: 1600,
    height: 1067,
    categoryLabel: 'Exterior',
  },

  // Details
  {
    src: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1200&q=80',
    alt: 'Hand-block printed table linens with brass cutlery',
    category: 'details',
    width: 1200,
    height: 1600,
    categoryLabel: 'Details',
  },
  {
    src: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=1200&q=80',
    alt: 'Copper serving vessels and traditional spice boxes',
    category: 'details',
    width: 1200,
    height: 1600,
    categoryLabel: 'Details',
  },
];

export const galleryCategories = [
  'all',
  'ambiance',
  'culinary',
  'plating',
  'private',
  'beverages',
  'exterior',
  'details',
] as const;

export type GalleryCategory = typeof galleryCategories[number];