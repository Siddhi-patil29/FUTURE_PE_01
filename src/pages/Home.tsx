import { Hero } from '../components/Hero';
import { FeatureCards } from '../components/FeatureCards';
import { CTASection } from '../components/CTASection';

export default function Home() {
  return (
    <main>
      <Hero />
      <FeatureCards />
      <CTASection />
    </main>
  );
}
