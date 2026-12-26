'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Star, Leaf, WheatOff, Flame } from 'lucide-react';
import { staggerContainer, staggerItem, fadeInUp } from '@/lib/motion';
import { Card, CardGrid, SectionDivider, Badge } from '@/components/ui';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';

const tastingMenu = {
  name: "Chef's Tasting Menu",
  description: 'A journey through seasonal ingredients, curated by our executive chef. Each course tells a story of the season.',
  price: 18500,
  winePairing: 9500,
  courses: 9,
  duration: '2.5 hours',
  items: [
    {
      course: 'Amuse-Bouche',
      name: 'Oyster & Caviar',
      description: 'Kumamoto oyster, osetra caviar, cucumber granita, dill oil',
      dietary: [],
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80',
    },
    {
      course: 'First Course',
      name: 'Hamachi Crudo',
      description: 'Yuzu kosho, shiso, compressed watermelon, radish',
      dietary: [],
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80',
    },
    {
      course: 'Second Course',
      name: 'Foie Gras Torchon',
      description: 'Brioche, fig jam, pickled cherries, port reduction',
      dietary: [],
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80',
    },
    {
      course: 'Soup',
      name: 'Lobster Bisque',
      description: 'Cognac, crème fraîche, chive oil, tarragon',
      dietary: [],
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80',
    },
    {
      course: 'Fish',
      name: 'Pan-Seared Halibut',
      description: 'Corn purée, lobster butter sauce, summer vegetables, basil',
      dietary: [],
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&q=80',
    },
    {
      course: 'Palate Cleanser',
      name: 'Lemon Verbena Sorbet',
      description: 'Meyer lemon, verbena, sparkling wine',
      dietary: ['vegan', 'gluten-free'],
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80',
    },
    {
      course: 'Main',
      name: 'Wagyu Beef',
      description: 'A5 Miyazaki, truffle potato purée, roasted bone marrow, red wine jus',
      dietary: [],
      image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&q=80',
    },
    {
      course: 'Pre-Dessert',
      name: 'Dark Chocolate',
      description: '70% cacao, sea salt, olive oil, cocoa nib',
      dietary: ['vegan', 'gluten-free'],
      image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&q=80',
    },
    {
      course: 'Dessert',
      name: 'Strawberry Shortcake',
      description: 'Macerated strawberries, vanilla bean cream, almond sponge, basil',
      dietary: ['vegetarian'],
      image: 'https://images.unsplash.com/photo-1586985289071-5d9c392c8c9b?w=400&q=80',
    },
  ],
};

const vegetarianMenu = {
  name: 'Vegetarian Tasting Menu',
  description: 'Plant-forward creativity showcasing the best of the season. Thoughtfully crafted for the discerning palate.',
  price: 16500,
  winePairing: 8500,
  courses: 9,
  duration: '2.5 hours',
  items: [
    {
      course: 'Amuse-Bouche',
      name: 'Tomato & Basil',
      description: 'Heirloom tomato, basil gel, balsamic pearls, olive oil soil',
      dietary: ['vegan', 'gluten-free'],
      image: 'https://images.unsplash.com/photo-1592841228946-4c8c7e8c8c8c?w=400&q=80',
    },
    {
      course: 'First Course',
      name: 'Beetroot Tartare',
      description: 'Golden beets, cashew cream, pickled shallots, microgreens',
      dietary: ['vegan', 'gluten-free'],
      image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80',
    },
    {
      course: 'Second Course',
      name: 'Burrata & Peach',
      description: 'Creamy burrata, grilled peach, pistachio, honey, mint',
      dietary: ['vegetarian', 'gluten-free'],
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80',
    },
    {
      course: 'Soup',
      name: 'Corn Velouté',
      description: 'Sweet corn, coconut cream, chili oil, coriander',
      dietary: ['vegan', 'gluten-free'],
      image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80',
    },
    {
      course: 'Vegetable',
      name: 'Roasted Cauliflower',
      description: 'Whole roasted, romesco sauce, almonds, raisins, parsley',
      dietary: ['vegan', 'gluten-free'],
      image: 'https://images.unsplash.com/photo-1587349101310-6fe9e8d6e3c8?w=400&q=80',
    },
    {
      course: 'Palate Cleanser',
      name: 'Cucumber Mint Granita',
      description: 'English cucumber, fresh mint, lime, sparkling water',
      dietary: ['vegan', 'gluten-free'],
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80',
    },
    {
      course: 'Main',
      name: 'Mushroom Wellington',
      description: 'Wild mushrooms, puff pastry, truffle duxelles, Madeira jus',
      dietary: ['vegetarian'],
      image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&q=80',
    },
    {
      course: 'Pre-Dessert',
      name: 'Coconut Panna Cotta',
      description: 'Young coconut, lemongrass, kaffir lime, mango',
      dietary: ['vegan', 'gluten-free'],
      image: 'https://images.unsplash.com/photo-1533134242421-2479e2f4d4a9?w=400&q=80',
    },
    {
      course: 'Dessert',
      name: 'Chocolate Avocado Mousse',
      description: 'Dark chocolate, avocado, cacao nib, sea salt, berries',
      dietary: ['vegan', 'gluten-free'],
      image: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=400&q=80',
    },
  ],
};

