import HeroSection from '../components/home/HeroSection';
import StageCards from '../components/home/StageCards';
import FeaturedRoadmaps from '../components/home/FeaturedRoadmaps';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <StageCards />
      <FeaturedRoadmaps />
    </div>
  );
}
