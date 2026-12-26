import { useState, useRef } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import SEO from "../Components/Seo";
import { PROJECTS } from "../Components/data";
import { Link, useNavigate } from "react-router-dom";

// ── ICONS ────────────────────────────────────────────────────────────────────
const Icon = ({ d, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d={d} />
  </svg>
);

const GITHUB =
  "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.745 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z";

const EXTERNAL_LINK =
  "M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3";
const ARROW = "M7 17L17 7M17 7H7M17 7v10";
const CLOSE = "M6 18L18 6M6 6l12 12";

const ArrowSvg = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d={ARROW} />
  </svg>
);

const getProjectTechList = (project) => {
  if (Array.isArray(project.techStack) && project.techStack.length > 0) {
    return project.techStack;
  }

  if (Array.isArray(project.technologies) && project.technologies.length > 0) {
    return project.technologies;
  }

  if (Array.isArray(project.tech)) {
    return project.tech;
  }

  if (project.tech && typeof project.tech === "object") {
    return Object.values(project.tech).flat().filter(Boolean);
  }

  if (Array.isArray(project.tags) && project.tags.length > 0) {
    return project.tags;
  }

  return [];
};

// ── VARIANTS ─────────────────────────────────────────────────────────────────
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

const up = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

// ── CARD ─────────────────────────────────────────────────────────────────────
function Card({ children, className = "", id }) {
  return (
    <div
      id={id}
      className={`bg-[#111] border cursor-pointer border-[#1e1e1e] rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#2e2e2e] hover:bg-[#141414] ${className}`}
    >
      {children}
    </div>
  );
}

// ── BADGE ────────────────────────────────────────────────────────────────────
const Badge = ({ children, muted }) =>
  muted ? (
    <span className="inline-flex items-center bg-[#1a1a1a] border border-[#2a2a2a] rounded-md px-2 py-0.5 font-mono text-[10px] tracking-wider text-neutral-400">
      {children}
    </span>
  ) : (
    <span className="inline-flex items-center bg-[#7A93A8]/10 border border-[#7A93A8]/25 rounded-md px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#7A93A8]">
      {children}
    </span>
  );

