export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-brass/10 py-12 px-[6vw] text-center">
      <p className="text-alabaster/50 text-xs tracking-[0.3em] uppercase font-body">
        The Convergence Ecclesia — One Table · One Body · One Mission
      </p>
      <p className="text-alabaster/30 text-xs font-body mt-3">© {new Date().getFullYear()} The Convergence Ecclesia. All rights reserved.</p>
    </footer>
  );
}