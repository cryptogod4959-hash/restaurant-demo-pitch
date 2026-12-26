'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Expand, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { staggerContainer, staggerItem, fadeInUp, modalTransition, scaleInSpring } from '@/lib/motion';
import { CardGrid, SectionDivider } from '@/components/ui';
import { cn } from '@/lib/utils';
import { restaurantConfig } from '@/config/restaurant';
import { useState, useEffect, useCallback } from 'react';

const galleryImages = [...restaurantConfig.gallery.images] as Array<{
  src: string;
  alt: string;
  category: string;
  width: number;
  height: number;
  categoryLabel: string;
}>;

const categories = ['all', ...Array.from(new Set(galleryImages.map(img => img.category)))] as const;

type GalleryCategory = typeof categories[number];

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [filteredImages, setFilteredImages] = useState<Array<typeof galleryImages[0]>>(galleryImages);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredImages(galleryImages);
    } else {
      setFilteredImages(galleryImages.filter((img) => img.category === selectedCategory));
    }
  }, [selectedCategory]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!lightboxOpen) return;
    if (e.key === 'Escape') setLightboxOpen(false);
    if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i - 1 + filteredImages.length) % filteredImages.length);
    if (e.key === 'ArrowRight') setLightboxIndex((i) => (i + 1) % filteredImages.length);
  }, [lightboxOpen, filteredImages.length]);

  useEffect(() => {
    if (lightboxOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxOpen, handleKeyDown]);

  const currentImage = filteredImages[lightboxIndex];

  return (
    <section id="gallery" className="section bg-brand-obsidian" aria-labelledby="gallery-heading">
      <div className="section-inner">
        <motion.div
          className="flex flex-col items-center gap-8 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          <div className="text-center max-w-3xl">
            <span className="text-caption text-brand-saffron uppercase tracking-widest">Photo Gallery</span>
            <h2 id="gallery-heading" className="heading-section text-text-primary mt-4 mb-6">
              A Visual Journey
            </h2>
            <p className="text-lead text-text-secondary">
              Explore our dining rooms, kitchen, plating artistry, and wine cellar through our curated gallery.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Gallery categories">
            {categories.map((category) => (
              <button
                key={category}
                role="tab"
                aria-selected={selectedCategory === category}
                aria-controls={`gallery-panel-${category}`}
                id={`gallery-tab-${category}`}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'px-4 py-2 rounded-full text-caption font-medium uppercase tracking-wider transition-all duration-300',
                  selectedCategory === category
                    ? 'bg-brand-saffron text-brand-obsidian shadow-[0_0_20px_rgba(200,155,84,0.3)]'
                    : 'bg-brand-charcoal text-text-secondary hover:text-text-primary hover:bg-brand-charcoal/50 border border-brand-charcoal/50'
                )}
              >
                {category === 'all' ? 'All' : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </motion.div>

        <CardGrid
          columns={3}
          gap="md"
          role="tabpanel"
          id={`gallery-panel-${selectedCategory}`}
          aria-labelledby={`gallery-tab-${selectedCategory}`}
        >
          {filteredImages.map((image, index) => (
            <motion.article
              key={image.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="relative aspect-[4/3] overflow-hidden rounded-xl cursor-pointer group"
              onClick={() => {
                setLightboxIndex(galleryImages.findIndex((img) => img.src === image.src));
                setLightboxOpen(true);
              }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              {/* Subtle hover indicator only */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-obsidian/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 right-4 p-2 rounded-full bg-brand-saffron/90 text-brand-obsidian opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <Expand className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
            </motion.article>
          ))}
        </CardGrid>

        {lightboxOpen && currentImage && (
          <motion.div
            initial="initial"
            animate="animate"
            exit="exit"
            variants={modalTransition}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-obsidian/98 backdrop-blur-sm"
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Image fullscreen view"
          >
            <motion.button
              onClick={(e) => { e.stopPropagation(); setLightboxOpen(false); }}
              className="absolute top-6 right-6 p-2 rounded-full bg-text-primary/10 hover:bg-text-primary/20 text-text-primary transition-colors z-10"
              aria-label="Close lightbox"
              variants={scaleInSpring}
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </motion.button>

            <motion.button
              onClick={(e) => { e.stopPropagation(); setLightboxIndex((i) => (i - 1 + filteredImages.length) % filteredImages.length); }}
              className="absolute left-6 p-3 rounded-full bg-text-primary/10 hover:bg-text-primary/20 text-text-primary transition-colors z-10 hidden sm:block"
              aria-label="Previous image"
              variants={scaleInSpring}
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </motion.button>

            <motion.button
              onClick={(e) => { e.stopPropagation(); setLightboxIndex((i) => (i + 1) % filteredImages.length); }}
              className="absolute right-6 p-3 rounded-full bg-text-primary/10 hover:bg-text-primary/20 text-text-primary transition-colors z-10 hidden sm:block"
              aria-label="Next image"
              variants={scaleInSpring}
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </motion.button>

            <motion.div
              className="relative max-w-5xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
              variants={scaleInSpring}
            >
              <Image
                src={currentImage.src}
                alt={currentImage.alt}
                width={currentImage.width}
                height={currentImage.height}
                className="rounded-lg shadow-2xl object-contain"
                priority
              />
              <div className="mt-4 text-center">
                <p className="text-caption text-brand-saffron uppercase tracking-wider mb-1">
                  {currentImage.categoryLabel}
                </p>
                <h3 className="heading-sm text-text-primary">{currentImage.alt}</h3>
              </div>
            </motion.div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2" aria-label="Image indicators">
              {filteredImages.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setLightboxIndex(i); }}
                  className={cn(
                    'w-2 h-2 rounded-full transition-all',
                    i === lightboxIndex
                      ? 'bg-brand-saffron w-6'
                      : 'bg-text-primary/30 hover:bg-text-primary/50'
                  )}
                  aria-label={`Go to image ${i + 1}`}
                  aria-current={i === lightboxIndex ? 'true' : 'false'}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}