// ── PROJECT CARD ─────────────────────────────────────────────────────────────
function ProjectCard({ project, featured = false }) {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();
  const techList = getProjectTechList(project);
  const projectImg = project.image || project.img;
  const projectDesc = project.desc || project.description || project.subtitle;
  const previewUrl = project.preview || project.live || project.github;

  return (
    <Card className={`${featured ? "sm:col-span-2 " : ""}h-full scroll-reveal`}>
      <div
        className="group relative h-full flex flex-col cursor-pointer"
        onClick={() => navigate(`/projectdetailspage/${project.id}`)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Project Image */}
        <div className="relative h-48 shrink-0 bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] overflow-hidden">
          {projectImg ? (
            <img
              src={projectImg}
              alt={project.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full border border-[#2a2a2a] flex items-center justify-center">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-neutral-700"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>
              </div>
            </div>
          )}

          {/* Overlay with links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center gap-3"
          >
            {previewUrl && (
              <motion.a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-[#7A93A8] text-white px-4 py-2 rounded-full font-mono text-[11px] tracking-wider hover:bg-[#7A93A8]/90 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d={EXTERNAL_LINK} />
                </svg>
                Preview
              </motion.a>
            )}
            {project.github && (
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <Icon d={GITHUB} size={18} />
              </motion.a>
            )}
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <Badge>{project.category}</Badge>
            {project.tag && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[10px] tracking-wider border ${
                  project.tag === "Hackathon"
                    ? "bg-purple-500/10 border-purple-500/30 text-purple-300"
                    : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    project.tag === "Hackathon" ? "bg-purple-400" : "bg-emerald-400"
                  }`}
                />
                {project.tag}
              </span>
            )}
            {project.notice && (
              <span className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/25 rounded-md px-2 py-0.5 font-mono text-[10px] tracking-wider text-amber-400">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Local DB Demo
              </span>
            )}
            {project.date && (
              <span className="font-mono text-[10px] text-neutral-400">
                {project.date}
              </span>
            )}
          </div>

          <h3 className="font-bold text-[15px] leading-snug tracking-tight mb-2 line-clamp-2 group-hover:text-[#7A93A8] transition-colors duration-200">
            {project.name}
          </h3>

          <p className="text-[13px] text-neutral-300 leading-relaxed mb-4 line-clamp-3">
            {projectDesc}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5 mb-4 min-h-[54px] content-start">
            {techList.length > 0 ? (
              <>
                {techList.slice(0, 4).map((tech) => (
                  <span key={tech} className="inline-flex items-center gap-1.5 bg-[#7A93A8]/10 border border-[#7A93A8]/25 rounded-lg px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#7A93A8]">
                    <span className="w-1.5 h-1.5 rounded-sm bg-[#7A93A8] inline-block" />
                    {tech}
                  </span>
                ))}
                {techList.length > 4 && (
                  <span className="inline-flex items-center bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-2.5 py-1 font-mono text-[10px] tracking-wider text-neutral-400">
                    +{techList.length - 4}
                  </span>
                )}
              </>
            ) : (
              <span className="font-mono text-[10px] text-neutral-400">
                Tech stack unavailable
              </span>
            )}
          </div>

          {/* Action Links */}
          <div className="flex items-center gap-3 pt-3 mt-auto border-t border-[#1a1a1a] flex-wrap">
            {previewUrl && (
              <>
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 font-mono text-[11px] text-neutral-400 hover:text-[#7A93A8] transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  Live Site <ArrowSvg size={12} />
                </a>
                {project.github && <span className="text-neutral-600">•</span>}
              </>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 font-mono text-[11px] text-neutral-400 hover:text-[#7A93A8] transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                Code <ArrowSvg size={12} />
              </a>
            )}
            <Link
              to={`/projectdetailspage/${project.id}`}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto inline-flex items-center gap-1.5 bg-[#7A93A8]/15 hover:bg-[#7A93A8] text-[#7A93A8] hover:text-white border border-[#7A93A8]/30 px-3 py-1.5 rounded-lg font-mono text-[11px] font-semibold tracking-wider transition-all duration-200"
            >
              Case Study <ArrowSvg size={12} />
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}

// ── MAIN ─────────────────────────────────────────────────────────────────────
const PROJECT_ORDER = [
  18, 17, 16, 15, 14, 13, // Latest projects at top
  1, 2, 9, 4, 5,          // First projects in the middle
  10, 11, 12, 6, 7, 8, 3, // Remaining projects
];

const orderedProjects = [...PROJECTS].sort((a, b) => {
  const indexA = PROJECT_ORDER.indexOf(a.id);
  const indexB = PROJECT_ORDER.indexOf(b.id);
  if (indexA === -1 && indexB === -1) return b.id - a.id;
  if (indexA === -1) return -1;
  if (indexB === -1) return 1;
  return indexA - indexB;
});

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(orderedProjects.map((p) => p.category))];
  const filteredProjects =
    filter === "All"
      ? orderedProjects
      : orderedProjects.filter((p) => p.category === filter);

  return (
    <>
      <SEO
        title="Projects"
        description="Explore projects built by Nasri Noufel: full stack products, real-world platforms, and modern web solutions with preview and GitHub links."
        url="/projects"
      />
      <div
        className="min-h-screen bg-[#080808] text-white"
        style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[1300px] mx-auto px-4 pt-20 pb-12"
        >
          <div className="flex items-center gap-2 mb-3">
            <svg
              viewBox="0 0 22 24"
              fill="currentColor"
              className="w-5 h-5 m-4 text-white animate-[spin_10s_linear_infinite]"
            >
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"></path>
            </svg>
            <span className="font-mono text-[12px] tracking-[.16em] uppercase text-neutral-400">
              Projects
            </span>
          </div>

          <h1
            className="font-extrabold leading-none tracking-tight mb-4"
            style={{
              fontSize: "clamp(2.5rem,6vw,4rem)",
              letterSpacing: "-0.03em",
            }}
          >
            Featured <span className="text-[#7A93A8]">Projects</span>
          </h1>

          <p className="text-neutral-300 leading-relaxed max-w-2xl mb-8">
            A collection of my recent work showcasing full-stack development,
            modern UI/UX design, and clean code practices. Each project includes
            live previews and source code.
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setFilter(cat)}
                className={`px-4 cursor-pointer py-2 rounded-full font-mono text-[11px] tracking-wider transition-all duration-200 ${
                  filter === cat
                    ? "bg-[#7A93A8] text-white border border-[#7A93A8]"
                    : "bg-[#111] text-neutral-300 border border-[#2a2a2a] hover:border-[#7A93A8]/50"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="max-w-[1300px] mx-auto px-4 pb-20"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={`${filter}-${project.id}`}
                  layout
                  variants={up}
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                  className="h-full"
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-neutral-400 font-mono text-sm">
                No projects found in this category
              </p>
            </div>
          )}
        </motion.div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="max-w-[1300px] mx-auto px-4 pb-20"
        >
          <Card className="p-8 sm:p-12 bg-gradient-to-br from-[#131313] to-[#0f0f0f] border-[#202020]">
            <div className="text-center">
              <h2 className="font-extrabold text-2xl sm:text-3xl tracking-tight mb-3">
                Let's Build Something Together
              </h2>
              <p className="text-neutral-400 mb-6 max-w-lg mx-auto">
                Have a project in mind? I'm always open to discussing new
                opportunities and collaborations.
              </p>
              <motion.a
                href="https://www.linkedin.com/in/noufel-seif-el-islam-nasri/"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-[#7A93A8] hover:bg-[#7A93A8]/90 text-white font-bold text-sm px-7 py-3.5 rounded-full transition-colors duration-200"
              >
                Get In Touch <ArrowSvg size={14} />
              </motion.a>
            </div>
          </Card>
        </motion.div>
      </div>
    </>
  );
}
