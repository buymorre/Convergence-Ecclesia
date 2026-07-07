import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import FadeIn from "./FadeIn";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xnjkozyw";

export default function Connect() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(false);
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.target),
      });
      if (!response.ok) throw new Error("Form submission failed");
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="connect" className="bg-obsidian relative py-32 md:py-48 px-[6vw]">
      <div className="golden-divider w-full mb-24" />
      <div className="grid lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
        <div>
          <FadeIn><p className="eyebrow mb-6">Join the Movement</p></FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="h2-section mb-10">
              Connect
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="body-text">
              Reach out to learn more about chapters, membership, and how you can be part of a global movement of
              convergence.
            </p>
          </FadeIn>
        </div>
        <FadeIn delay={0.15} className="glass-panel p-8 md:p-10">
          {sent ? (
            <p className="text-brass font-body text-center py-8">Thank you — your message has been received.</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                required
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="bg-transparent border-brass/30 text-alabaster placeholder:text-alabaster/40"
              />
              <Input
                required
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="bg-transparent border-brass/30 text-alabaster placeholder:text-alabaster/40"
              />
              <Textarea
                required
                name="message"
                placeholder="Your Message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="bg-transparent border-brass/30 text-alabaster placeholder:text-alabaster/40"
              />
              {error && (
                <p className="text-red-400 text-sm font-body text-center">
                  Something went wrong. Please try again.
                </p>
              )}
              <Button
                type="submit"
                disabled={sending}
                className="w-full bg-transparent border border-brass/40 text-brass hover:bg-brass/10 tracking-[0.2em] uppercase text-sm py-6"
              >
                {sending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}