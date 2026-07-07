import FadeIn from "./FadeIn";
import pathwayDiagram from "@/assets/images/community_structure_diagram.jpg";

const items = [
  { n: "01", title: "Volunteers", tag: "Serve", text: "The starting point. Volunteers use their time, talents, and passion to serve in initiatives, projects, and community impact." },
  { n: "02", title: "Fellows", tag: "Developed Leaders", text: "Fellows are developed through training, mentorship, and experiences that build their character, competence, and capacity to lead." },
  { n: "03", title: "Ambassadors", tag: "Represent the Movement", text: "Ambassadors champion the mission, share our story, and connect others to the movement locally and globally." },
  { n: "04", title: "Chapter Leaders", tag: "Lead Local Chapters", text: "Chapter Leaders provide vision, structure, and oversight for local chapters, mobilizing members and driving impact in their communities." },
  { n: "05", title: "Global Leaders", tag: "Movement-Wide Direction", text: "Global Leaders steward the vision, ensure alignment, set strategy, and provide guidance for the whole movement." },
  { n: "06", title: "Sponsors", tag: "Financial Support", text: "Sponsors invest financially in the mission, enabling programs, leaders, and initiatives to create lasting transformation." },
];

export default function Pathway() {
  return (
    <section id="pathway" className="bg-obsidian relative py-32 md:py-48 px-[6vw]">
      <div className="golden-divider w-full mb-24" />
      <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
        <div>
          <FadeIn><p className="eyebrow mb-6">The Leadership Pathway</p></FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="h2-section mb-10">
              Community Structure
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="body-text">
              The Convergence Ecclesia uses a referral-based pathway. People can engage as Visitors, but
              Membership is by referral only and confirmed through onboarding. From there, members grow into
              greater responsibility, one step at a time.
            </p>
          </FadeIn>
        </div>
        <FadeIn delay={0.15} className="relative">
          <img
            src={pathwayDiagram}
            alt="The six-step Convergence Ecclesia community pathway, from Volunteers to Sponsors"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <FadeIn key={it.n} delay={i * 0.08} className="glass-panel p-8">
            <p className="text-brass/50 font-heading text-3xl italic mb-4">{it.n}</p>
            <h3 className="h3-card mb-2">{it.title}</h3>
            <p className="label-tag mb-4">{it.tag}</p>
            <p className="body-small">{it.text}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
