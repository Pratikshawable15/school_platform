import config from "@/data/config.json";

export const metadata = {
  title: `School Overview | ${config.school.name}`,
  description: `Overview of ${config.school.name}.`,
};

export default function SchoolOverviewPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <span className={`text-xs uppercase tracking-widest ${config.theme.textPrimary} font-extrabold block mb-2`}>
          About Us
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5">
          School Overview
        </h1>
        <p className="text-gray-600 leading-relaxed mb-5">
          {config.school.name} is built around academic rigor, personal growth,
          and a safe learning environment where students can discover their
          strengths.
        </p>
        <p className="text-gray-600 leading-relaxed">
          With structured learning, experienced faculty, and attention to
          co-curricular development, the school focuses on preparing students for
          confident, responsible, and purposeful futures.
        </p>
      </div>
      <img
        src={config.homepage.welcome.image}
        alt="School campus overview"
        className="w-full h-64 sm:h-[360px] object-cover rounded-lg shadow-xl"
      />
    </section>
  );
}
