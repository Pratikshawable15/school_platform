import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";

export const metadata = {
  title: `Student Services | ${config.school.name}`,
  description: `Student services at ${config.school.name}.`,
};

const services = siteContent.academics.studentServices;

export default function StudentServicesPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="max-w-3xl mb-10">
        <span className={`text-xs uppercase tracking-widest ${config.theme.textPrimary} font-extrabold block mb-2`}>
          Academics
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
          Student Services
        </h1>
        <p className="text-gray-600 leading-relaxed">
          Student services are designed to help every learner feel supported,
          guided, and ready to participate fully in school life.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {services.map((service) => (
          <div key={service} className="bg-white border border-gray-100 rounded-lg shadow-sm p-5 text-center">
            <p className="font-bold text-gray-800">{service}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
