import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: `Contact Us | ${config.school.name}`,
  description: `Contact details for ${config.school.name}.`,
};

const contactCards = siteContent.contact.cards;

export default function ContactPage() {
  return (
    <>
      <PageHero
        section="Contact Us"
        title="Get in Touch"
        subtitle={`Reach out to ${config.school.name} for admissions, campus visits, academic enquiries, or general information.`}
        crumbs={[{ label: "Contact" }]}
      />
    <section className="max-w-7xl mx-auto px-4 py-12">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
        {contactCards.map((item) => (
          <article
            key={item.label}
            className="bg-white border border-gray-100 rounded-lg shadow-sm p-6"
          >
            <h2 className={`text-lg font-bold ${config.theme.textPrimary} mb-2`}>
              {item.label}
            </h2>
            <p className="text-gray-900 font-semibold mb-3">{config.contact[item.valueKey]}</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              {item.helper}
            </p>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-6 md:p-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-5">
            Send an Enquiry
          </h2>

          <form className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <label className="block">
                <span className="text-sm font-bold text-gray-700">Name</span>
                <input
                  type="text"
                  name="name"
                  className="mt-2 w-full rounded border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-900"
                  placeholder="Parent or student name"
                />
              </label>

              <label className="block">
                <span className="text-sm font-bold text-gray-700">Phone</span>
                <input
                  type="tel"
                  name="phone"
                  className="mt-2 w-full rounded border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-900"
                  placeholder="Contact number"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-sm font-bold text-gray-700">Email</span>
              <input
                type="email"
                name="email"
                className="mt-2 w-full rounded border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-900"
                placeholder="Email address"
              />
            </label>

            <label className="block">
              <span className="text-sm font-bold text-gray-700">Message</span>
              <textarea
                name="message"
                rows="5"
                className="mt-2 w-full rounded border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-900 resize-none"
                placeholder="Write your enquiry"
              />
            </label>

            <button
              type="button"
              className={`${config.theme.primary} text-white px-6 py-3 rounded font-bold text-sm hover:opacity-90 transition`}
            >
              Submit Enquiry
            </button>
          </form>
        </div>

        <aside className="space-y-5">
          <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-6 md:p-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-4">
              School Office
            </h2>
            <div className="space-y-3 text-gray-600">
              <p>
                <strong className="text-gray-900">Office Hours:</strong>{" "}
                {siteContent.contact.officeHours}
              </p>
              <p>
                <strong className="text-gray-900">Admissions:</strong>{" "}
                {siteContent.contact.admissionsNote}
              </p>
              <p>
                <strong className="text-gray-900">Affiliation No:</strong>{" "}
                {config.school.affiliation_id}
              </p>
            </div>
          </div>

          <div className={`${config.theme.primary} text-white rounded-lg p-6 md:p-8`}>
            <h2 className="text-xl sm:text-2xl font-extrabold mb-3">
              Plan a School Visit
            </h2>
            <p className="text-sm leading-relaxed text-white/90 mb-5">
              Meet the team, understand the learning environment, and explore
              the campus before admission.
            </p>
            <a
              href="/admission"
              className={`${config.theme.accent} text-blue-950 px-5 py-3 rounded font-bold text-sm inline-block hover:opacity-90 transition`}
            >
              Admission Enquiry
            </a>
          </div>
        </aside>
      </div>
    </section>
    </>
  );
}
