import config from '@/data/config.json';
import Hero from '@/components/home/Hero';
import StatsGrid from '@/components/home/StatsGrid';
import WelcomeSection from '@/components/home/WelcomeSection';


export default function Home() {
  const { theme, homepage } = config;

  return (
    <>
      <Hero data={homepage.hero} theme={theme} />
      <StatsGrid stats={homepage.stats} theme={theme} />
      <WelcomeSection data={homepage.welcome} theme={theme} />
      
      {/* Future components will stack here neatly: */}
      {/* <AcademicPreview data={homepage.academics} theme={theme} /> */}
      {/* <FacilitiesPreview data={homepage.facilities} theme={theme} /> */}
    </>
  );
}