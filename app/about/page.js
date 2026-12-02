import { FiTarget, FiEye, FiHeart, FiShield, FiUsers, FiMail, FiPhone } from 'react-icons/fi';
import PageHero from '@/components/PageHero';
import Arch from '@/components/Arch';
import SectionHeading from '@/components/SectionHeading';
import CTASection from '@/components/CTASection';
import { img, process, site } from '@/lib/data';

export const metadata = {
  title: 'About Us',
  description: 'Meet Kyvo Holdings LLC, a Chicago event planning company focused on thoughtful planning, honest budgets and flawless execution.',
};

const values = [
  { icon: FiHeart, title: 'Care', text: 'We treat your event as if it were our own family celebration.' },
  { icon: FiShield, title: 'Reliability', text: 'We show up prepared, communicate clearly and keep our promises.' },
  { icon: FiUsers, title: 'Collaboration', text: 'Your ideas lead. We bring structure, taste and trusted partners.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Planners who treat every event as personal"
        text="Kyvo Holdings LLC helps Chicago hosts turn ideas into events that feel polished, welcoming and entirely their own."
        image={img.pageHero.about}
        alt="Elegantly arranged event hall"
      />

      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading title="Who we are" />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-plum">
              <p>Kyvo Holdings LLC is an event planning and management company based in Chicago, Illinois. We design and run weddings, corporate events, private parties and celebrations of every size.</p>
              <p>Our approach is simple: understand what the occasion means to you, build a plan that fits your budget, and manage the details with calm precision. You get one dedicated contact and a team that anticipates problems before guests ever notice them.</p>
            </div>
          </div>
          <Arch src={img.about} alt="Floral ceremony arch at a wedding" className="mx-auto aspect-[4/5] w-full max-w-md" />
        </div>
      </section>

      <section className="bg-claret-deep section">
        <div className="container-x grid gap-10 md:grid-cols-2">
          {[
            { icon: FiTarget, title: 'Our mission', text: 'To plan and deliver memorable events with honesty, creativity and care, so every client feels supported and every guest feels welcome.' },
            { icon: FiEye, title: 'Our vision', text: 'To become the Chicago event partner people call first for the moments that matter, known for taste, trust and a calm, well-run day.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="border border-champagne/25 p-8 sm:p-10">
              <Icon size={30} className="text-champagne" aria-hidden />
              <h2 className="mt-6 text-3xl text-champagne-soft">{title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-champagne-soft/75">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading title="Our professional approach" text="Good events are built on process. This is how we work from the first call to the final cleanup." />
          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} className="border-t-2 border-brass pt-5">
                <span className="text-sm text-plum">Step {i + 1}</span>
                <h3 className="mt-1 text-2xl text-claret-deep">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-plum">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist/60 section">
        <div className="container-x">
          <SectionHeading align="center" title="What we value" />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-white p-8 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-t-full bg-claret text-champagne"><Icon size={22} aria-hidden /></span>
                <h3 className="mt-5 text-2xl text-claret-deep">{title}</h3>
                <p className="mt-3 leading-relaxed text-plum">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="mx-auto max-w-3xl bg-claret-deep p-8 text-center sm:p-12">
            <h2 className="text-3xl text-champagne-soft sm:text-4xl">Meet your point of contact</h2>
            <p className="mt-2 font-display text-2xl text-champagne">{site.contactPerson}</p>
            <p className="mt-4 leading-relaxed text-champagne-soft/75">Kevin personally leads client conversations at Kyvo Holdings, so you always know who is looking after your event.</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 text-champagne-soft sm:flex-row sm:gap-8">
              <a href={site.phoneHref} className="flex items-center gap-2 transition hover:text-champagne"><FiPhone aria-hidden /> {site.phone}</a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 break-all transition hover:text-champagne"><FiMail aria-hidden /> {site.email}</a>
            </div>
          </div>
        </div>
      </section>

      <CTASection title="Let us plan something worth remembering" />
    </>
  );
}
