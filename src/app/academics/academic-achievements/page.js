import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: `Academic Achievements | ${config.school.name}`,
  description: `Academic achievements at ${config.school.name}.`,
};

const { boardResults, achievementGroups } = siteContent.academics;

export default function AcademicAchievementsPage() {
  return (
    <>
      <PageHero
        section="Academics"
        title="Academic Achievements"
        subtitle="Board results, student achievements, inter-school recognition, and school awards."
        crumbs={[{ label: "Academics", href: "/academics" }, { label: "Academic Achievements" }]}
      />
    <section className="max-w-7xl mx-auto px-4 py-12">

      <div className="bg-white border border-gray-100 rounded-lg shadow-sm overflow-x-auto mb-8">
        <div className={`${config.theme.primary} text-white px-6 py-4`}>
          <h2 className="text-xl font-extrabold">Board Results</h2>
        </div>
        <div className="grid min-w-[560px] grid-cols-4 bg-gray-50 px-5 py-3 text-xs uppercase tracking-wider font-bold text-gray-500">
          <p>Class</p>
          <p>Registered</p>
          <p>Passed</p>
          <p>Pass %</p>
        </div>
        {boardResults.map((result) => (
          <div
            key={result.className}
            className="grid min-w-[560px] grid-cols-4 px-5 py-4 border-t border-gray-100 text-sm font-semibold text-gray-700"
          >
            <p className={config.theme.textPrimary}>{result.className}</p>
            <p>{result.registered}</p>
            <p>{result.passed}</p>
            <p>{result.percentage}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {achievementGroups.map((group) => (
          <article
            key={group.title}
            className="bg-white border border-gray-100 rounded-lg shadow-sm p-6"
          >
            <h2 className={`text-xl font-bold ${config.theme.textPrimary} mb-4`}>
              {group.title}
            </h2>
            <div className="space-y-3">
              {group.items.map((item) => (
                <p
                  key={item}
                  className="bg-gray-50 rounded px-4 py-3 text-sm font-semibold text-gray-700"
                >
                  {item}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
    </>
  );
}
