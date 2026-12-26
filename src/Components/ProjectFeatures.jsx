import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import {
  ShieldCheck,
  LayoutDashboard,
  Users,
  Calendar,
  Bell,
  Database,
} from "lucide-react";

const featureIcons = {
  authentication: ShieldCheck,
  "user management": Users,
  "member management": Users,
  "project showcase": LayoutDashboard,
  "book management": LayoutDashboard,
  "event management": Calendar,
  "table reservation": Calendar,
  posts: LayoutDashboard,
  notifications: Bell,
  database: Database,
};

const getFeatureIcon = (feature) => {
  if (feature.icon) {
    return feature.icon;
  }

  const key = feature.title?.toLowerCase() ?? "";
  return featureIcons[key] ?? LayoutDashboard;
};

export default function ProjectFeatures({ features = [] }) {
  if (!features || features.length === 0) return null;

  return (
    <section className="py-16 border-t border-[#181818] scroll-reveal">
      <div className="max-w-[1450px] mx-auto px-6 lg:px-10">
        <SectionTitle
          eyebrow="Features"
          title="Key Features"
        />

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 mt-10">
          {features.map((feature, index) => {
            const featObj = typeof feature === "string" ? { title: feature, description: feature } : feature;
            const Icon = getFeatureIcon(featObj);
            const description = featObj.desc ?? featObj.description ?? "";

            return (
              <motion.div
                key={featObj.title || index}
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                }}
                viewport={{ once: true }}
                className="group rounded-2xl border border-[#202020] bg-[#111] p-6 hover:border-[#7A93A8]/40 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-[#7A93A8]/10 border border-[#7A93A8]/20 flex items-center justify-center mb-5 group-hover:bg-[#7A93A8]/20 transition-all">
                  <Icon className="text-[#7A93A8]" size={20} />
                </div>

                <h3 className="text-lg font-bold mb-2.5 group-hover:text-[#7A93A8] transition-colors">
                  {feature.title}
                </h3>

                <p className="text-sm leading-7 text-neutral-400">{description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
