import React from 'react';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { Packages } from '../components/Packages';
import { Industries } from '../components/Industries';
import { Portfolio } from '../components/Portfolio';
import { Process } from '../components/Process';

import { Testimonials } from '../components/Testimonials';
import { CTA } from '../components/CTA';

export const Home = () => {
  return (
    <main>
      <Hero />
      <Services />
      <Packages />
      <Industries />
      <Portfolio />
      <Process />

      <Testimonials />
      <CTA />
    </main>
  );
};
