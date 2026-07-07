import FadeIn from "./FadeIn";
import founderPhoto from "@/assets/images/leader_founder.jpg";

const leaders = [
  { name: "Founder & Convener", role: "Vision & Global Direction", photo: founderPhoto },
  { name: "Director of Programs", role: "Summits, Academy & Fellowship" },
  { name: "Director of Chapters", role: "Global Chapter Network" },
  { name: "Director of Youth", role: "Campus Converge & Creat8" },
];

export default function Leadership() {
  return (
    <section id="leadership" className="bg-obsidian relative py-32 md:py-48 px-[6vw]">
      <div className="golden-divider w-full mb-24" />
      <FadeIn><p className="eyebrow mb-6">Those Who Steward the Vision</p></FadeIn>
      <FadeIn delay={0.1}>
        <h2 className="h2-section mb-16">Leadership</h2>
      </FadeIn>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {leaders.map((l, i) => (
          <FadeIn key={l.name} delay={i * 0.08} className="glass-panel p-8 text-center">
            {l.photo ? (
              <img
                src={l.photo}
                alt={l.name}
                className="w-20 h-20 rounded-full object-cover object-top mx-auto mb-6 border border-brass/30"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-brass/10 border border-brass/30 mx-auto mb-6" />
            )}
            <h3 className="font-heading text-lg text-alabaster font-light italic mb-2">{l.name}</h3>
            <p className="text-brass/70 text-xs tracking-[0.15em] uppercase font-body">{l.role}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
