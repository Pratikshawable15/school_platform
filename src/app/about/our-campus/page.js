import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";

export const metadata = {
  title: `Our Campus | ${config.school.name}`,
  description: `Campus and facilities of ${config.school.name}.`,
};

const facilities = siteContent.about.campusFacilities;

export default function OurCampusPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
        <div>
          <span className={`text-xs uppercase tracking-widest ${config.theme.textPrimary} font-extrabold block mb-2`}>
            About Us
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5">
            Our Campus
          </h1>
          <p className="text-gray-600 leading-relaxed">
            Our campus is planned to support learning, safety, creativity, and
            student wellbeing through purposeful academic and activity spaces.
          </p>
        </div>
        <img
          src={config.homepage.welcome.image}
          alt="School campus"
          className="w-full h-64 sm:h-[340px] object-cover rounded-lg shadow-xl"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {facilities.map((facility) => (
          <div key={facility} className="bg-white border border-gray-100 rounded-lg shadow-sm p-5 text-center">
            <p className="font-bold text-gray-800">{facility}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
