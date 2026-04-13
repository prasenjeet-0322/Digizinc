import React, { useState } from 'react';

// Inline SVG components for each industry
const Icons = {
  education: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>
    </svg>
  ),
  ecommerce: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
  ),
  realestate: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  healthcare: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
    </svg>
  ),
  nonprofit: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  itproduct: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
    </svg>
  ),
  finance: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
    </svg>
  ),
  entertainment: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/>
    </svg>
  ),
  corporate: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="9" y1="22" x2="9" y2="2"/><line x1="15" y1="22" x2="15" y2="2"/><line x1="4" y1="10" x2="20" y2="10"/><line x1="4" y1="16" x2="20" y2="16"/>
    </svg>
  )
};

const industriesData = [
  {
    id: 'education',
    name: 'Education',
    heading: 'ENLIGHTENED BRANDING.',
    description: 'Modernizing the pursuit of knowledge. We build platforms and identities for educational institutions that value both tradition and technological evolution, driving enrollment globally.',
    stats: [
      { label: 'Enrollment Up', value: '24%' },
      { label: 'Global Reach', value: '120+' }
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUvOd5se2OKLNisv31KYjF4KGvnWd_QkueG1HyiVr4jbHWGXxsQV0x5BvEN6LNNg6kS-UzWkEPixxwWw-NyK-Il6uCG462IFtardIDxVmJbQPW4UcnG8rqYnwhWSCl7L_SuwhzBLvBKhV_H2cq05JAHPIcJSHTNGQARkbhFujBPF7RXYpJW_BUEoJb2jlxszVv5fD4Kfoy_RyNzW0txqfd57XbNhXU9ow3QjLCPRiwrS8BjXW4a0l8iJyXGAVx2vVN5dpWOtcg5VM'
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    heading: 'DOMINATE THE COMMERCE SPACE.',
    description: 'We transform shopping into an immersive experience. Our AI analytics predict consumer trends before they happen, and our creatives convert attention into lifelong brand loyalty.',
    stats: [
      { label: 'Ad Impressions', value: '1.4B+' },
      { label: 'Avg. ROAS Increase', value: '42%' }
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAapRp2o0XMPdGAliEiBuzEhGOqE8V-TpsiqqDgDN5FOS_Ld866qAFO2cgY9C6qBxXWCPCiGxrNG8FYVSghiCuluv5F9isxB5ln8Ki0_QD5O8HtRWRqgWU0hfIJW_XB9cF-nl7N9s6I1mNCY-EJ9xnEXNRJZxuxDN9iN5H_hn5YfpbjDYmgoSwpe8kxQGw2rjWvziJhBoeInTx8KQWfCwJYrMj3XY7agudbe8RHGMfXTpsdG7rbVMrQIZR9vdjUsVsoUkHj8Nv3Uno'
  },
  {
    id: 'realestate',
    name: 'Real Estate',
    heading: 'ARCHITECTURE OF ATTENTION.',
    description: 'Visualizing luxury properties with cinematic precision. We create emotive digital environments that speak to the elite, turning blueprints into sold-out developments.',
    stats: [
      { label: 'Lead Generation', value: '3x' },
      { label: 'Sold Value', value: '$850M' }
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXkO1Z5w6DTRARR92OP724GwJgR5zh6YfaioIS2QJxE-Qy8t5UAUmsvSWuNT7bgMbBpof0HPMBDUbEE9b5lPIZg1uBjk75-SclPFdm6TsNKGl-sqxeRPzR4cHe4Mg2-r1pmzQqO8LVb7-l9jPzzo_XgSVSdneR1awKIu8po-VJZjHus-9EzeXpbFJmSGrEwvsyrAK9mnr50PmbJOy45UdsI3hG0v03l0UUivqeQersc-iJ6ekBmQc4-V-irq-v49spsuUdw9qET9g'
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    heading: 'TRUST IN INNOVATION.',
    description: 'Translating complex medical science into accessible reassurance. We architect digital trust for health networks, ensuring patients feel secure across every digital touchpoint.',
    stats: [
      { label: 'Patient Acquisition', value: '+35%' },
      { label: 'Trust Score', value: '98%' }
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEQiFpujmrYiOwEXMGQubbPM92vPrt7lfto6cWuYJ2xU6RD6HxiqLAZoMHym90KWranId_URLW7UF-FSPCePq532oz0iuN3EzsXRyYAjkmImXwPfOVLwy7DTuf1iY2Dgs8vW44zXEtQNmDNqmVFQvxdarwrQlj4kSSD6gKFPS9a_gzS4UWiK8g9CdIpf8oRgV_eUPLbxfe0ztKYZQ-0fTQ6cwyvUwvjNWHPJr9-85xzLEij2JR1Jc-4FmIp89RiVyLz_0sVlUtbb8'
  },
  {
    id: 'nonprofit',
    name: 'Non-Profit',
    heading: 'AMPLIFYING GLOBAL IMPACT.',
    description: 'We orchestrate movement. By weaponizing algorithmic storytelling, we turn passive observers into active donors for the world’s most critical philanthropic entities.',
    stats: [
      { label: 'Digital Donations', value: '+140%' },
      { label: 'Campaign Reach', value: '55M' }
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJsZf-axEI3cV1a8fIAWyPGEonlyfo3JbdCr8_6YTWmNtlptisWPZRM80zcEnf7vSitC2JtKUsVO3vS8XXLIj13iidWpV3ykZFL5ArzPLRFtLN7fOiI6zT1_4mI1iTU4_SfLfsWE4PTacWDUxee8mKhUI0l5kgBhuS-xQoLUps8_zEr4rE3UWVNjhgHFS8EFrZCxLX9NH97FvQxCjxrCs77ahMI33oj12ep67zPl5eNcIJG0naNMCLTdpvNO3haUpULDQ0kMnP5Ms'
  },
  {
    id: 'itproduct',
    name: 'IT & Product',
    heading: 'ENGINEERING ADOPTION.',
    description: 'We decode software complexity into pure user desire. Creating sleek UI systems and aggressive go-to-market strategies that ensure absolute product-market fit.',
    stats: [
      { label: 'User Retention', value: '78%' },
      { label: 'Launch MRR', value: '$1.2M+' }
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJqijrX_gNaK4E7MuYz2g9xNGlOQDqqwXRBLQo8KZAqZZdSPNirmwGG4TLiOrOZkqAHUlfIcKgJW4urgDTPlqhn9zWwJS2_TXRYzSKX3BlYnCncS3m-CyYyKc-K5zfsKApSCvPXqjPHgIXCJrKL7JCuPZs4dN_t64YX43xh88zGhvK3gevw6ixOJjdsGRz-T7Pphb1mp_nrG9N7tahCISXmknhAWq40sxhXQsV6ZaCsSBjjjqm9uzyqbPhPTVETbf9gGJ3ptJQE1E'
  },
  {
    id: 'finance',
    name: 'Finance',
    heading: 'SECURE THE FINANCIAL FUTURE.',
    description: 'Building trust through sophisticated design. We translate complex financial data into intuitive, high-conversion interfaces for generational wealth management.',
    stats: [
      { label: 'AUM Growth', value: '$2.5B+' },
      { label: 'Conversion Rate', value: '4.8%' }
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKYtPzI0cEL8TT0l8u6Hizm-y1u7SgOaDrUi-tgH1jTErg8G9h_iBneXxOY6cuueB_aPQPwPFPqOheU8uTlpXgddWWhAeZHupBYx3pvhNSdL6hzfLZgKSGeIFFZo08IJJt41bVLDSMG6AiPkoQ1IJR24WjAmbQCZGt5t4rOPJS3X2nkzFkQ3dl7TyHcuDCQ4KV5sboz8N0qVHjkjQ0IMVnJToyhJDpcLindupIDCGSEnA7rYm7ouJCi9uv2hW-JfEJmOxxBjAQ4uk'
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    heading: 'CULTURAL INFILTRATION.',
    description: 'We don’t just market content; we manufacture phenomena. Utilizing deep algorithmic data to ensure media properties dominate global cultural conversations.',
    stats: [
      { label: 'Audience Share', value: 'Top 10%' },
      { label: 'Viral Vectors', value: '64+' }
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXkO1Z5w6DTRARR92OP724GwJgR5zh6YfaioIS2QJxE-Qy8t5UAUmsvSWuNT7bgMbBpof0HPMBDUbEE9b5lPIZg1uBjk75-SclPFdm6TsNKGl-sqxeRPzR4cHe4Mg2-r1pmzQqO8LVb7-l9jPzzo_XgSVSdneR1awKIu8po-VJZjHus-9EzeXpbFJmSGrEwvsyrAK9mnr50PmbJOy45UdsI3hG0v03l0UUivqeQersc-iJ6ekBmQc4-V-irq-v49spsuUdw9qET9g'
  },
  {
    id: 'corporate',
    name: 'Corporate',
    heading: 'MONOLITHIC AUTHORITY.',
    description: 'Establishing unshakeable market presence for enterprise conglomerates. We architect corporate identities that exude absolute power, stability, and future-proof innovation.',
    stats: [
      { label: 'Market Cap Impact', value: 'Verified' },
      { label: 'B2B Leads', value: '3x Multiplier' }
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAapRp2o0XMPdGAliEiBuzEhGOqE8V-TpsiqqDgDN5FOS_Ld866qAFO2cgY9C6qBxXWCPCiGxrNG8FYVSghiCuluv5F9isxB5ln8Ki0_QD5O8HtRWRqgWU0hfIJW_XB9cF-nl7N9s6I1mNCY-EJ9xnEXNRJZxuxDN9iN5H_hn5YfpbjDYmgoSwpe8kxQGw2rjWvziJhBoeInTx8KQWfCwJYrMj3XY7agudbe8RHGMfXTpsdG7rbVMrQIZR9vdjUsVsoUkHj8Nv3Uno'
  }
];

export const Industries = () => {
  const [activeIndustry, setActiveIndustry] = useState(industriesData[0]);

  return (
    <section className="py-16 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-5xl font-headline font-black text-center uppercase tracking-tighter mb-8 md:mb-12">
          Industries <span className="text-primary">We Serve</span>
        </h2>
        
        {/* Industry Cards Grid - Forced Horizontal on Desktop */}
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-2 lg:gap-4 mb-12 md:mb-20 overflow-x-auto no-scrollbar scroll-smooth">
          {industriesData.map((industry) => {
            const IconComponent = Icons[industry.id as keyof typeof Icons];
            const isActive = activeIndustry.id === industry.id;
            
            return (
              <div
                key={industry.id}
                onClick={() => setActiveIndustry(industry)}
                className={`flex flex-col items-center justify-center p-2 md:p-4 rounded-lg md:rounded-xl border aspect-square cursor-pointer transition-all duration-300 group min-w-[80px] md:min-w-[100px] ${
                  isActive
                    ? 'bg-primary/10 border-primary shadow-[0_0_20px_rgba(255,85,69,0.2)]'
                    : 'bg-surface-container border-outline-variant/30 hover:border-outline-variant hover:bg-surface-container-high'
                }`}
              >
                <div className={`scale-75 md:scale-100 transition-colors duration-300 ${isActive ? 'text-primary' : 'text-on-surface-variant group-hover:text-on-surface'}`}>
                  <IconComponent />
                </div>
                <span className={`text-[8px] md:text-xs font-bold text-center mt-2 md:mt-3 leading-tight uppercase tracking-wider transition-colors duration-300 ${isActive ? 'text-on-surface' : 'text-on-surface-variant group-hover:text-on-surface'}`}>
                  {industry.name}
                </span>
              </div>
            );
          })}
        </div>
        
        {/* Active Industry Content */}
        <div key={activeIndustry.id} className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center animate-fade-in opacity-0 [animation-fill-mode:forwards]">
          <div>
            <h2 className="text-2xl md:text-5xl font-headline font-black mb-4 md:mb-8 leading-tight uppercase">
              {activeIndustry.heading.split(' ').map((word, i) => 
                ['COMMERCE', 'FUTURE.', 'ATTENTION.', 'BRANDING.', 'IMPACT.', 'ADOPTION.', 'INFILTRATION.', 'AUTHORITY.', 'INNOVATION.'].includes(word)
                ? <span key={i} className="text-gradient"> {word} </span> 
                : <span key={i}> {word} </span>
              )}
            </h2>
            <p className="text-sm md:text-xl text-on-surface-variant leading-relaxed mb-6 md:mb-8">
              {activeIndustry.description}
            </p>
            <div className="flex gap-8 md:gap-12">
              {activeIndustry.stats.map((stat, idx) => (
                <div key={idx}>
                  <p className={`text-2xl md:text-4xl font-headline font-bold ${idx === 0 ? 'text-primary' : 'text-secondary'}`}>
                    {stat.value}
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-on-surface-variant mt-1 md:mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative group">
            <div className="relative overflow-hidden rounded-xl border border-outline-variant/20 shadow-2xl">
              <img
                className="rounded-xl w-full aspect-[4/3] md:aspect-square object-cover transition-transform duration-700 group-hover:scale-105"
                alt={activeIndustry.name}
                src={activeIndustry.image}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
