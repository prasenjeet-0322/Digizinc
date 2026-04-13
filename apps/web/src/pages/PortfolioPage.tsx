import React, { useState, useMemo } from 'react';

const CATEGORIES = [
  "All",
  "Branding & Identity",
  "AI-Concepting",
  "UI/UX & Digital Experience",
  "Advertising & Marketing",
  "Content Creation & Storytelling",
  "AI-Generation",
  "Website Design & Development",
  "3D Modeling",
  "Experiential & Interactive Design",
  "Social Media",
  "Motion & Video Production",
  "Photography & Visual Content",
  "AI-Retouching",
  "E-commerce",
  "Animation",
  "Illustration & Custom Artwork",
  "Print & Packaging"
];

const PROJECTS = [
  {
    id: 1,
    title: "Futuristic Branding for a Tech Startup",
    description: "A full-scale brand transformation for a SaaS startup, with a bold, future-forward identity designed using AI-assisted concepting.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXkO1Z5w6DTRARR92OP724GwJgR5zh6YfaioIS2QJxE-Qy8t5UAUmsvSWuNT7bgMbBpof0HPMBDUbEE9b5lPIZg1uBjk75-SclPFdm6TsNKGl-sqxeRPzR4cHe4Mg2-r1pmzQqO8LVb7-l9jPzzo_XgSVSdneR1awKIu8po-VJZjHus-9EzeXpbFJmSGrEwvsyrAK9mnr50PmbJOy45UdsI3hG0v03l0UUivqeQersc-iJ6ekBmQc4-V-irq-v49spsuUdw9qET9g",
    tags: ["Branding & Identity", "AI-Concepting", "UI/UX & Digital Experience"],
    featured: true
  },
  {
    id: 2,
    title: "AI-Powered Ad Campaign for an E-commerce Brand",
    description: "Designed an AI-driven ad campaign producing 100+ creatives, A/B tested for maximum performance, achieving a 300% increase in CTR.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKYtPzI0cEL8TT0l8u6Hizm-y1u7SgOaDrUi-tgH1jTErg8G9h_iBneXxOY6cuueB_aPQPwPFPqOheU8uTlpXgddWWhAeZHupBYx3pvhNSdL6hzfLZgKSGeIFFZo08IJJt41bVLDSMG6AiPkoQ1IJR24WjAmbQCZGt5t4rOPJS3X2nkzFkQ3dl7TyHcuDCQ4KV5sboz8N0qVHjkjQ0IMVnJToyhJDpcLindupIDCGSEnA7rYm7ouJCi9uv2hW-JfEJmOxxBjAQ4uk",
    tags: ["Advertising & Marketing", "Content Creation & Storytelling", "AI-Generation"],
    featured: false
  },
  {
    id: 3,
    title: "Immersive 3D Website for a Real Estate Developer",
    description: "A cutting-edge property website with interactive 3D tours and virtual walkthroughs, enhancing engagement and buyer trust.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEQiFpujmrYiOwEXMGQubbPM92vPrt7lfto6cWuYJ2xU6RD6HxiqLAZoMHym90KWranId_URLW7UF-FSPCePq532oz0iuN3EzsXRyYAjkmImXwPfOVLwy7DTuf1iY2Dgs8vW44zXEtQNmDNqmVFQvxdarwrQlj4kSSD6gKFPS9a_gzS4UWiK8g9CdIpf8oRgV_eUPLbxfe0ztKYZQ-0fTQ6cwyvUwvjNWHPJr9-85xzLEij2JR1Jc-4FmIp89RiVyLz_0sVlUtbb8",
    tags: ["Website Design & Development", "3D Modeling", "Experiential & Interactive Design"],
    featured: false
  },
  {
    id: 4,
    title: "Viral Social Media Campaign for a Cafe",
    description: "Executed a viral content campaign on Instagram and TikTok, doubling followers and boosting in-store traffic.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJsZf-axEI3cV1a8fIAWyPGEonlyfo3JbdCr8_6YTWmNtlptisWPZRM80zcEnf7vSitC2JtKUsVO3vS8XXLIj13iidWpV3ykZFL5ArzPLRFtLN7fOiI6zT1_4mI1iTU4_SfLfsWE4PTacWDUxee8mKhUI0l5kgBhuS-xQoLUps8_zEr4rE3UWVNjhgHFS8EFrZCxLX9NH97FvQxCjxrCs77ahMI33oj12ep67zPl5eNcIJG0naNMCLTdpvNO3haUpULDQ0kMnP5Ms",
    tags: ["Social Media", "Motion & Video Production", "Content Creation & Storytelling"],
    featured: false
  },
  {
    id: 5,
    title: "AI-Enhanced Product Photography for a Fashion Brand",
    description: "Delivered consistent, high-end product visuals using AI retouching and automated enhancements for e-commerce success.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJqijrX_gNaK4E7MuYz2g9xNGlOQDqqwXRBLQo8KZAqZZdSPNirmwGG4TLiOrOZkqAHUlfIcKgJW4urgDTPlqhn9zWwJS2_TXRYzSKX3BlYnCncS3m-CyYyKc-K5zfsKApSCvPXqjPHgIXCJrKL7JCuPZs4dN_t64YX43xh88zGhvK3gevw6ixOJjdsGRz-T7Pphb1mp_nrG9N7tahCISXmknhAWq40sxhXQsV6ZaCsSBjjjqm9uzyqbPhPTVETbf9gGJ3ptJQE1E",
    tags: ["Photography & Visual Content", "AI-Retouching", "E-commerce"],
    featured: false
  }
];

