
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

export default function TechStack({tech}) {
  const sections = Array.isArray(tech)
    ? tech
    : tech && typeof tech === "object"
      ? Object.entries(tech)
          .map(([title, items]) => ({
            title: title.charAt(0).toUpperCase() + title.slice(1),
            items: Array.isArray(items) ? items : [],
          }))
          .filter((category) => category.items.length > 0)
      : [];

  return (
    <section className="py-16 border-t border-[#181818] scroll-reveal">
      <div className="max-w-[1450px] mx-auto px-6 lg:px-10">

        <SectionTitle
          eyebrow="Technology"
          title="Tech Stack"
        />

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          {sections.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: .5,
                delay: index * .08,
              }}
              viewport={{ once: true }}
              className="rounded-2xl border border-[#202020] bg-[#111] p-6 hover:border-[#7A93A8]/30 transition-all"
            >

              <h3 className="text-lg font-bold mb-4">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2.5">

                {category.items.map((tech) => (
                  <motion.div
                    key={tech}
                    whileHover={{
                      y: -2,
                      scale: 1.02,
                    }}
                    className="flex items-center gap-2.5 rounded-xl border border-[#2a2a2a] bg-[#151515] px-3.5 py-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7A93A8]" />

                    <span className="font-mono text-[12px] tracking-wide text-neutral-300">
                      {tech}
                    </span>
                  </motion.div>
                ))}

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}