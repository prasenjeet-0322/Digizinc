import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const BLOG_POSTS = [
  {
    id: 1,
    slug: 'ai-is-rewriting-brand-strategy',
    category: 'Branding',
    tag: 'Featured',
    title: 'How AI Is Rewriting the Rules of Brand Strategy in 2025',
    excerpt: 'The era of gut-feel branding is over. AI-driven market intelligence is now the weapon of choice for world-class brands — and the gap is widening fast.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXkO1Z5w6DTRARR92OP724GwJgR5zh6YfaioIS2QJxE-Qy8t5UAUmsvSWuNT7bgMbBpof0HPMBDUbEE9b5lPIZg1uBjk75-SclPFdm6TsNKGl-sqxeRPzR4cHe4Mg2-r1pmzQqO8LVb7-l9jPzzo_XgSVSdneR1awKIu8po-VJZjHus-9EzeXpbFJmSGrEwvsyrAK9mnr50PmbJOy45UdsI3hG0v03l0UUivqeQersc-iJ6ekBmQc4-V-irq-v49spsuUdw9qET9g',
    author: 'Digizinc Editorial',
    date: 'Apr 05, 2025',
    readTime: '6 min read',
    featured: true
  },
  {
    id: 2,
    slug: 'dark-luxury-design-aesthetic',
    category: 'Design',
    tag: 'Design',
    title: 'The Dark Luxury Aesthetic: Why Premium Brands Are Going Darker',
    excerpt: 'Black is the new black. Inside the global shift toward obsidian palettes, anti-hero typography, and why it signals the death of safe corporate design.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKYtPzI0cEL8TT0l8u6Hizm-y1u7SgOaDrUi-tgH1jTErg8G9h_iBneXxOY6cuueB_aPQPwPFPqOheU8uTlpXgddWWhAeZHupBYx3pvhNSdL6hzfLZgKSGeIFFZo08IJJt41bVLDSMG6AiPkoQ1IJR24WjAmbQCZGt5t4rOPJS3X2nkzFkQ3dl7TyHcuDCQ4KV5sboz8N0qVHjkjQ0IMVnJToyhJDpcLindupIDCGSEnA7rYm7ouJCi9uv2hW-JfEJmOxxBjAQ4uk',
    author: 'Digizinc Editorial',
    date: 'Mar 28, 2025',
    readTime: '5 min read',
    featured: false
  },
  {
    id: 4,
    slug: 'storytelling-is-the-strategy',
    category: 'Strategy',
    tag: 'Strategy',
    title: 'Storytelling Is Not a Tactic — It Is the Entire Strategy',
    excerpt: 'The brands that own the market do not just sell products. They construct mythologies. Here is how to architect a brand narrative that becomes impossible to ignore.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJsZf-axEI3cV1a8fIAWyPGEonlyfo3JbdCr8_6YTWmNtlptisWPZRM80zcEnf7vSitC2JtKUsVO3vS8XXLIj13iidWpV3ykZFL5ArzPLRFtLN7fOiI6zT1_4mI1iTU4_SfLfsWE4PTacWDUxee8mKhUI0l5kgBhuS-xQoLUps8_zEr4rE3UWVNjhgHFS8EFrZCxLX9NH97FvQxCjxrCs77ahMI33oj12ep67zPl5eNcIJG0naNMCLTdpvNO3haUpULDQ0kMnP5Ms',
    author: 'Digizinc Editorial',
    date: 'Mar 10, 2025',
    readTime: '7 min read',
    featured: false
  }
];

const CATEGORIES = ['All', 'Branding', 'Design', 'Strategy'];

