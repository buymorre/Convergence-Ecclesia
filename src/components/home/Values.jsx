import FadeIn from "./FadeIn";
import valuesPhoto from "@/assets/images/values_photo1_crying.jpg";
import futurePhoto from "@/assets/images/values_photo2_globe.jpg";

const values = [
  { title: "Kingdom Ethics", text: "Grounded in the principles of God's Kingdom above human systems." },
  { title: "Integrity & Accountability", text: "Transparent leadership held to the highest standard of character." },
  { title: "Unity & Community", text: "Diverse traditions united by shared mission and mutual respect." },
  { title: "Service & Stewardship", text: "Leading through service and faithful management of every resource." },
  { title: "Excellence", text: "Pursuing the highest standard in every endeavor as an act of worship." },
  { title: "Innovation & Impact", text: "Creative solutions that produce measurable, lasting transformation." },
];

export default function Values() {
  return (
    <section id="values" className="bg-obsidian relative py-32 md:py-48 px-[6vw]">
      <div className="golden-divider w-full mb-24" />
      <FadeIn><p className="eyebrow mb-6">The Foundation</p></FadeIn>
      <FadeIn delay={0.1}>
        <h2 className="h2-section mb-16">Core Values</h2>
      </FadeIn>
      <FadeIn className="relative mb-16">
        <img
          src={valuesPhoto}
          alt="A believer in prayer and worship"
          className="w-full h-64 md:h-96 object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />
      </FadeIn>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
        {values.map((v, i) => (
          <FadeIn key={v.title} delay={i * 0.08} className="glass-panel p-8">
            <h3 className="h3-card mb-4">{v.title}</h3>
            <p className="body-small">{v.text}</p>
          </FadeIn>
        ))}
      </div>
      <div className="relative">
        <img
          src={futurePhoto}
          alt="Hands together holding the globe"
          className="w-full h-64 md:h-96 object-cover"
        />
        <div className="absolute inset-0 bg-obsidian/70 flex items-center justify-center px-6">
          <FadeIn className="text-center max-w-3xl">
            <h2 className="h2-section mb-6">The Future We See</h2>
            <p className="body-text">
              A globally connected, locally rooted movement raising spiritually grounded and highly competent
              leaders who work together to strengthen communities, influence culture, and transform nations.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
