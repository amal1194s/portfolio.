import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { Stats } from '@/components/Stats';
import { Manifesto } from '@/components/Manifesto';
import { About } from '@/components/About';
import { Projects } from '@/components/Projects';
import { FeaturedCase } from '@/components/FeaturedCase';
import { GalleryStrip } from '@/components/GalleryStrip';
import { Services } from '@/components/Services';
import { StackShowcase } from '@/components/StackShowcase';
import { Process } from '@/components/Process';
import { Timeline } from '@/components/Timeline';
import { Recognition } from '@/components/Recognition';
import { Faq } from '@/components/Faq';
import { Contact } from '@/components/Contact';

export default function HomePage() {
  return (
    <div id="top">
      <Hero />
      <Marquee />
      <Stats />
      <Manifesto />
      <About />
      <Projects />
      <FeaturedCase />
      <GalleryStrip />
      <Services />
      <StackShowcase />
      <Process />
      <Timeline />
      <Recognition />
      <Faq />
      <Contact />
    </div>
  );
}
