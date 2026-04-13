import React from 'react';

export const Portfolio = () => {
  const items = [
    {
      title: "NEO-COUTURE 2024",
      label: "Campaign",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXkO1Z5w6DTRARR92OP724GwJgR5zh6YfaioIS2QJxE-Qy8t5UAUmsvSWuNT7bgMbBpof0HPMBDUbEE9b5lPIZg1uBjk75-SclPFdm6TsNKGl-sqxeRPzR4cHe4Mg2-r1pmzQqO8LVb7-l9jPzzo_XgSVSdneR1awKIu8po-VJZjHus-9EzeXpbFJmSGrEwvsyrAK9mnr50PmbJOy45UdsI3hG0v03l0UUivqeQersc-iJ6ekBmQc4-V-irq-v49spsuUdw9qET9g",
      spanRows: 2,
      spanCols: 2
    },
    {
      title: "CHRONOS TECH",
      label: "Branding",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKYtPzI0cEL8TT0l8u6Hizm-y1u7SgOaDrUi-tgH1jTErg8G9h_iBneXxOY6cuueB_aPQPwPFPqOheU8uTlpXgddWWhAeZHupBYx3pvhNSdL6hzfLZgKSGeIFFZo08IJJt41bVLDSMG6AiPkoQ1IJR24WjAmbQCZGt5t4rOPJS3X2nkzFkQ3dl7TyHcuDCQ4KV5sboz8N0qVHjkjQ0IMVnJToyhJDpcLindupIDCGSEnA7rYm7ouJCi9uv2hW-JfEJmOxxBjAQ4uk",
      spanRows: 1,
      spanCols: 2
    },
    {
      title: "UI/UX CORE",
      label: "",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEQiFpujmrYiOwEXMGQubbPM92vPrt7lfto6cWuYJ2xU6RD6HxiqLAZoMHym90KWranId_URLW7UF-FSPCePq532oz0iuN3EzsXRyYAjkmImXwPfOVLwy7DTuf1iY2Dgs8vW44zXEtQNmDNqmVFQvxdarwrQlj4kSSD6gKFPS9a_gzS4UWiK8g9CdIpf8oRgV_eUPLbxfe0ztKYZQ-0fTQ6cwyvUwvjNWHPJr9-85xzLEij2JR1Jc-4FmIp89RiVyLz_0sVlUtbb8",
      spanRows: 1,
      spanCols: 1
    },
    {
      title: "LUXE PKG",
      label: "",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJsZf-axEI3cV1a8fIAWyPGEonlyfo3JbdCr8_6YTWmNtlptisWPZRM80zcEnf7vSitC2JtKUsVO3vS8XXLIj13iidWpV3ykZFL5ArzPLRFtLN7fOiI6zT1_4mI1iTU4_SfLfsWE4PTacWDUxee8mKhUI0l5kgBhuS-xQoLUps8_zEr4rE3UWVNjhgHFS8EFrZCxLX9NH97FvQxCjxrCs77ahMI33oj12ep67zPl5eNcIJG0naNMCLTdpvNO3haUpULDQ0kMnP5Ms",
      spanRows: 1,
      spanCols: 1
    }
  ];

  return (
    <section className="py-16 md:py-32 px-6 max-w-7xl mx-auto">
      <h2 className="text-2xl md:text-4xl font-headline font-black mb-10 md:mb-16 uppercase tracking-tighter text-center md:text-left">
        SELECTED <span className="text-secondary">ARTIFACTS</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[auto] md:h-[600px]">
        {items.map((item, idx) => (
          <div 
            key={idx} 
            className={`relative group overflow-hidden rounded-lg ${item.spanCols === 2 ? 'md:col-span-2' : 'md:col-span-1'} ${item.spanRows === 2 ? 'md:row-span-2' : 'md:row-span-1'}`}
          >
            <img 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              alt={item.title}
              src={item.image} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
            <div className="absolute bottom-0 left-0 p-4 md:p-10">
              {item.label && <span className="uppercase text-secondary font-bold mb-1 md:mb-2 block text-[10px] md:text-xs tracking-widest">{item.label}</span>}
              <h3 className={`${item.spanRows === 2 ? 'text-xl md:text-3xl' : 'text-base md:text-2xl'} font-headline font-black leading-tight uppercase`}>
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
