import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './index.css';

import { Boxes } from './components/Boxes';
import CoverSection from './sections/Cover';
import ProblemSection from './sections/Problem';
import AlternativesSection from './sections/Alternatives';
import SolutionSection from './sections/Solution';
import ProductSection from './sections/Product';
import MoatSection from './sections/Moat';
import MarketSizeSection from './sections/MarketSize';
import BusinessModelSection from './sections/BusinessModel';
import GTMSection from './sections/GTM';

const App = () => {
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div style={{ position: 'relative' }}>
      {/* Fixed Progress Bar */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: '4px',
          width: progressWidth,
          background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
          zIndex: 1000,
          transformOrigin: 'left'
        }}
      />

      {/* Navigation Dots */}
      <nav style={{
        position: 'fixed',
        right: '2rem',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        {['cover', 'problem', 'alternatives', 'solution', 'product', 'moat', 'market', 'business', 'gtm'].map((id, i) => (
          <a
            key={id}
            href={`#${id}`}
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.background = 'var(--accent-primary)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
          />
        ))}
      </nav>

      <CoverSection />
      <ProblemSection />
      <AlternativesSection />
      <SolutionSection />
      <ProductSection />
      <MoatSection />
      <MarketSizeSection />
      <BusinessModelSection />
      <GTMSection />
    </div>
  );
};

export default App;
