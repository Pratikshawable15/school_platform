import config from "@/data/config.json";

export const metadata = {
  title: `Mission & Vision | ${config.school.name}`,
  description: `Mission and vision of ${config.school.name}.`,
};

export default function MissionVisionPage() {
  const { welcome } = config.homepage;
  const borderPrimary = config.theme.primary.replace("bg-", "border-");

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="max-w-3xl mb-10">
        <span className={`text-xs uppercase tracking-widest ${config.theme.textPrimary} font-extrabold block mb-2`}>
          About Us
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
          Mission & Vision
        </h1>
        <p className="text-gray-600 leading-relaxed">
          Our mission and vision define how we nurture students academically,
          ethically, creatively, and socially.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="bg-white border border-gray-100 rounded-lg shadow-sm p-6 sm:p-8">
          <div className="border-l-4 border-yellow-500 pl-5">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">{welcome.mission}</p>
          </div>
        </article>
        <article className="bg-white border border-gray-100 rounded-lg shadow-sm p-6 sm:p-8">
          <div className={`border-l-4 ${borderPrimary} pl-5`}>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">{welcome.vision}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
