import FadeIn from "./FadeIn";
import programsBanner from "@/assets/images/philosophy_photo3_circle.jpeg";
import logoInside from "@/assets/images/logo_inside_ecclesia.jpg";
import logoSummit from "@/assets/images/logo_summit.jpg";
import logoPrayerTower from "@/assets/images/logo_prayer_tower.jpg";
import logoGrandEcclesia from "@/assets/images/logo_grand_ecclesia.jpg";
import logoImpactTour from "@/assets/images/logo_impact_tour.jpg";
import logoBetweenSundays from "@/assets/images/logo_between_sundays.jpg";
import logoConvergentGeneration from "@/assets/images/logo_convergent_generation.jpg";
import logoCampusConverge from "@/assets/images/logo_campus_converge.jpg";
import logoEcclesiaChatroom from "@/assets/images/logo_ecclesia_chatroom.jpg";
import logoCreat8 from "@/assets/images/logo_creat8.jpg";

const programs = [
  { title: "Inside the Ecclesia", tag: "High-Trust Dialogue", text: "A flagship conversation platform hosting high-trust, values-driven dialogue on faith, leadership, culture and societal transformation with guided discussions and interviews.", logo: logoInside },
  { title: "Convergence Ecclesia Summit", tag: "One Table. Shaping Nations.", text: "An ecosystem that curates and distributes keynotes, panel discussions, interviews and featured conversations, extending the reach of the Summit beyond the event.", logo: logoSummit },
  { title: "The Convergence Prayer Tower", tag: "48 Watches. One Prayer Tower. Many Nations.", text: "A 24/7 global prayer movement where believers take 30-minute watch slots to keep nonstop intercession for the Church, nations, leaders and God's Kingdom.", logo: logoPrayerTower },
  { title: "The Grand Ecclesia", tag: "Worship. Prayer. Impact.", text: "A cultural and worship experience bringing together worship, music, spoken word and creative arts as a faith-inspired expression of unity and renewal.", logo: logoGrandEcclesia },
  { title: "Convergence Impact Tours", tag: "Explore Nations. Impact Lives.", text: "Mission-focused trips combining travel, cultural immersion, worship and outreach, giving participants opportunities to serve communities and make lasting Kingdom impact.", logo: logoImpactTour },
  { title: "Between Sundays", tag: "Practical Discipleship. Real Faith. Everyday Life.", text: "A conversation and content platform focused on practical discipleship — living out faith beyond Sunday services, addressing real-life issues like work, leadership, and purpose.", logo: logoBetweenSundays },
];

const youth = [
  { title: "Campus Converge", tag: "Faith. Purpose. Influence.", text: "Gathering students and young leaders for conversations, prayer, worship, mentorship and practical innovation that strengthens faith and activates purpose.", logo: logoCampusConverge },
  { title: "Ecclesia Chatroom", tag: "Real Conversations. Real Faith. Real Life.", text: "A safe, interactive space for young people to engage in real conversations about faith, life, purpose, identity, relationships, culture and contemporary issues.", logo: logoEcclesiaChatroom },
  { title: "Convergence Creat8", tag: "Create. Innovate. Impact.", text: "A creative and innovation community uniting young Christian creatives, media makers and entrepreneurs to grow in skill, collaborate, and build purpose-driven projects.", logo: logoCreat8 },
];

export default function Programs() {
  return (
    <section id="programs" className="bg-obsidian relative py-32 md:py-48 px-[6vw]">
      <div className="golden-divider w-full mb-24" />
      <FadeIn><p className="eyebrow mb-6">The Expressions of Convergence</p></FadeIn>
      <FadeIn delay={0.1}>
        <h2 className="h2-section mb-16">Programs</h2>
      </FadeIn>
      <FadeIn className="relative mb-16">
        <img
          src={programsBanner}
          alt="A community gathered together outdoors"
          className="w-full h-60 md:h-96 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />
      </FadeIn>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
        {programs.map((p, i) => (
          <FadeIn key={p.title} delay={i * 0.08} className="glass-panel p-8">
            <img src={p.logo} alt={p.title} className="w-16 h-16 object-contain rounded-sm mb-5" />
            <h3 className="h3-card-lg mb-2">{p.title}</h3>
            <p className="label-tag mb-4">{p.tag}</p>
            <p className="body-small">{p.text}</p>
          </FadeIn>
        ))}
      </div>
      <FadeIn className="flex items-center gap-4 mb-2">
        <img src={logoConvergentGeneration} alt="The Convergent Generation" className="w-10 h-10 object-contain rounded-sm" />
        <p className="eyebrow mb-0">The Convergent Generation</p>
      </FadeIn>
      <FadeIn delay={0.1}>
        <h3 className="font-heading text-3xl md:text-4xl text-alabaster font-light italic leading-tight mb-12">
          Youth Programs
        </h3>
      </FadeIn>
      <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-6">
        {youth.map((y, i) => (
          <FadeIn key={y.title} delay={i * 0.08} className="glass-panel p-8">
            <img src={y.logo} alt={y.title} className="w-16 h-16 object-contain rounded-sm mb-5" />
            <h3 className="h3-card-lg mb-2">{y.title}</h3>
            <p className="label-tag mb-4">{y.tag}</p>
            <p className="body-small">{y.text}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
