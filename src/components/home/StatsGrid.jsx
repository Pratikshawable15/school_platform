export default function StatsGrid({ stats }) {
  return (
    <section className="max-w-6xl mx-auto px-4 mt-8 md:mt-10 relative z-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
      {stats.map((stat, index) => (
        <div key={index} className="school-card p-5 md:p-6 rounded-sm text-center border-t-4 border-t-[#f7b731]">
          <h3 className="text-2xl md:text-3xl font-black text-[#08345f] mb-1">
            {stat.value}
          </h3>
          <p className="text-[11px] md:text-xs uppercase tracking-wider text-[#667085] font-black">
            {stat.label}
          </p>
        </div>
      ))}
    </section>
  );
}
