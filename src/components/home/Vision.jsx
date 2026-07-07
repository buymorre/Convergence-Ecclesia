import FadeIn from "./FadeIn";
import visionPhoto from "@/assets/images/founders_vision_photo.jpg";

export default function Vision() {
  return (
    <section id="vision" className="bg-obsidian relative py-32 md:py-48 px-[6vw]">
      <div className="golden-divider w-full mb-24" />
      <FadeIn>
        <p className="eyebrow mb-6">The Founder's Vision</p>
      </FadeIn>
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        <div>
          <FadeIn>
            <h2 className="h2-section mb-12">
              Transformation Cannot Be Achieved in Isolation
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="body-text mb-10">
              The Convergence Ecclesia exists because the challenges facing nations and communities require leaders
              from faith, culture, innovation, and public life to come together around shared values and move from
              conversation to coordinated action.
            </p>
          </FadeIn>
          <FadeIn delay={0.2} className="glass-panel p-8 md:p-10">
            <h3 className="label-tag mb-4">The Burden</h3>
            <p className="body-small">
              Seeing potential wasted: gifted leaders working alone, institutions struggling without trusted
              collaboration, and young people growing without mentorship, access or a clear pathway to influence.
              It is also the burden of seeing faith remain private when it should produce public responsibility
              and measurable impact.
            </p>
          </FadeIn>
          <FadeIn delay={0.3} className="glass-panel p-8 md:p-10 mt-6">
            <h3 className="label-tag mb-4">The Opportunity</h3>
            <p className="body-small">
              This generation has an uncommon opportunity to build bridges. With greater connectivity, rising
              hunger for purpose and a growing demand for credible leadership, there is space to build a trusted
              ecosystem that forms leaders, connects institutions, shapes culture, and mobilizes solutions.
            </p>
          </FadeIn>
        </div>
        <FadeIn delay={0.15} className="relative">
          <img
            src={visionPhoto}
            alt="Leaders gathered in discussion around a table"
            className="w-full h-auto object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 to-transparent" />
        </FadeIn>
      </div>
    </section>
  );
}