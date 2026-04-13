import React from 'react';

export const WhyChooseUs = () => {
  const features = [
    {
      icon: "psychology",
      title: "AI-Driven Creativity",
      description: "We use generative intelligence to explore thousands of visual directions in seconds, selecting only the pinnacle for your brand."
    },
    {
      icon: "speed",
      title: "Performance Focused",
      description: "Every pixel has a purpose. We track conversion metrics across the entire funnel to ensure maximum aesthetic ROI."
    },
    {
      icon: "workspace_premium",
      title: "Premium Positioning",
      description: "We specialize in luxury. We understand the nuance of scarcity, high-end typography, and cinematic storytelling."
    }
  ];

  return (
    <section className="py-32 bg-on-surface text-background px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((f, idx) => (
            <div key={idx} className="flex flex-col gap-6">
              <span className="material-symbols-outlined text-5xl">{f.icon}</span>
              <h4 className="text-2xl font-headline font-black uppercase">{f.title}</h4>
              <p className="text-background/70 font-medium">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
