import SvgSprite from '@/components/SvgSprite';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import TrustAndSay from '@/components/TrustAndSay';
import SymptomScanner from '@/components/SymptomScanner';
import TreatmentsSection from '@/components/TreatmentsSection';
import WhiteningSection from '@/components/WhiteningSection';
import CareStripsSection from '@/components/CareStripsSection';
import VisitSection from '@/components/VisitSection';
import ResultsSection from '@/components/ResultsSection';
import TeamSection from '@/components/TeamSection';
import ReviewsSection from '@/components/ReviewsSection';
import PricingSection from '@/components/PricingSection';
import FaqAndSosSection from '@/components/FaqAndSosSection';
import BookingAndFooter from '@/components/BookingAndFooter';
import MintbloomMotion from '@/components/MintbloomMotion';

export default function HomePage() {
  return (
    <>
      <SvgSprite />
      <Header />
      <main>
        <HeroSection />
        <TrustAndSay />
        <SymptomScanner />
        <TreatmentsSection />
        <WhiteningSection />
        <CareStripsSection />
        <VisitSection />
        <ResultsSection />
        <TeamSection />
        <ReviewsSection />
        <PricingSection />
        <FaqAndSosSection />
        <BookingAndFooter />
      </main>
      <MintbloomMotion />
    </>
  );
}
