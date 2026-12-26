
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";


export default function Overview({
  overview,
  role,
  duration,
  year,
  status,
}) {
  const meta = [
    { label: "Role", value: role },
    { label: "Duration", value: duration },
    { label: "Year", value: year },
    { label: "Status", value: status },
  ].filter((m) => m.value);

  return (
    <section className="py-16 scroll-reveal">
      <div className="max-w-[1450px] mx-auto px-6 lg:px-10">
        <div className="max-w-4xl">
          <SectionTitle
            eyebrow="Overview"
            title="Project Summary"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-base sm:text-lg text-neutral-400 leading-8"
          >
            {overview}
          </motion.p>

          {meta.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
              {meta.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#202020] bg-[#111] p-4"
                >
                  <p className="font-mono uppercase text-[10px] tracking-[0.2em] text-neutral-400">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}