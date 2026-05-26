import Link from 'next/link';
import config from '@/data/config.json';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 mt-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h4 className="text-white font-bold text-lg mb-4">About Our School</h4>
          <p className="text-sm text-gray-400 leading-relaxed">Dedicated to academic rigor and holistic development, preparing students to lead tomorrow with integrity and wisdom.</p>
        </div>
        <div>
          <h4 className="text-white font-bold text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link href="/academics" className="hover:text-white transition">Academic Programs</Link></li>
            <li><Link href="/mpd" className="hover:text-white transition">Mandatory Public Disclosure</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-lg mb-4">CBSE Compliance</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Affiliation ID: {config.school.affiliation_id}</li>
            <li>Status: Secondary & Senior Secondary</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-lg mb-4">Locate Us</h4>
          <p className="text-sm text-gray-400 mb-2">{config.contact.address}</p>
          <p className="text-sm text-white font-semibold">Email: {config.contact.email}</p>
        </div>
      </div>
      <hr className="border-gray-800 my-8" />
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} {config.school.name}. All Rights Reserved.</p>
        <p>Designed and Managed via Custom Single-Tenant Framework</p>
      </div>
    </footer>
  );
}