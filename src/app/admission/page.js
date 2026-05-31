import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";
import CheckIcon from "@/components/CheckIcon";

export const metadata = {
  title: `Admission | ${config.school.name}`,
  description: `Admission enquiry and procedure for ${config.school.name}.`,
};

const { steps, documents, brochurePath } = siteContent.admission;

const admissionHighlights = [
  "Admissions open for new academic session",
  "Campus visit and parent counselling support",
  "Interaction or assessment guided by the admission team",
  "Simple document submission and onboarding process",
];

const admissionJourney = [
  {
    title: "Counsellor Interaction",
    description:
      "Meet our admission team to understand the school program, facilities, eligibility, and class-wise guidance.",
  },
  {
    title: "Prospectus & Campus Visit",
    description:
      "Explore the campus, learning spaces, activity areas, and collect brochure details for informed planning.",
  },
  {
    title: "Form & Documents",
    description:
      "Submit the admission form along with the required records for verification and smooth processing.",
  },
  {
    title: "Student Interaction",
    description:
      "Complete the child interaction or assessment so the school can understand learning readiness and support needs.",
  },
];

const schoolStrengths = [
  "Concept-focused classroom teaching",
  "Academic guidance and parent communication",
  "Sports, cultural, and enrichment activities",
  "Science, computer, library, and activity spaces",
  "Safe, supervised, and child-friendly campus",
  "Balanced focus on confidence, values, and skills",
];

const faqItems = [
  {
    question: "How can parents start the admission process?",
    answer:
      "Parents can submit the enquiry form, call the school office, or visit the campus during office hours for admission guidance.",
  },
  {
    question: "Is an interaction or assessment required?",
    answer:
      "Yes, the admission team may schedule an age-appropriate interaction or assessment depending on the class applied for.",
  },
  {
    question: "When should documents be submitted?",
    answer:
      "Documents should be submitted after the enquiry and interaction stage, as guided by the admission office.",
  },
];

