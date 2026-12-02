import AboutUs from '@/components/home/AboutUs';
import CTASection from '@/components/home/CTASection';
import GalleryPreview from '@/components/home/GalleryPreview';
import HeroSection from '@/components/home/HeroSection';
import ProcessSection from '@/components/home/ProcessSection';
import Services from '@/components/home/Services';
import WhyChooseUs from '@/components/home/WhyChooseUs';

export const metadata = {
  title: 'Event Planning in Chicago | Weddings, Corporate & Private Events',
  description:
    'Kyvo Holdings LLC is a Chicago event planning company for weddings, corporate events, private parties and celebrations. Request a free consultation.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutUs />
      <Services />
      <WhyChooseUs />
      <ProcessSection />
      <GalleryPreview />
      <CTASection />
    </>
  );
}