export const PortfolioPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter(p => p.tags.includes(selectedCategory));
  }, [selectedCategory]);

  const featuredProject = useMemo(() => {
    return PROJECTS.find(p => p.featured);
  }, []);

  const gridProjects = useMemo(() => {
    return filteredProjects.filter(p => !p.featured || selectedCategory !== "All");
  }, [filteredProjects, selectedCategory]);

  return (
    <main className="min-h-screen bg-background text-on-surface w-full relative pt-32 pb-40">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-24">
        
        {/* Header */}
        <header className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-headline font-black uppercase tracking-tighter mb-4 text-white">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Portfolio</span>
          </h1>
          <p className="text-on-surface-variant font-light text-lg max-w-2xl mx-auto">
            A selection of projects that showcase our expertise in blending creativity and AI.
          </p>
        </header>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-20 animate-slide-up [animation-delay:200ms] opacity-0 [animation-fill-mode:forwards]">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 border ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-primary to-secondary text-black border-transparent shadow-[0_0_20px_rgba(255,180,169,0.3)]'
                  : 'bg-white/5 text-white/60 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Section */}
        <div className="space-y-12">
          
          {/* Featured Project - Only show if 'All' is selected or if it matches category */}
          {selectedCategory === "All" && featuredProject && (
            <div className="animate-slide-up [animation-delay:400ms] opacity-0 [animation-fill-mode:forwards]">
              <div className="group relative overflow-hidden rounded-[1.5rem] bg-white/5 border border-white/10 flex flex-col lg:flex-row h-full lg:min-h-[400px]">
                <div className="lg:w-2/5 relative overflow-hidden">
                  <img 
                    src={featuredProject.image} 
                    alt={featuredProject.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                <div className="lg:w-3/5 p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {featuredProject.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-0.5 bg-white/10 rounded-full text-[9px] font-bold uppercase tracking-wider text-primary border border-primary/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-headline font-black uppercase text-white mb-4 leading-[0.9]">
                    {featuredProject.title}
                  </h3>
                  <p className="text-on-surface-variant text-base font-light mb-6 max-w-xl">
                    {featuredProject.description}
                  </p>
                  <a href="#" className="flex items-center gap-3 text-primary font-bold uppercase tracking-widest text-xs hover:gap-5 transition-all group/link">
                    Read Case Study
                    <span className="material-symbols-outlined text-[16px] group-hover/link:translate-x-2 transition-transform">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Regular Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridProjects.map((project, idx) => (
              <div 
                key={project.id} 
                className="animate-slide-up opacity-0 [animation-fill-mode:forwards]"
                style={{ animationDelay: `${(idx + 5) * 100}ms` }}
              >
                <div className="group relative bg-white/5 border border-white/10 rounded-[1.5rem] overflow-hidden flex flex-col h-full hover:border-white/20 transition-all duration-500">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-2.5 py-0.5 bg-white/5 rounded-full text-[8px] font-bold uppercase tracking-wider text-secondary border border-secondary/10">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h4 className="text-xl font-headline font-black uppercase text-white mb-3 leading-tight group-hover:text-primary transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-on-surface-variant text-xs font-light leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-20 animate-fade-in">
              <span className="material-symbols-outlined text-6xl text-white/10 mb-6">inventory_2</span>
              <p className="text-on-surface-variant uppercase tracking-widest font-bold">No assets found in this sector.</p>
            </div>
          )}
        </div>

      </div>
    </main>
  );
};
