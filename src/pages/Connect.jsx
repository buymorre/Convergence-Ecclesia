import Navbar from "@/components/home/Navbar";
import PageHero from "@/components/home/PageHero";
import Values from "@/components/home/Values";
import Connect from "@/components/home/Connect";
import Leadership from "@/components/home/Leadership";
import Footer from "@/components/home/Footer";
import heroImage from "@/assets/images/wwd_photo3_circle.jpg";

export default function ConnectPage() {
  return (
    <div className="bg-obsidian min-h-screen">
      <Navbar />
      <PageHero
        eyebrow="Join the Movement"
        title="Connect"
        subtitle="Reach out to learn more about chapters, membership, and how you can be part of this global movement."
        image={heroImage}
      />
      <Values />
      <Connect />
      <Leadership />
      <Footer />
    </div>
  );
}