export default function AdmissionPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#08213c] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1600')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08213c] via-[#08345f]/90 to-[#0d5a9b]/45" />
        <div className="absolute bottom-0 left-0 h-2 w-full bg-[#f7b731]" />
        <div className="relative max-w-7xl mx-auto px-4 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_390px] gap-8 lg:gap-12 items-center">
            <div>
              <p className="bg-[#f7b731] text-[#08213c] inline-block px-4 py-2 rounded-sm text-xs font-black uppercase tracking-widest mb-5">
                Admission Open
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight max-w-4xl">
                Begin your child&apos;s learning journey with{" "}
                {config.school.name}
              </h1>
              <p className="text-white/88 leading-relaxed max-w-2xl mt-5 text-base md:text-lg">
                A clear admission process, personal counselling, campus
                guidance, and a nurturing environment for academic and holistic
                growth.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 max-w-3xl">
                {admissionHighlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 bg-white/10 border border-white/15 rounded-sm px-4 py-3 backdrop-blur"
                  >
                    <span className="mt-1 h-2.5 w-2.5 rounded-sm bg-[#f7b731] shrink-0" />
                    <span className="text-sm font-semibold text-white/90">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white text-gray-900 rounded-sm shadow-2xl p-6 md:p-7 border-t-4 border-[#f7b731]">
              <p className="text-xs font-black uppercase tracking-widest text-[#c83c32] mb-2">
                Quick Enquiry
              </p>
              <h2 className="text-2xl font-black mb-5 text-[#08345f]">
                Talk to Admission Office
              </h2>
              <form className="space-y-4">
                <label className="block">
                  <span className="text-sm font-bold text-gray-700">
                    Student Name
                  </span>
                  <input
                    type="text"
                    name="studentName"
                    className="mt-2 w-full rounded border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-900"
                    placeholder="Enter student name"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-sm font-bold text-gray-700">
                      Class
                    </span>
                    <input
                      type="text"
                      name="class"
                      className="mt-2 w-full rounded border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-900"
                      placeholder="Class"
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm font-bold text-gray-700">
                      Phone
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      className="mt-2 w-full rounded border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-900"
                      placeholder="Contact"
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

                <button
                  type="button"
                  className="button-primary w-full px-6 py-3 text-sm"
                >
                  Submit Enquiry
                </button>
              </form>
              <p className="text-sm text-gray-600 mt-5 leading-relaxed">
                Need help? Call {config.contact.phone} or email{" "}
                {config.contact.email}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-10 items-start">
            <div>
              <p className="section-kicker mb-3">
                Admission Procedure
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-[#101828] leading-tight mb-4">
                Simple steps from enquiry to confirmation
              </h2>
              <p className="text-gray-600 leading-relaxed max-w-3xl mb-8">
                Share your details and our office team will guide you through
                every stage, from campus visit and counselling to document
                verification and final admission formalities.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {steps.map((step, index) => (
                  <div
                    key={step}
                    className="school-card rounded-sm p-5 bg-white border-t-4 border-t-[#f7b731]"
                  >
                    <span className="bg-[#08345f] text-white w-10 h-10 rounded-sm flex items-center justify-center font-black text-sm mb-4">
                      {index + 1}
                    </span>
                    <p className="text-gray-700 leading-relaxed font-semibold">
                      {step}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <p className="section-kicker mb-3">
                  Guided Admission Journey
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {admissionJourney.map((item) => (
                    <article
                      key={item.title}
                      className="school-card rounded-sm p-6"
                    >
                      <h3 className="text-xl font-black text-[#08345f] mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 space-y-6">
              <div className="bg-[#08345f] text-white rounded-sm p-6 shadow-lg border-b-4 border-[#f7b731]">
                <p className="text-[#ffd05b] font-black uppercase tracking-widest text-xs mb-3">
                  Visit Us
                </p>
                <h2 className="text-2xl font-black mb-3">
                  Schedule a campus visit
                </h2>
                <p className="text-white/85 leading-relaxed text-sm">
                  Meet the admission office, view learning spaces, and discuss
                  the right class pathway for your child.
                </p>
                <div className="mt-5 space-y-3 text-sm font-semibold">
                  <p>{config.contact.phone}</p>
                  <p>{config.contact.email}</p>
                  <p>{config.contact.address}</p>
                </div>
              </div>

              <div className="bg-[#f7b731] text-[#08213c] rounded-sm p-6 shadow-sm">
                <h2 className="text-xl font-black mb-3">
                  School Brochure
                </h2>
                <p className="text-sm leading-relaxed mb-5">
                  View or download the brochure for academics, facilities,
                  admission process, and campus life.
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href={brochurePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-secondary px-5 py-3 text-sm text-center"
                  >
                    Open Brochure
                  </a>
                  <a
                    href={brochurePath}
                    download
                    className="bg-white text-[#08213c] px-5 py-3 rounded-sm font-black text-sm hover:opacity-90 transition text-center"
                  >
                    Download Brochure
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee]">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <p className="section-kicker mb-3">
                Document Checklist
              </p>
              <h2 className="text-3xl font-black text-[#101828] mb-6">
                Keep these documents ready
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {documents.map((document) => (
                  <div
                    key={document}
                    className="flex items-center gap-3 text-sm font-semibold text-gray-700 bg-white border border-[#e7dfd2] rounded-sm px-4 py-3 shadow-sm"
                  >
                    <CheckIcon />
                    <span>{document}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="section-kicker mb-3">
                Why Choose Us
              </p>
              <h2 className="text-3xl font-black text-[#101828] mb-6">
                A balanced school experience
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {schoolStrengths.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 bg-white border border-[#e7dfd2] rounded-sm px-4 py-3 shadow-sm"
                  >
                    <span className="mt-1 h-2.5 w-2.5 rounded-sm bg-[#f7b731] shrink-0" />
                    <span className="text-sm font-semibold text-gray-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-8">
            <div>
              <p className="section-kicker mb-3">
                FAQ
              </p>
              <h2 className="text-3xl font-black text-[#101828]">
                Admission questions
              </h2>
            </div>
            <div className="space-y-4">
              {faqItems.map((item) => (
                <article
                  key={item.question}
                  className="border border-[#e7dfd2] rounded-sm p-5 bg-[#f7f4ee]"
                >
                  <h3 className="font-black text-[#08345f] mb-2">
                    {item.question}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