export const Blogs = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = selectedCategory === 'All'
    ? BLOG_POSTS
    : BLOG_POSTS.filter(p => p.category === selectedCategory);

  const featured = BLOG_POSTS.find(p => p.featured);
  const gridPosts = filteredPosts.filter(p => !p.featured || selectedCategory !== 'All');

  return (
    <main className="min-h-screen bg-background text-on-surface w-full pt-32 pb-40">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-24">

        {/* Header */}
        <header className="mb-16 animate-slide-up opacity-0 [animation-fill-mode:forwards]">
          <p className="text-primary font-mono tracking-widest text-xs uppercase mb-4">INTEL // DISPATCHES</p>
          <h1 className="text-5xl md:text-8xl font-headline font-black uppercase tracking-tighter text-white leading-none">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Briefing.</span>
          </h1>
          <p className="text-on-surface-variant font-light text-lg mt-6 max-w-2xl">
            Strategic intelligence, design doctrine, and market analysis from the Digizinc command center.
          </p>
        </header>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-16 animate-slide-up [animation-delay:150ms] opacity-0 [animation-fill-mode:forwards]">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 border ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-primary to-secondary text-black border-transparent shadow-[0_0_20px_rgba(255,180,169,0.3)]'
                  : 'bg-white/5 text-white/60 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-12">
          {/* Featured Post */}
          {selectedCategory === 'All' && featured && (
            <div className="animate-slide-up [animation-delay:300ms] opacity-0 [animation-fill-mode:forwards]">
              <div className="group relative overflow-hidden rounded-[1.5rem] bg-white/5 border border-white/10 flex flex-col lg:flex-row lg:min-h-[420px] hover:border-white/20 transition-all duration-500">
                <div className="lg:w-[45%] relative overflow-hidden flex-shrink-0">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-full object-cover min-h-[280px] transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/60 lg:block hidden"></div>
                  <span className="absolute top-5 left-5 px-3 py-1 bg-primary text-black text-[9px] font-black uppercase tracking-widest rounded-full">
                    {featured.tag}
                  </span>
                </div>
                <div className="lg:w-[55%] p-8 lg:p-14 flex flex-col justify-center">
                  <span className="text-primary text-[10px] font-bold uppercase tracking-widest mb-4 block">{featured.category}</span>
                  <h2 className="text-3xl lg:text-4xl font-headline font-black uppercase text-white mb-4 leading-[1.05] group-hover:text-primary transition-colors duration-500">
                    {featured.title}
                  </h2>
                  <p className="text-on-surface-variant text-base font-light mb-8 leading-relaxed">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-white/40 text-xs font-mono">
                      <span>{featured.date}</span>
                      <span>·</span>
                      <span>{featured.readTime}</span>
                    </div>
                    <a href="#" className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs hover:gap-4 transition-all">
                      Read More
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridPosts.map((post, idx) => (
              <div
                key={post.id}
                className="animate-slide-up opacity-0 [animation-fill-mode:forwards]"
                style={{ animationDelay: `${(idx + 4) * 100}ms` }}
              >
                <div className="group bg-white/5 border border-white/10 rounded-[1.5rem] overflow-hidden flex flex-col h-full hover:border-white/20 transition-all duration-500">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 px-2.5 py-0.5 bg-black/60 backdrop-blur-sm text-[9px] font-bold uppercase tracking-widest text-primary border border-primary/20 rounded-full">
                      {post.tag}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <span className="text-primary text-[10px] font-bold uppercase tracking-widest mb-3 block">{post.category}</span>
                    <h3 className="text-xl font-headline font-black uppercase text-white mb-3 leading-tight group-hover:text-primary transition-colors duration-300 flex-grow">
                      {post.title}
                    </h3>
                    <p className="text-on-surface-variant text-xs font-light leading-relaxed mb-5">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                      <div className="flex items-center gap-3 text-white/30 text-[10px] font-mono">
                        <span>{post.date}</span>
                        <span>·</span>
                        <span>{post.readTime}</span>
                      </div>
                      <a href="#" className="flex items-center gap-1.5 text-primary font-bold uppercase tracking-widest text-[9px] hover:gap-3 transition-all">
                        Read
                        <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredPosts.length === 0 && (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-6xl text-white/10 block mb-4">article</span>
              <p className="text-on-surface-variant uppercase tracking-widest font-bold text-sm">No dispatches in this sector.</p>
            </div>
          )}
        </div>

      </div>
    </main>
  );
};
