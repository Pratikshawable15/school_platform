import Link from "next/link";

export default function PageHero({ title, subtitle, section, crumbs = [] }) {
  return (
    <section className="relative overflow-hidden bg-[#08345f] text-white">
      <div
        className="absolute inset-0 opacity-25 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1600')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#08345f] via-[#08345f]/95 to-[#0d5a9b]/75" />
      <div className="absolute bottom-0 left-0 h-2 w-full bg-[#f7b731]" />
      <div className="relative max-w-7xl mx-auto px-4 py-12 md:py-16">
        <nav className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-wider text-white/75 mb-5">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          {crumbs.map((crumb) => (
            <span key={crumb.href || crumb.label} className="flex items-center gap-2">
              <span>/</span>
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-white transition">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {section && (
          <p className="bg-[#f7b731] text-[#08213c] inline-block px-3 py-1.5 rounded-sm text-xs font-black uppercase tracking-widest mb-4">
            {section}
          </p>
        )}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-normal mb-4 max-w-4xl leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-white/86 leading-relaxed max-w-3xl text-base md:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
