import { Link } from 'react-router-dom';
import { GraduationCap, Code, MessageCircle, Briefcase, Camera, Mail } from 'lucide-react';

const footerLinks = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Premium', href: '/premium' },
    { label: 'Marketplace', href: '/projects' },
  ],
  Resources: [
    { label: 'Learning Hub', href: '/learn' },
    { label: 'Study Groups', href: '/groups' },
    { label: 'Blog', href: '#' },
    { label: 'Help Center', href: '#' },
  ],
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Partners', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'Refund Policy', href: '#' },
  ],
};

const socials = [
  { icon: MessageCircle, href: '#', label: 'Twitter' },
  { icon: Briefcase, href: '#', label: 'LinkedIn' },
  { icon: Camera, href: '#', label: 'Instagram' },
  { icon: Code, href: '#', label: 'GitHub' },
];

export default function Footer() {
  return (
    <footer className="bg-surface-900 dark:bg-surface-950 text-surface-400 border-t border-surface-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-xl text-white">
                Student<span className="text-primary-400">Hub</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              India's largest verified student ecosystem. Learn, create, earn, and get hired — all in one place.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} className="w-10 h-10 rounded-xl bg-surface-800 hover:bg-primary-600 flex items-center justify-center transition-colors">
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4 text-sm">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm hover:text-primary-400 transition-colors">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-surface-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm">© {new Date().getFullYear()} StudentHub. All rights reserved.</p>
          <div className="flex items-center gap-2 text-sm">
            <Mail className="w-4 h-4" />
            <a href="mailto:hello@studenthub.in" className="hover:text-primary-400 transition-colors">hello@studenthub.in</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
