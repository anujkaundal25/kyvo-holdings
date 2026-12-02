import Link from 'next/link';
import { FiCalendar, FiBriefcase, FiGift, FiHeart, FiStar, FiSettings } from 'react-icons/fi';
import SafeImage from './SafeImage';
import HeadingText from './HeadingText';

const icons = {
  calendar: FiCalendar,
  briefcase: FiBriefcase,
  gift: FiGift,
  heart: FiHeart,
  star: FiStar,
  settings: FiSettings,
};

export default function ServiceCard({ service }) {
  const Icon = icons[service.iconName];
  return (
    <article className="group flex flex-col bg-white">
      <div className="relative h-56 overflow-hidden bg-claret-deep">
        <SafeImage
          src={service.image}
          alt={`${service.title} by Kyvo Holdings`}
          className="h-full w-full transition duration-700 group-hover:scale-105"
        />
        <span className="absolute bottom-0 left-6 flex h-12 w-12 translate-y-1/2 items-center justify-center rounded-t-full bg-claret text-champagne">
          <Icon size={20} aria-hidden />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-6 pb-7 pt-10">
        <h3 className="text-2xl">
          <HeadingText text={service.title} />
        </h3>
        <p className="mt-3 flex-1 leading-relaxed text-plum">{service.summary}</p>
        <Link href={`/services#${service.slug}`} className="mt-6 inline-flex w-fit border-b border-brass pb-0.5 text-sm font-medium text-claret transition hover:text-brass">
          See what is included
        </Link>
      </div>
    </article>
  );
}
