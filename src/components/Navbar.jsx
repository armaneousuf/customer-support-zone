import { useState } from "react";

const links = ["Home", "FAQ", "Changelog", "Blog", "Download", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative mt-10 px-2">
      <div className="flex items-center justify-between">
        <div className="text-[#130B2D] font-bold text-xl md:text-2xl">
          CS — Ticket System
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <ul className="flex items-center gap-4">
            {links.map((link) => (
              <li key={link}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
          <button className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] p-2 rounded text-white cursor-pointer">
            + New Ticket
          </button>
        </div>

        <button
          className="lg:hidden text-2xl cursor-pointer"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="lg:hidden absolute left-0 right-0 top-full z-10 mt-2 rounded-xl bg-white p-4 shadow-lg">
          <ul className="flex flex-col gap-3">
            {links.map((link) => (
              <li key={link}>
                <a href="#" onClick={() => setOpen(false)}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
          <button className="mt-4 w-full bg-linear-to-r from-[#632EE3] to-[#9F62F2] p-2 rounded text-white cursor-pointer">
            + New Ticket
          </button>
        </div>
      )}
    </nav>
  );
}
