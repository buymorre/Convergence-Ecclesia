import { Users, HeartHandshake, Handshake, Crown, Sparkles } from "lucide-react";
import FadeIn from "./FadeIn";
import theologyPhoto from "@/assets/images/cover_map_bible.jpeg";

const items = [
  { title: "Convergence", text: "Scripture describes the Church as one body with many parts, designed to unite diverse gifts for greater purpose and impact.", ref: "1 Cor. 12; Eph. 4:11–16; John 17:20–23", icon: Users },
  { title: "Community", text: "Discipleship is strengthened in shared life and mutual support.", ref: "Acts 2:42–47; Gal. 6:2", icon: HeartHandshake },
  { title: "Collaboration", text: "The mission advances through co-laboring and coordinated action.", ref: "1 Cor. 3:9; Eccl. 4:9–12; Acts 13:1–3", icon: Handshake },
  { title: "Leadership", text: "God calls leaders to serve, equip, and model integrity.", ref: "Mark 10:45; 2 Tim. 2:2; 1 Tim. 3", icon: Crown },
  { title: "Transformation", text: "The gospel renews people and produces visible fruit in society through justice, good works, and flourishing communities.", ref: "Rom. 12:2; Matt. 5:14–16; Mic. 6:8; Jer. 29:7", icon: Sparkles },
];

export default function Theology() {
  return (
    <section id="theology" className="bg-obsidian relative py-32 md:py-48 px-[6vw]">
      <div className="golden-divider w-full mb-24" />
      <FadeIn><p className="eyebrow mb-6">Rooted in Scripture</p></FadeIn>
      <FadeIn delay={0.1}>
        <h2 className="h2-section mb-10 max-w-3xl">
          The Theology of Convergence
        </h2>
      </FadeIn>
      <FadeIn delay={0.2}>
        <p className="body-text mb-4 max-w-3xl">
          Built on the biblical vision of the Ecclesia: God's "called-out assembly" — a people gathered under
          Christ, formed by His Word and Spirit and sent to live out the Kingdom in the world.
        </p>
        <p className="text-brass/60 text-sm font-body tracking-wide mb-16">Matt. 16:18; Acts 2:42–47; Eph. 1:22–23</p>
      </FadeIn>
      <FadeIn className="relative mb-16">
        <img
          src={theologyPhoto}
          alt="An open Bible before a world map"
          className="w-full h-64 md:h-96 object-cover object-[50%_50%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />
      </FadeIn>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {items.map((it, i) => (
          <FadeIn key={it.title} delay={i * 0.08} className="glass-panel p-6">
            <it.icon strokeWidth={1} size={32} className="text-brass mb-4" />
            <h3 className="font-heading text-lg text-brass font-light italic mb-3">{it.title}</h3>
            <p className="text-alabaster/75 text-sm leading-relaxed font-body font-normal mb-3">{it.text}</p>
            <p className="text-alabaster/30 text-xs font-body tracking-wide">{it.ref}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
