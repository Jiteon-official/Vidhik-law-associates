import Hero from '@/components/home/Hero';
import Stats from '@/components/home/Stats';
import About from '@/components/home/About';
import PracticeAreas from '@/components/home/PracticeAreas';
import HowItWorks from '@/components/home/HowItWorks';
import FAQ from '@/components/home/FAQ';
import Cta from '@/components/home/Cta';

export default function Home() {
  return (
    <main className="bg-background selection:bg-secondary selection:text-primary">
      <Hero />
      <Stats />
      <About />
      <PracticeAreas />
      <HowItWorks/>
      <FAQ/>
      <Cta />
    </main>
  );
}