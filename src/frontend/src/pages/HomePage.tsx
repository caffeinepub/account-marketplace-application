import { HeroSection } from '../components/HeroSection';
import { CategoryGrid } from '../components/CategoryGrid';
import { FeaturedListings } from '../components/FeaturedListings';
import { TrustSection } from '../components/TrustSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryGrid />
      <FeaturedListings />
      <TrustSection />
    </>
  );
}
