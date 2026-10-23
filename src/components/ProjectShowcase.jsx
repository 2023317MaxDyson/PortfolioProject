import { useState, useMemo } from "react";
import { ArrowUpRight, Search, Sparkles, FolderGit2, ExternalLink, Maximize2, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const defaultProjects = [
  {
    id: "simplecal",
    title: "SimpleCal",
    description: "A responsive calendar application that lets users schedule, search, and filter events by category. Highlights event-heavy dates and features smooth month navigation.",
    image: "/src/assets/images/simplecal_preview_1792785285420.jpg",
    tags: ["React", "SCSS", "MongoDB", "Node.js", "Express.js"],
    category: "Full Stack",
    link: "https://github.com/2023317MaxDyson/SimpleCal",
    github: "https://github.com/2023317MaxDyson/SimpleCal",
    featured: true,
  },
  {
    id: "sims",
    title: "Student Information Management System",
    description: "Secure administrative portal for managing student records, grade tracking, and class enrollments with role-based authentication and database CRUD workflows.",
    image: "/src/assets/images/sims_preview_1792785285528.jpg",
    tags: ["PHP", "MySQL", "Tailwind CSS", "HTML5"],
    category: "Backend / Database",
    link: "https://github.com/2023317MaxDyson",
    github: "https://github.com/2023317MaxDyson",
    featured: false,
  },
  {
    id: "fake-store",
    title: "ReactFakeStore",
    description: "Modern e-commerce showcase featuring product search, category filtering, cart management, and instant price calculation using external REST APIs.",
    image: "/src/assets/images/fakestore_preview_1792785286730.jpg",
    tags: ["React", "Bootstrap", "REST API", "JavaScript"],
    category: "Frontend",
    link: "https://github.com/2023317MaxDyson",
    github: "https://github.com/2023317MaxDyson",
    featured: false,
  },
  {
    id: "aceit-dashboard",
    title: "Admin Analytics Dashboard",
    description: "Data-driven business analytics dashboard providing interactive data visualization, real-time metrics, user activity monitoring, and JWT authentication flows.",
    image: "/src/assets/images/aceit_dashboard_preview_1792785287079.jpg",
    tags: ["React", "Tailwind CSS", "Chart.js", "Node.js"],
    category: "Frontend",
    link: "https://github.com/2023317MaxDyson",
    github: "https://github.com/2023317MaxDyson",
    featured: true,
  },
  {
    id: "task-tracker",
    title: "DevSprint Task Manager",
    description: "Agile project board with drag-and-drop task prioritization, markdown issue documentation, sprint planning, and local persistence.",
    image: "/src/assets/images/tasks_preview_1792785287396.jpg",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    category: "Frontend",
    link: "https://github.com/2023317MaxDyson",
    github: "https://github.com/2023317MaxDyson",
    featured: false,
  },
  {
    id: "api-service",
    title: "RESTful Authentication Microservice",
    description: "Robust backend microservice providing secure authentication endpoints, refresh token rotation, bcrypt password hashing, and rate limiting.",
    image: "/src/assets/images/api_docs_preview_1792785287817.jpg",
    tags: ["Node.js", "Express.js", "JWT", "Docker"],
    category: "Backend / Database",
    link: "https://github.com/2023317MaxDyson",
    github: "https://github.com/2023317MaxDyson",
    featured: false,
  },
];

export const ProjectShowcase = ({
  projects = defaultProjects,
  showFilters = true,
  className = "",
}) => {
  const [selectedTag, setSelectedTag] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewModalProject, setPreviewModalProject] = useState(null);

  // Extract all unique technology tags across projects
  const allTags = useMemo(() => {
    const tagSet = new Set();
    projects.forEach((p) => {
      if (Array.isArray(p.tags)) {
        p.tags.forEach((tag) => tagSet.add(tag));
      }
    });
    return ["All", ...Array.from(tagSet)];
  }, [projects]);

  // Filter projects by tag and search query
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesTag =
        selectedTag === "All" ||
        (Array.isArray(project.tags) && project.tags.includes(selectedTag));

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        query === "" ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        (Array.isArray(project.tags) &&
          project.tags.some((tag) => tag.toLowerCase().includes(query)));

      return matchesTag && matchesSearch;
    });
  }, [projects, selectedTag, searchQuery]);

  return (
    <div className={`w-full ${className}`}>
      {/* Optional Filters and Search Bar */}
      {showFilters && (
        <div className="mb-10 space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or technologies..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface/70 border border-border/60 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/80 transition-colors glass"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground px-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Project count indicator */}
            <div className="text-xs text-muted-foreground font-medium self-center sm:self-auto">
              Showing <span className="text-primary font-semibold">{filteredProjects.length}</span> of {projects.length} projects
            </div>
          </div>

          {/* Technology Tag Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1 overflow-x-auto pb-1">
            {allTags.map((tag) => {
              const isActive = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`text-xs px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-primary text-primary-foreground font-semibold shadow-md shadow-primary/20"
                      : "bg-surface/50 border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-surface"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Grid of Project Cards styled with .glass */}
      {filteredProjects.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center my-6">
          <FolderGit2 className="w-12 h-12 text-muted-foreground/60 mx-auto mb-3" />
          <h4 className="text-lg font-semibold text-foreground">No projects found</h4>
          <p className="text-sm text-muted-foreground mt-1">
            Try adjusting your search query or selected technology tag.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTag("All");
              setSearchQuery("");
            }}
            className="mt-4 px-4 py-2 text-xs font-medium text-primary rounded-full glass hover:bg-primary/10 transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id || idx}
              className="glass rounded-2xl flex flex-col justify-between relative group glow-border-interactive will-change-transform overflow-hidden cursor-default border border-border/60"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Subtle top glow highlight on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10" />

              <div>
                {/* Website Preview Picture Container */}
                <div className="relative aspect-video w-full overflow-hidden bg-surface border-b border-border/50">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} website preview`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-surface to-muted flex items-center justify-center">
                      <FolderGit2 className="w-10 h-10 text-muted-foreground/40" />
                    </div>
                  )}

                  {/* Browser chrome header bar */}
                  <div className="absolute top-0 inset-x-0 h-6 bg-background/85 backdrop-blur-md px-3 flex items-center gap-1.5 border-b border-border/40 z-20">
                    <div className="w-2 h-2 rounded-full bg-red-500/70" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/70" />
                    <div className="w-2 h-2 rounded-full bg-green-500/70" />
                    <span className="text-[10px] text-muted-foreground/80 font-mono ml-2 truncate">
                      {project.id}.app
                    </span>
                  </div>

                  {/* Dark gradient overlay for smooth visual blending */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-50 group-hover:opacity-20 transition-opacity duration-300" />

                  {/* Hover Action Overlay with View Details / Fullscreen / Demo */}
                  <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/60 backdrop-blur-[2px] z-30">
                    {project.image && (
                      <button
                        type="button"
                        onClick={() => setPreviewModalProject(project)}
                        className="p-2.5 rounded-full glass hover:bg-primary hover:text-primary-foreground text-foreground transition-all cursor-pointer shadow-lg"
                        title="View full preview"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    )}
                    {project.github && project.github !== "#" && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-full glass hover:bg-primary hover:text-primary-foreground text-foreground transition-all shadow-lg"
                        title="Source code on GitHub"
                      >
                        <FaGithub className="w-4 h-4" />
                      </a>
                    )}
                    {project.link && project.link !== "#" && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-full glass hover:bg-primary hover:text-primary-foreground text-foreground transition-all shadow-lg"
                        title="Live demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6">
                  {/* Category & Status */}
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    {project.category && (
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-primary/90">
                        {project.category}
                      </span>
                    )}

                    {project.featured && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                        <Sparkles className="w-3 h-3" /> Featured
                      </span>
                    )}
                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors flex items-center justify-between gap-2 mb-2">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </h3>

                  {/* Project Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Card Footer: Technology Tags & Action Buttons */}
              <div className="px-6 pb-6 pt-3 border-t border-border/40 space-y-4">
                {/* Technology Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {Array.isArray(project.tags) &&
                    project.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        onClick={() => setSelectedTag(tag)}
                        className="cursor-pointer px-2.5 py-1 rounded-full text-[11px] font-medium bg-surface/80 text-foreground/80 border border-border/50 hover:border-primary/50 hover:text-primary transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                </div>

                {/* 'View Live' & 'View Code' Buttons */}
                <div className="flex items-center gap-2.5 pt-1">
                  <a
                    href={project.link || project.github || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-sm shadow-primary/25 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>View Live</span>
                  </a>

                  <a
                    href={project.github || "https://github.com/2023317MaxDyson"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold glass text-foreground hover:text-primary hover:border-primary/50 transition-all duration-200 cursor-pointer"
                  >
                    <FaGithub className="w-3.5 h-3.5" />
                    <span>View Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Full Preview Lightbox Modal */}
      {previewModalProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in"
          onClick={() => setPreviewModalProject(null)}
        >
          <div
            className="glass rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col relative glow-border shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-border/50 flex items-center justify-between bg-surface/50">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                <div>
                  <h4 className="font-bold text-foreground text-base sm:text-lg">{previewModalProject.title}</h4>
                  <p className="text-xs text-muted-foreground">{previewModalProject.category} · Website Screenshot</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={previewModalProject.link || previewModalProject.github || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-xs font-semibold flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> <span>View Live</span>
                </a>
                <a
                  href={previewModalProject.github || "https://github.com/2023317MaxDyson"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 sm:px-3 sm:py-1.5 rounded-full glass text-muted-foreground hover:text-primary transition-colors text-xs flex items-center gap-1.5 font-semibold"
                >
                  <FaGithub className="w-3.5 h-3.5" /> <span className="hidden sm:inline">View Code</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewModalProject(null)}
                  className="p-2 rounded-full glass hover:bg-surface text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="overflow-auto p-3 sm:p-4 bg-background/60 flex items-center justify-center">
              <img
                src={previewModalProject.image}
                alt={`${previewModalProject.title} full preview`}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain rounded-xl border border-border/40 shadow-2xl"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
