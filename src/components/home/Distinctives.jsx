import FadeIn from "./FadeIn";
import distinctivesPhoto from "@/assets/images/philosophy_photo1_speaker.jpeg";

const items = [
  { n: "01", title: "Convergence Over Silos", text: "Brings together faith leaders, business leaders, innovators, educators, creatives, policymakers and community builders in one collaborative ecosystem." },
  { n: "02", title: "Kingdom-Centered", text: "Focuses on shared mission and Kingdom values rather than denominational affiliation. Creates a neutral table where diverse traditions can collaborate." },
  { n: "03", title: "Formation & Transformation", text: "Develops both the character and competence of leaders. Combines spiritual maturity with leadership excellence and practical impact." },
  { n: "04", title: "Conversation to Action", text: "Moves beyond conferences and networking. Produces initiatives, partnerships, projects, and measurable community transformation." },
  { n: "05", title: "Multi-Generational Pipeline", text: "Equips volunteers, fellows, ambassadors, chapter leaders, and global leaders through a clear leadership journey across generations." },
  { n: "06", title: "Local Impact, Global Movement", text: "Chapters address local challenges while remaining connected to a global ecosystem of learning, collaboration, and support." },
];

export default function Distinctives() {
  return (
    <section id="distinctives" className="bg-obsidian relative py-32 md:py-48 px-[6vw]">
      <div className="golden-divider w-full mb-24" />
      <FadeIn><p className="eyebrow mb-6">A Catalytic Ecosystem</p></FadeIn>
      <FadeIn delay={0.1}>
        <h2 className="h2-section mb-16">What Makes Us Different</h2>
      </FadeIn>
      <FadeIn className="relative mb-16">
        <img
          src={distinctivesPhoto}
          alt="A leader addressing a gathered crowd outdoors"
          className="w-full h-64 md:h-[28rem] object-cover object-[center_38%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />
      </FadeIn>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <FadeIn key={it.n} delay={i * 0.08} className="glass-panel p-8">
            <p className="text-brass/50 font-heading text-3xl italic mb-4">{it.n}</p>
            <h3 className="h3-card mb-4">{it.title}</h3>
            <p className="body-small">{it.text}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
