import { motion } from "framer-motion";

export default function PageHero({ eyebrow, title, subtitle, image }) {
  return (
    <section className="relative py-40 md:py-56 flex items-center justify-center overflow-hidden">
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-obsidian/70" />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/50 via-transparent to-obsidian" />
        </div>
      )}
      {!image && <div className="absolute inset-0 bg-obsidian" />}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-alabaster font-light italic leading-tight">
            {title}
          </h1>
          {subtitle && (
            <>
              <div className="golden-divider w-24 mx-auto my-8" />
              <p className="body-text max-w-2xl mx-auto">{subtitle}</p>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
