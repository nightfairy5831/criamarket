'use client';

const quickLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
];

export default function Footer() {
  return (
    <footer className="bg-primary-900 font-poppins text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        {/* 4-column grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1 — Brand */}
          <div className="flex flex-col gap-4">
            <span className="text-2xl font-bold text-white tracking-tight">
              Fit<span className="text-accent-500">Pro</span>
            </span>
            <p className="text-sm leading-relaxed text-gray-400">
              The all-in-one gym management platform that helps fitness businesses grow, retain
              members, and streamline operations effortlessly.
            </p>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-gray-400 hover:text-accent-500 transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Legal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Legal
            </h3>
            <ul className="flex flex-col gap-2">
              {legalLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-gray-400 hover:text-accent-500 transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              <li>
                <a
                  href="mailto:hello@fitpro.io"
                  className="hover:text-accent-500 transition-colors duration-200"
                >
                  hello@fitpro.io
                </a>
              </li>
              <li>
                <a
                  href="tel:+351210000000"
                  className="hover:text-accent-500 transition-colors duration-200"
                >
                  +351 210 000 000
                </a>
              </li>
              <li className="leading-relaxed">
                Avenida da Liberdade 110
                <br />
                1269-046 Lisboa, Portugal
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-gray-500">
          &copy; 2026 FitPro. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
