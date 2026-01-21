import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Zap, Layers, Target, Lock } from 'lucide-react';


const FeatureBox = ({ icon: Icon, title, desc, index, isInView }) => (
    <motion.div
        className="glass-card"
        initial={{ opacity: 0, y: 40, scale: 0.9 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ delay: 0.2 + index * 0.15, duration: 0.6, type: 'spring' }}
        style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
        }}
    >
        <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ delay: 0.4 + index * 0.15, type: 'spring' }}
            style={{ padding: '0.9rem', borderRadius: '50%', background: 'rgba(139, 92, 246, 0.2)', marginBottom: '1.25rem', color: '#A78BFA', width: 'fit-content' }}
        >
            <Icon size={24} />
        </motion.div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.9rem' }}>{desc}</p>
    </motion.div>
);

const SolutionSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="solution" className="section">
            <div ref={ref} style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'auto', paddingBottom: '2rem' }}>
                <div className="section-header" style={{ textAlign: 'center' }}>
                    <motion.span
                        className="section-tag"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    >
                        The Quanttra Platform
                    </motion.span>
                    <motion.h2
                        className="section-title"
                        initial={{ y: 30, opacity: 0 }}
                        animate={isInView ? { y: 0, opacity: 1 } : {}}
                        transition={{ delay: 0.1 }}
                        style={{ margin: '0 auto' }}
                    >
                        Institutional Power. Retail Simplicity.
                    </motion.h2>
                </div>

                <div className="grid-2" style={{ maxWidth: '1000px', margin: '0 auto 2rem' }}>
                    <FeatureBox
                        icon={Zap}
                        title="Frontier AI Analysis"
                        desc="Frontier AI models like hierarchical reasoning models to generate Analyst type reports for individual stocks and indices."
                        index={0}
                        isInView={isInView}
                    />
                    <FeatureBox
                        icon={Layers}
                        title="AI Chat Tab"
                        desc="Allows for constructing complex derivative strategies written in natural language and executing trades from chat and voice."
                        index={1}
                        isInView={isInView}
                    />
                    <FeatureBox
                        icon={Target}
                        title="Personalized Risk Management"
                        desc="Automated position sizing and stop-loss suggestions based on portfolio volatility."
                        index={2}
                        isInView={isInView}
                    />
                    <FeatureBox
                        icon={Lock}
                        title="No Code Strategies"
                        desc="Build, backtest, and deploy complex strategies using a simple drag-and-drop interface."
                        index={3}
                        isInView={isInView}
                    />
                </div>
            </div>
        </section>
    );
};

export default SolutionSection;
