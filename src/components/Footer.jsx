const columns = [
  { title: "Company", links: ["About Us", "Our Mission", "Contact Sales"] },
  {
    title: "Services",
    links: ["Products & Services", "Customer Stories", "Download Apps"],
  },
  {
    title: "Information",
    links: ["Privacy Policy", "Terms & Conditions", "Join Us"],
  },
];

const socials = [
  {
    label: "Twitter",
    href: "#",
    path: "M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z",
  },
  {
    label: "YouTube",
    href: "#",
    path: "M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z",
  },
  {
    label: "Facebook",
    href: "#",
    path: "M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z",
  },
];

const headingClass =
  "footer-title mb-2 text-base normal-case text-white opacity-100";
const linkClass =
  "link link-hover text-zinc-400 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="mt-10 w-full bg-black text-white rounded">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="footer grid-cols-2 gap-x-6 gap-y-10 text-sm md:grid-cols-4 lg:grid-cols-[2fr_repeat(4,1fr)]">
          <div className="col-span-2 max-w-sm md:col-span-4 lg:col-span-1">
            <h2 className="text-2xl font-bold">CS — Ticket System</h2>
            <p className="leading-relaxed text-zinc-400">
              Track, assign and resolve customer support tickets in one place,
              so no request gets lost and every customer gets a reply.
            </p>
          </div>

          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h6 className={headingClass}>{title}</h6>
              {links.map((link) => (
                <a key={link} href="#" className={linkClass}>
                  {link}
                </a>
              ))}
            </nav>
          ))}

          <nav aria-label="Social">
            <h6 className={headingClass}>Social</h6>
            <div className="flex gap-3">
              {socials.map(({ label, href, path }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="rounded-full bg-zinc-900 p-2.5 text-zinc-300 transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-white"
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    className="fill-current"
                  >
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </nav>
        </div>

        <p className="mt-10 border-t border-zinc-800 pt-6 text-center text-sm text-zinc-500">
          © {new Date().getFullYear()} CS — Ticket System. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
