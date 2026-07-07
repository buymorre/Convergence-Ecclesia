import FadeIn from "./FadeIn";
import missionPhoto from "@/assets/images/philosophy_photo2_studio.jpeg";
import conveneImg from "@/assets/images/wwd_photo1_meeting.jpg";
import equipImg from "@/assets/images/wwd_photo2_worship.jpg";
import connectImg from "@/assets/images/wwd_photo3_circle.jpg";
import mobilizeImg from "@/assets/images/wwd_photo4_aid.jpg";

const items = [
  { image: conveneImg, title: "We Convene", text: "Through global and regional summits, leadership forums and roundtable discussions that bring diverse leaders together for learning, strategy and collaboration." },
  { image: equipImg, title: "We Equip", text: "Through leadership development platforms such as the Leadership Academy and Fellowship Program, strengthening spiritual formation, character and practical competence." },
  { image: connectImg, title: "We Connect", text: "Through a referral-based membership community, chapters across cities, campuses, and diaspora, building mentorship, partnerships, and cross-sector relationships." },
  { image: mobilizeImg, title: "We Mobilize", text: "Through Kingdom Impact Projects, humanitarian action, community development, youth empowerment, social innovation, and economic empowerment initiatives." },
];

export default function Mission() {
  return (
    <section id="mandate" className="bg-obsidian relative py-32 md:py-48 px-[6vw]">
      <div className="golden-divider w-full mb-24" />
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-24">
        <div>
          <FadeIn><p className="eyebrow mb-6">Our Mission</p></FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="h2-section mb-10">
              Building a Global Movement
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="body-text">
              To build a global movement of faith leaders, transformational leaders, culture shapers and community
              builders working together to transform lives, communities, institutions and nations.
            </p>
          </FadeIn>
        </div>
        <div>
          <FadeIn><p className="eyebrow mb-6">Our Vision</p></FadeIn>
          <FadeIn delay={0.1}>
            <p className="body-text mb-10">
              To convene, equip, connect and mobilize people and institutions for leadership development, cultural
              influence, community advancement and societal transformation.
            </p>
          </FadeIn>
          <FadeIn delay={0.2} className="glass-panel p-8">
            <h3 className="label-tag mb-4">Philosophy</h3>
            <p className="body-small">
              Faith that stays engaged, leadership that stays humble, community that stays united, impact that
              stays authentic and influence that stays uncompromised.
            </p>
          </FadeIn>
        </div>
      </div>
      <FadeIn className="relative mb-24">
        <img
          src={missionPhoto}
          alt="Leaders gathered around a table in discussion"
          className="w-full h-64 md:h-96 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/30 to-obsidian/80" />
      </FadeIn>
      <FadeIn><p className="eyebrow mb-12 text-center">What We Do</p></FadeIn>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((it, i) => (
          <FadeIn key={it.title} delay={i * 0.1} className="glass-panel overflow-hidden group hover:border-brass/30 transition-all duration-500">
            <div className="relative h-36 overflow-hidden">
              <img
                src={it.image}
                alt={it.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 to-transparent" />
            </div>
            <div className="p-8">
              <h3 className="h3-card-lg mb-4">{it.title}</h3>
              <p className="body-small">{it.text}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}