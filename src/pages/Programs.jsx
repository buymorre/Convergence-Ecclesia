import Navbar from "@/components/home/Navbar";
import PageHero from "@/components/home/PageHero";
import Programs from "@/components/home/Programs";
import Footer from "@/components/home/Footer";
import heroImage from "@/assets/images/philosophy_photo2_studio.jpeg";

export default function ProgramsPage() {
  return (
    <div className="bg-obsidian min-h-screen">
      <Navbar />
      <PageHero
        eyebrow="The Expressions of Convergence"
        title="Programs"
        subtitle="From flagship conversations to prayer, worship, and youth movements — the ways this vision comes alive."
        image={heroImage}
      />
      <Programs />
      <Footer />
    </div>
  );
}