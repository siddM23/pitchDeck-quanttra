import React from 'react';
import { motion } from 'framer-motion';
import { Boxes } from '../components/Boxes';

const CoverSection = () => {
    return (
        <section id="cover" className="section" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center', minHeight: '100vh' }}>
            <Boxes />

            <div style={{ position: 'relative', zIndex: 10 }}>
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="section-tag">
                        Investor Intelligence
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    style={{
                        fontSize: 'clamp(4rem, 12vw, 10rem)',
                        fontWeight: 900,
                        marginBottom: '1.5rem',
                        letterSpacing: '-0.03em',
                        lineHeight: 1,
                        background: 'linear-gradient(135deg, #E2E8F0 0%, #A78BFA 50%, #F472B6 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}
                >
                    QUANTTRA
                </motion.h1>

                <motion.p
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    style={{ fontSize: 'clamp(1.2rem, 2.5vw, 2rem)', color: 'var(--text-secondary)', maxWidth: '800px', lineHeight: 1.4, margin: '0 auto' }}
                >
                    Advanced equity & derivatives analytics <br /> for highly active investors.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    style={{ marginTop: '4rem' }}
                >
                    <a
                        href="#problem"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '1rem 2.5rem',
                            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                            borderRadius: '99px',
                            color: 'white',
                            textDecoration: 'none',
                            fontWeight: 600,
                            fontSize: '1.1rem',
                            boxShadow: '0 0 40px var(--accent-glow)'
                        }}
                    >
                        View Pitch
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 5v14M19 12l-7 7-7-7" />
                        </svg>
                    </a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    style={{ position: 'absolute', bottom: '-8rem', left: '50%', transform: 'translateX(-50%)', width: '100%' }}
                >
                    <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Confidential Pitch Deck • 2026</p>
                </motion.div>
            </div>
        </section>
    );
};

export default CoverSection;
