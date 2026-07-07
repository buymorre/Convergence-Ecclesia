import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Connect", href: "/connect" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-obsidian/80 backdrop-blur-md border-b border-brass/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="The Convergence Ecclesia logo"
            className="h-28 w-28 object-contain"
          />
          {/* <div className="font-body">
            <p className="text-alabaster text-xs tracking-[0.3em]">THE</p>
            <p className="text-brass font-heading text-lg tracking-[0.15em] -mt-1">CONVERGENCE</p>
            <p className="text-alabaster/60 text-xs tracking-[0.3em]">ECCLESIA</p>
          </div> */}
        </Link>
        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <Link key={l.label} to={l.href} className="text-obsidian bg-brass hover:bg-brass/80 text-xs tracking-[0.2em] uppercase transition-colors px-4 py-2 rounded-sm">
              {l.label}
            </Link>
          ))}
        </div>
        <button className="lg:hidden text-brass" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-obsidian border-t border-brass/10 px-6 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <Link key={l.label} to={l.href} onClick={() => setOpen(false)} className="text-alabaster/70 hover:text-brass text-sm tracking-[0.2em] uppercase transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}