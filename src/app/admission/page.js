import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";
import CheckIcon from "@/components/CheckIcon";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: `Admission | ${config.school.name}`,
  description: `Admission enquiry and procedure for ${config.school.name}.`,
};

const { steps, documents, brochurePath } = siteContent.admission;

export default function AdmissionPage() {
  return (
    <>
      <PageHero
        section="Admission"
        title="Admission Enquiry"
        subtitle={`Begin your child's admission journey with ${config.school.name}.`}
        crumbs={[{ label: "Admission" }]}
      />
      <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(320px,420px)] gap-10 items-start">
        <div>
          <p className="text-gray-600 leading-relaxed mb-8">
            Share your details and our office team will guide you through the
            next steps.
          </p>

          <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-4">
              Admission Procedure
            </h2>
            <div className="space-y-4">
              {steps.map((step, index) => (
                <div key={step} className="flex gap-4">
                  <span className={`${config.theme.primary} text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0`}>
                    {index + 1}
                  </span>
                  <p className="text-gray-600 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-4">
              Document Checklist
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {documents.map((document) => (
                <div key={document} className="flex items-center gap-3 text-sm font-semibold text-gray-700 bg-gray-50 rounded px-4 py-3">
                  <CheckIcon />
                  <span>{document}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        <aside className="space-y-6 lg:sticky lg:top-24">
        <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-6 md:p-8">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-5">
            Enquiry Form
          </h2>

          <form className="space-y-5">
            <label className="block">
              <span className="text-sm font-bold text-gray-700">Student Name</span>
              <input
                type="text"
                name="studentName"
                className="mt-2 w-full rounded border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-900"
                placeholder="Enter student name"
              />
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <label className="block">
                <span className="text-sm font-bold text-gray-700">Class</span>
                <input
                  type="text"
                  name="class"
                  className="mt-2 w-full rounded border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-900"
                  placeholder="Admission for class"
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

          <div className={`${config.theme.accent} text-blue-950 rounded-lg p-5 mt-6`}>
            <p className="font-bold">Need help?</p>
            <p className="text-sm mt-1">
              Call {config.contact.phone} or email {config.contact.email}.
            </p>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-6">
          <div className="flex items-start gap-4">
            <span className="w-11 h-11 rounded bg-blue-50 text-blue-900 flex items-center justify-center font-black text-sm shrink-0">
              PDF
            </span>
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 mb-2">
                School Brochure
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                View or download the school brochure for academics, facilities,
                admission process, and campus life.
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 mt-5">
            <a
              href={brochurePath}
              target="_blank"
              rel="noopener noreferrer"
              className={`${config.theme.primary} text-white px-5 py-3 rounded font-bold text-sm hover:opacity-90 transition text-center`}
            >
              Open Brochure
            </a>
            <a
              href={brochurePath}
              download
              className={`${config.theme.accent} text-blue-950 px-5 py-3 rounded font-bold text-sm hover:opacity-90 transition text-center`}
            >
              Download Brochure
            </a>
          </div>
        </div>
        </aside>
      </div>
    </section>
    </>
  );
}
