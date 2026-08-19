import { Film, Tv, Gamepad2, Sparkles, Clock } from "lucide-react";

export const metadata = {
  title: "Projects & Slate | Lunivar Studios",
  description: "Explore the upcoming entertainment slate from Lunivar Studios including films, animated series, and interactive experiences.",
};

export default function ProjectsPage() {
  const categories = [
    {
      title: "Film Division",
      type: "Feature Films",
      icon: <Film className="w-6 h-6 text-gold" />,
      projects: [
        {
          title: "Original Feature Film",
          category: "Cinematic Feature",
          status: "Writing & Concept",
          description: "An epic, high-concept motion picture introducing a new original cinematic universe.",
        },
      ],
    },
    {
      title: "Animation Division",
      type: "Animated Series",
      icon: <Tv className="w-6 h-6 text-gold" />,
      projects: [
        {
          title: "Original Animated Series",
          category: "Serialized Drama",
          status: "Pre-Production",
          description: "A visually striking animated series featuring complex character mythologies and world design.",
        },
      ],
    },
    {
      title: "Interactive Division",
      type: "Interactive Experiences",
      icon: <Gamepad2 className="w-6 h-6 text-gold" />,
      projects: [
        {
          title: "Interactive Experience",
          category: "Digital Lore",
          status: "Research & Development",
          description: "Immersive narrative environments allowing audiences to explore studio lore firsthand.",
        },
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* PAGE HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 backdrop-blur-md mb-2">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold">
            Development Slate
          </span>
        </div>
        <h1 className="font-cinzel text-4xl sm:text-5xl font-bold text-white">
          Original Projects
        </h1>
        <p className="text-silver-warm text-base sm:text-lg leading-relaxed">
          Discover our active pipeline of original feature films, animated series, and interactive story experiences.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto rounded-full" />
      </div>

      {/* CATEGORIES GRID */}
      <div className="space-y-16">
        {categories.map((cat) => (
          <div key={cat.title} className="space-y-6">
            <div className="flex items-center space-x-3 pb-3 border-b border-gold/20">
              <div className="p-2.5 rounded-xl bg-gold/10 border border-gold/30">
                {cat.icon}
              </div>
              <h2 className="font-cinzel text-2xl font-bold text-white">
                {cat.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cat.projects.map((proj) => (
                <div
                  key={proj.title}
                  className="glass-panel p-8 rounded-2xl border border-gold/20 flex flex-col justify-between glass-panel-hover relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 px-4 py-1.5 bg-gold/20 border-b border-l border-gold/30 rounded-bl-xl text-[10px] font-semibold uppercase tracking-widest text-gold flex items-center space-x-1">
                    <Clock className="w-3 h-3 inline mr-1" />
                    <span>Coming Soon</span>
                  </div>

                  <div className="space-y-4 pt-4">
                    <span className="text-xs font-semibold text-gold uppercase tracking-wider block">
                      {proj.category}
                    </span>
                    <h3 className="font-cinzel text-2xl font-bold text-white group-hover:text-gold transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-silver-muted text-sm leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  <div className="pt-8 border-t border-gold/10 mt-6 flex items-center justify-between text-xs text-silver-muted">
                    <span>Status: {proj.status}</span>
                    <span className="text-gold font-medium">Lunivar Original</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
