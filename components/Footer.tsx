// components/Footer.tsx

import Link from "next/link";

type FooterLink = { text: string; href: string };
type FooterColumn = { category?: string; links: FooterLink[] };

const Footer = () => {
  const footerLinks: FooterColumn[] = [
    {
      category: "Company",
      links: [
        { text: "About", href: "#" },
        { text: "Jobs", href: "#" },
        { text: "Press", href: "#" },
        { text: "Investor Relations", href: "#" },
      ],
    },
    {
      category: "Help",
      links: [
        { text: "FAQ", href: "#" },
        { text: "Help Center", href: "#" },
        { text: "Account", href: "#" },
        { text: "Privacy", href: "#" },
      ],
    },
    {
      category: "Account",
      links: [
        { text: "Manage Profile", href: "#" },
        { text: "Redeem Gift Card", href: "#" },
        { text: "Settings", href: "#" },
        { text: "Sign out", href: "#" },
      ],
    },
    {
      category: "Media",
      links: [
        { text: "Ways to Watch", href: "#" },
        { text: "Media Center", href: "#" },
        { text: "Contact Us", href: "#" },
        { text: "Legal", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-black px-4 py-10 text-gray-300 md:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-6">Questions? Contact us.</p>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {footerLinks.map((col, colIndex) => (
            <div key={colIndex}>
              {/* Optional: Render category if desired, but WebFlix footer doesn't typically show these headers */}
              {/* <h3 className="text-white text-lg font-semibold mb-3">{col.category}</h3> */}
              <ul>
                {col.links.map((link, linkIndex) => (
                  <li key={linkIndex} className="mb-2">
                    <Link href={link.href} className="text-sm hover:underline">
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <select className="rounded bg-gray-800 p-2 text-white">
            <option>English</option>
            <option>اردو</option>
            {/* Add other languages as needed */}
          </select>
        </div>

        <p className="text-sm">WebFlix Pakistan</p>
        <p className="mt-2 text-xs">
          This page is protected by Google reCAPTCHA to ensure you are not a
          bot.{" "}
          <Link href="#" className="text-blue-500 hover:underline">
            Learn more.
          </Link>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