const dietaryIcons = {
  vegetarian: { icon: Leaf, label: 'Vegetarian', color: 'text-emerald-600 dark:text-emerald-400' },
  vegan: { icon: Leaf, label: 'Vegan', color: 'text-emerald-600 dark:text-emerald-400' },
  'gluten-free': { icon: WheatOff, label: 'Gluten-Free', color: 'text-amber-600 dark:text-amber-400' },
};

export function Menu() {
  const renderMenu = (menu: typeof tastingMenu, index: number) => (
    <motion.section
      key={menu.name}
      id={menu.name.toLowerCase().replace(/\s+/g, '-')}
      className="mb-20"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 }}
    >
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h3 className="heading-section text-text-primary mb-4">{menu.name}</h3>
        <p className="text-lead text-text-secondary mb-6">{menu.description}</p>
        <div className="flex flex-wrap items-center justify-center gap-6 text-body-sm text-text-muted">
          <span className="flex items-center gap-1.5">
            <Star className="w-4 h-4 text-brand-saffron" aria-hidden="true" />
            {menu.courses} Courses
          </span>
          <span className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-brand-saffron" aria-hidden="true" />
            {menu.duration}
          </span>
          <span className="font-medium text-text-primary">
            {formatPrice(menu.price)} per person
          </span>
          <span className="text-brand-saffron font-medium">
            + {formatPrice(menu.winePairing)} wine pairing
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {menu.items.map((item, itemIndex) => (
          <motion.article
            key={`${menu.name}-${item.course}`}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: itemIndex * 0.05 }}
            className="group relative flex flex-col sm:flex-row gap-5 p-6 bg-brand-charcoal rounded-xl border border-brand-saffron/10 hover:border-brand-saffron/30 transition-all duration-300 overflow-hidden"
          >
            {/* Dish Image */}
            <div className="relative flex-shrink-0 w-full sm:w-40 h-40 sm:h-40 rounded-lg overflow-hidden bg-brand-obsidian/50">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100px, 160px"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-obsidian/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-3 flex-shrink-0 sm:w-28">
                <span className="text-caption text-brand-saffron font-medium uppercase tracking-wider text-right sm:w-20">
                  {item.course}
                </span>
                <div className="w-full h-[1px] bg-gradient-to-r from-brand-saffron to-transparent mt-3" aria-hidden="true" />
              </div>
              <h4 className="heading-sm text-text-primary mb-1">{item.name}</h4>
              <p className="text-body-sm text-text-secondary/80 mb-3 line-clamp-2">{item.description}</p>
              {item.dietary.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {item.dietary.map((diet) => {
                    const config = dietaryIcons[diet as keyof typeof dietaryIcons];
                    const Icon = config?.icon;
                    return Icon ? (
                      <Badge key={diet} variant="outline" size="sm" className={cn(config.color, 'border-brand-saffron/30 bg-transparent')}>
                        <Icon className="w-3 h-3" aria-hidden="true" />
                        {config.label}
                      </Badge>
                    ) : null;
                  })}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link href="#" onClick={(e) => { e.preventDefault(); }} className="btn-gold inline-flex gap-2">
          Reserve Tasting Menu
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </motion.section>
  );

  return (
    <section id="menu" className="section bg-brand-cream" aria-labelledby="menu-heading">
      <div className="section-inner">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          <span className="text-caption text-brand-saffron uppercase tracking-widest">Our Menus</span>
          <h2 id="menu-heading" className="heading-section text-text-primary mt-4 mb-6">
            Seasonal Tasting Menus
          </h2>
          <p className="text-lead text-text-secondary">
            Our menus change with the seasons, showcasing the finest ingredients at their peak.
            Each tasting menu is a carefully composed narrative of flavor and texture.
          </p>
        </motion.div>

        {renderMenu(tastingMenu, 0)}

        <SectionDivider>Plant-Forward Option</SectionDivider>

        {renderMenu(vegetarianMenu, 1)}

        <div className="text-center mt-16">
          <SectionDivider>À La Carte & Seasonal</SectionDivider>
          <p className="text-body text-text-secondary max-w-2xl mx-auto mb-8">
            Our à la carte menu features seasonal dishes available for lunch and early dinner.
            Ask your server about today's market specials and chef's recommendations.
          </p>
          <Link href="#" className="btn-secondary inline-flex gap-2">
            View Full Menu
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}