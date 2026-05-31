import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";

export const metadata = {
  title: `Curriculum Details | ${config.school.name}`,
  description: `Curriculum details at ${config.school.name}.`,
};

const curriculumPoints = siteContent.academics.curriculumPoints;

export default function CurriculumDetailsPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="max-w-3xl mb-10">
        <span className={`text-xs uppercase tracking-widest ${config.theme.textPrimary} font-extrabold block mb-2`}>
          Academics
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
          Curriculum Details
        </h1>
        <p className="text-gray-600 leading-relaxed">
          The curriculum is designed to build strong foundations, encourage
          inquiry, and prepare students for confident academic progression.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {curriculumPoints.map((point) => (
          <div key={point} className="bg-white border border-gray-100 rounded-lg shadow-sm p-6">
            <h2 className={`text-lg font-bold ${config.theme.textPrimary}`}>
              {point}
            </h2>
          </div>
        ))}
      </div>
    </section>
  );
}
