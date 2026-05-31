import config from '@/data/config.json';
import siteContent from '@/data/siteContent.json';
import Link from 'next/link';
import Hero from '@/components/home/Hero';
import StatsGrid from '@/components/home/StatsGrid';
import WelcomeSection from '@/components/home/WelcomeSection';


export default function Home() {
  const { theme, homepage } = config;
  const featuredFacilities = siteContent.facilities.slice(0, 4);
  const admissionSteps = siteContent.admission.steps;

  return (
    <>
      <Hero data={homepage.hero} theme={theme} />
      <StatsGrid stats={homepage.stats} theme={theme} />
      <WelcomeSection data={homepage.welcome} theme={theme} />

      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-9">
            <div className="max-w-2xl">
              <span className="section-kicker mb-3">Campus Advantage</span>
              <h2 className="text-3xl md:text-4xl font-black text-[#101828] leading-tight">
                Facilities for academics, activities, safety, and confidence
              </h2>
            </div>
            <Link href="/facilities" className="button-secondary px-6 py-3 text-sm w-fit">
              View Facilities
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredFacilities.map((facility) => (
              <article key={facility.title} className="school-card rounded-sm p-6 transition">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-sm bg-[#08345f] text-white font-black border-b-4 border-[#f7b731]">
                  {facility.title.slice(0, 2).toUpperCase()}
                </div>
                <h3 className="text-xl font-black text-[#08345f] mb-3">{facility.title}</h3>
                <p className="text-sm text-[#667085] leading-relaxed">{facility.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#08345f] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-10">
          <div>
            <span className="inline-block bg-[#f7b731] text-[#08213c] px-3 py-1.5 rounded-sm text-xs font-black uppercase tracking-widest mb-4">
              Admissions
            </span>
            <h2 className="text-3xl md:text-4xl font-black leading-tight">
              A clear process from enquiry to confirmation
            </h2>
            <p className="mt-5 text-white/78 leading-relaxed">
              Parents can connect with the school office, visit the campus, complete the guided interaction, and finish admission formalities with the required documents.
            </p>
            <Link href="/admission" className="button-primary mt-7 inline-flex px-6 py-3 text-sm">
              Start Admission
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {admissionSteps.map((step, index) => (
              <article key={step} className="bg-white text-[#101828] rounded-sm p-6 shadow-xl">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-sm bg-[#f7b731] text-[#08213c] font-black">
                  {index + 1}
                </span>
                <p className="font-bold leading-relaxed">{step}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
