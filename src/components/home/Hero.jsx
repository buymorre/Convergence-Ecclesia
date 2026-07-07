import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-48">
      <div className="absolute inset-0">
        <img
          src="https://media.base44.com/images/public/6a3e51ebfeb2ef4c09dd51fc/99f7ae520_generated_aee87f5f.png"
          alt="Sacred golden light on marble"
          className="w-full h-full object-cover" />
        
        <div className="absolute inset-0 bg-obsidian/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-transparent to-obsidian" />
      </div>
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
          <p className="text-brass/80 text-xs md:text-sm tracking-[0.4em] uppercase mb-8 font-body font-light">
            A Global Movement of Convergence
          </p>
          <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-alabaster font-light leading-none tracking-wide">
            <span className="italic text-6xl">The</span>
            <br />
            <span className="text-brass">Convergence</span>
            <br />
            <span className="tracking-[0.15em]">Ecclesia</span>
          </h1>
          <div className="golden-divider w-32 mx-auto my-10" />
          <p className="text-alabaster/60 text-lg md:text-xl tracking-[0.2em] uppercase font-body font-light mb-14">
            One Table · One Body · One Mission
          </p>
            <Link
              to="/programs"
              className="inline-block border border-brass/40 text-brass hover:bg-brass/10 px-12 py-4 text-sm tracking-[0.3em] uppercase font-body font-light transition-all duration-500">
  
              Enter the Presence
            </Link>
        </motion.div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="w-px h-12 bg-gradient-to-b from-brass/50 to-transparent" />
      </div>
    </section>);

}