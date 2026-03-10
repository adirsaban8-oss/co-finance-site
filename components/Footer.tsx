import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/highlights", label: "Highlights" },
  { href: "/services", label: "Services" },
  { href: "/our-clients", label: "Our Clients" },
  { href: "/who-we-are", label: "Who We Are" },
  { href: "/contact-us", label: "Contact Us" },
];

export default function Footer() {
  return (
    <footer className="bg-[#e6e7e8] w-full px-4 md:px-[25px] py-6 md:py-[25px] pb-2 md:pb-[5px]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {/* Column 1 - Navigation */}
        <div>
          <h3 className="text-[#727376] uppercase text-[17px] font-bold mb-4">Co-Finance</h3>
          <ul className="space-y-1">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[#6d6e71] capitalize text-sm hover:text-[#c7a008] transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2 - Contact */}
        <div>
          <h3 className="text-[#727376] uppercase text-[17px] font-bold mb-4">Contact</h3>
          <ul className="space-y-2">
            <li className="text-[#6d6e71] text-sm flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
              +972-54-6470945
            </li>
            <li className="text-[#6d6e71] text-sm flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              <a href="mailto:oren@co-finance.co.il" className="text-[#6d6e71] hover:text-[#c7a008] transition-colors">
                oren@co-finance.co.il
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3 - Follow Us */}
        <div>
          <h3 className="text-[#727376] uppercase text-[17px] font-bold mb-4">Follow Us</h3>
          <a
            href="https://www.linkedin.com/in/oren-attiya-cpa-98663544/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6d6e71] hover:text-[#c7a008] transition-colors"
            aria-label="LinkedIn"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto mt-4">
        <p className="text-[#6d6e71] text-[10pt] text-left">©2018 CO-Finance</p>
      </div>
    </footer>
  );
}
