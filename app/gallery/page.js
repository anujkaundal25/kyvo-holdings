import PageHero from '@/components/PageHero';
import GalleryGrid from '@/components/GalleryGrid';
import CTASection from '@/components/CTASection';
import { galleryItems, img } from '@/lib/data';

export const metadata = {
  title: 'Gallery',
  description: 'Browse photos of weddings, corporate events, private parties and celebrations inspired by Kyvo Holdings LLC.',
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Moments, styled and shared"
        text="Browse inspiration across weddings, corporate events, parties and celebrations."
        image={img.pageHero.gallery}
        alt="Guests celebrating at a party"
      />
      <section className="section">
        <div className="container-x">
          <GalleryGrid items={galleryItems} />
        </div>
      </section>
      <CTASection title="Imagine your event here" />
    </>
  );
}
