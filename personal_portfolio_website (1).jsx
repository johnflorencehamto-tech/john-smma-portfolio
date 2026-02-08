import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 px-6 py-10">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center py-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Hi, I’m <span className="text-indigo-400">JOHN FLORENCE HAMTO </span>
        </motion.h1>
        <p className="text-lg md:text-xl text-neutral-300 mb-8">
          SMMA for Models & Creators · Growth Systems · Monetization & Account Management
        </p>
        <div className="flex justify-center gap-4">
          <Button className="rounded-2xl">View My Work</Button>
          <Button variant="outline" className="rounded-2xl">Contact Me</Button>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-5xl mx-auto py-16">
        <h2 className="text-3xl font-semibold mb-6">About Me</h2>
        <p className="text-neutral-300 leading-relaxed">
          I help models and digital creators grow, protect, and monetize their social media presence through structured SMMA systems. My work focuses on compliant Instagram and Threads account setup, safe warm-up processes, content planning, automation workflows, and lead generation systems designed to increase reach, engagement, and consistent inbound traffic. I also handle moderation and risk management to keep accounts healthy while scaling.
        </p>
      </section>

      {/* Services Section */}
      <section className="max-w-5xl mx-auto py-16">
        <h2 className="text-3xl font-semibold mb-10">Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            "Instagram & Threads Account Management",
            "Account Creation, Warm-Up & Scaling SOPs",
            "Content Scheduling & Posting Systems",
            "Comment, DM & Community Moderation",
            "Lead Generation & Fan Conversion Systems",
            "Automation, Proxy & Device Setup",
          ].map((service, i) => (
            <Card key={i} className="bg-neutral-900 border-neutral-800 rounded-2xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-medium mb-2">{service}</h3>
                <p className="text-neutral-400 text-sm">
                  End-to-end SMMA systems built specifically for models and creators, focused on safety, consistency, and scalable growth.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="max-w-5xl mx-auto py-16">
        <h2 className="text-3xl font-semibold mb-10">Case Studies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: "Instagram Growth for Lifestyle Model",
              desc: "Managed account setup, safe warm-up, posting schedule, and moderation. Improved reach, stabilized engagement, and reduced account risk while scaling daily activity."
            },
            {
              title: "Creator Lead Generation System",
              desc: "Built DM and comment funnel system to convert profile traffic into qualified leads while maintaining platform compliance."
            },
            {
              title: "Threads Account Launch & Warm-Up",
              desc: "Handled account creation, proxy configuration, and organic warm-up strategy to establish trust signals and early engagement."
            },
            {
              title: "Multi-Account Management for Creator",
              desc: "Oversaw multiple niche pages, posting systems, and moderation workflows to ensure consistency and long-term account health."
            }
          ].map((project) => (
            <Card key={project} className="bg-neutral-900 border-neutral-800 rounded-2xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-medium mb-2">{project.title}</h3>
                <p className="text-neutral-400 text-sm mb-4">
                  {project.desc}
                </p>
                <Button size="sm" variant="outline">View Details</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-5xl mx-auto py-20 text-center">
        <h2 className="text-3xl font-semibold mb-6">Let’s Work Together</h2>
        <p className="text-neutral-300 mb-8">
          Open for SMMA retainers with models and creators, long-term management partnerships, and growth-focused collaborations aimed at sustainable monetization.
        </p>
        <Button className="rounded-2xl px-8">Get in Touch</Button>
      </section>

      {/* Footer */}
      <footer className="text-center text-neutral-500 text-sm py-6">
        © {new Date().getFullYear()} JOHNFLORENCE. All rights reserved.
      </footer>
    </div>
  );
}
