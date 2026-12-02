import PageHero from '@/components/others/PageHero';
import GalleryGrid from '@/components/others/GalleryGrid';
import CTASection from '@/components/home/CTASection';
import SectionBadge from '@/components/others/SectionBadge';
import { galleryItems, img } from '@/lib/data';

export const metadata = {
  title: 'Gallery',
  description: 'Browse photos of weddings, corporate events, private parties and celebrations inspired by Kyvo Holdings LLC.',
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        badge="Celebrations, captured"
        title="Moments, styled and shared"
        text="Browse inspiration across weddings, corporate events, parties and celebrations."
        image={img.pageHero.gallery}
        alt="Guests celebrating at a party"
      />
      <section className="section">
        <div className="container-x">
          <div className="mb-8">
            <SectionBadge>Our portfolio</SectionBadge>
          </div>
          <GalleryGrid items={galleryItems} />
        </div>
      </section>
      <CTASection title="Imagine your event here" />
    </>
  );
}
