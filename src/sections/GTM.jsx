import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Youtube, Users, Share2, Rocket } from 'lucide-react';

const StrategyBox = ({ icon: Icon, title, desc, index, isInView }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
        transition={{ delay: 0.2 + index * 0.15, duration: 0.5, type: 'spring' }}
        className="glass-card"
    >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <motion.div
                initial={{ rotate: -90, scale: 0 }}
                animate={isInView ? { rotate: 0, scale: 1 } : {}}
                transition={{ delay: 0.4 + index * 0.15, type: 'spring' }}
                style={{ padding: '0.75rem', background: 'rgba(236, 72, 153, 0.15)', borderRadius: '10px', color: 'var(--accent-secondary)' }}
            >
                <Icon size={22} />
            </motion.div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{title}</h3>
        </div>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.9rem' }}>{desc}</p>
    </motion.div>
);

const GTMSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="gtm" className="section" style={{ background: 'linear-gradient(180deg, #030014 0%, #0c0020 100%)' }}>
            <div ref={ref} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div className="section-header">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}
                    >
                        <div>
                            <span className="section-tag">Go-To-Market</span>
                            <h2 className="section-title">Launch Strategy</h2>
                            <p className="section-subtitle">Acquiring the first 100,000 users.</p>
                        </div>
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={isInView ? { scale: 1, opacity: 1 } : {}}
                            transition={{ delay: 0.3, type: 'spring' }}
                            style={{
                                fontSize: '1rem',
                                fontWeight: 700,
                                padding: '0.9rem 2rem',
                                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                                borderRadius: '99px',
                                boxShadow: '0 0 30px var(--accent-glow)'
                            }}
                        >
                            Phase 1 Launch
                        </motion.div>
                    </motion.div>
                </div>

                <div className="grid-2" style={{ flex: 1, alignContent: 'center' }}>
                    <StrategyBox
                        icon={Youtube}
                        title="Content Dominance"
                        desc="Deep focus on viral short-form content for news, strategies, and conversations with successful traders, creating original content around the platform."
                        index={0}
                        isInView={isInView}
                    />
                    <StrategyBox
                        icon={Users}
                        title="Influencer Partnerships"
                        desc="Partnering with influencers and trading communities to reach larger cohorts of traders and investors, while gaining real-time core user feedback."
                        index={1}
                        isInView={isInView}
                    />
                    <StrategyBox
                        icon={Share2}
                        title="Community Trust"
                        desc="One-click strategy sharing and P&L verification with Quanttra watermarks to drive organic curiosity and trust."
                        index={2}
                        isInView={isInView}
                    />
                    <StrategyBox
                        icon={Rocket}
                        title="free End of market day nifty / bank nifty analysis"
                        desc="Powerful, free End of Day (EOD) scanner to capture leads and demonstrate platform value, upselling to real-time features."
                        index={3}
                        isInView={isInView}
                    />
                </div>

                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{ delay: 1, duration: 0.8 }}
                    style={{
                        height: '4px',
                        background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
                        marginTop: '2rem',
                        borderRadius: '2px',
                        transformOrigin: 'left'
                    }}
                />

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 1.3 }}
                    style={{ textAlign: 'center', marginTop: '1.5rem' }}
                >
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                        Ready to disrupt fintech analytics?
                    </p>
                    <a
                        href="#cover"
                        style={{
                            display: 'inline-block',
                            marginTop: '1rem',
                            padding: '0.8rem 2rem',
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '99px',
                            color: '#fff',
                            textDecoration: 'none',
                            fontWeight: 600,
                            fontSize: '0.9rem'
                        }}
                    >
                        Back to Top ↑
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default GTMSection;
