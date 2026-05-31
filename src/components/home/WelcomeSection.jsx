export default function WelcomeSection({ data }) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
      <div>
        <span className="section-kicker mb-3">
          {data.tagline}
        </span>
        <h2 className="text-3xl sm:text-4xl font-black text-[#101828] mb-6 leading-tight">{data.title}</h2>
        <p className="text-[#667085] leading-relaxed mb-7 text-base md:text-lg">
          {data.description}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="school-card rounded-sm p-5 border-l-4 border-l-[#f7b731]">
            <h4 className="font-black text-[#08345f]">Our Mission</h4>
            <p className="text-sm text-[#667085] mt-2 leading-relaxed">{data.mission}</p>
          </div>
          <div className="school-card rounded-sm p-5 border-l-4 border-l-[#1d8a63]">
            <h4 className="font-black text-[#08345f]">Our Vision</h4>
            <p className="text-sm text-[#667085] mt-2 leading-relaxed">{data.vision}</p>
          </div>
        </div>
      </div>
      <div className="relative">
        <div className="absolute -left-4 -top-4 h-24 w-24 border-l-8 border-t-8 border-[#f7b731]" />
        <img 
          src={data.image} 
          alt="School Environment" 
          className="relative rounded-sm shadow-2xl w-full object-cover h-72 sm:h-[390px] border-8 border-white" 
        />
        <div className="absolute -bottom-6 right-4 bg-[#c83c32] text-white p-5 shadow-xl max-w-56 rounded-sm">
          <p className="text-xs font-black uppercase tracking-widest text-white/80">Learning Culture</p>
          <p className="mt-1 text-xl font-black leading-tight">Academics with values</p>
        </div>
      </div>
    </section>
  );
}
