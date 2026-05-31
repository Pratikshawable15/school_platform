import Link from 'next/link';
import config from '@/data/config.json';
import siteContent from '@/data/siteContent.json';

export default function Footer() {
  const { quickLinks } = siteContent.navigation;

  return (
    <footer className="bg-[#08213c] text-blue-100 pt-14 pb-6 mt-16 border-t-8 border-[#f7b731]">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        <div>
          <h4 className="text-white font-black text-lg mb-4">About Our School</h4>
          <p className="text-sm text-blue-100/75 leading-relaxed">{siteContent.footer.aboutText}</p>
        </div>
        <div>
          <h4 className="text-white font-black text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-[#f7b731] transition">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-black text-lg mb-4">CBSE Compliance</h4>
          <ul className="space-y-2 text-sm text-blue-100/75">
            <li>Affiliation ID: {config.school.affiliation_id}</li>
            <li>Status: {siteContent.footer.complianceStatus}</li>
            <li><Link href="/committees" className="hover:text-[#f7b731] transition">School Committees</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-black text-lg mb-4">Locate Us</h4>
          <p className="text-sm text-blue-100/75 mb-2">{config.contact.address}</p>
          <p className="text-sm text-white font-semibold">Email: {config.contact.email}</p>
        </div>
        <div>
          <h4 className="text-white font-black text-lg mb-4">Timings</h4>
          <ul className="space-y-2 text-sm text-blue-100/75">
            {siteContent.footer.timings.map((timing) => (
              <li key={timing}>{timing}</li>
            ))}
          </ul>
          <div className="flex gap-3 mt-5">
            {siteContent.footer.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="w-9 h-9 rounded-sm bg-white/10 flex items-center justify-center text-white hover:bg-[#f7b731] hover:text-[#08213c] transition font-black"
                aria-label={link.label}
              >
                {link.text}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-10 bg-white py-6">
        <div className="max-w-7xl mx-auto px-4">
          <iframe
            title="School location map"
            src={siteContent.footer.mapUrl}
            className="block w-full h-56 border-0 rounded-sm"
            loading="lazy"
          />
        </div>
      </div>
      <hr className="border-white/10 my-8" />
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs text-blue-100/55 gap-2">
        <p>&copy; {new Date().getFullYear()} {config.school.name}. All Rights Reserved.</p>
        <p>{siteContent.footer.credits}</p>
      </div>
    </footer>
  );
}
