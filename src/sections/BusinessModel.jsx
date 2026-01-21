import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const PricingTier = ({ tier, price, range, features, recommended, index, isInView }) => (
    <motion.div
        initial={{ y: 60, opacity: 0, scale: 0.9 }}
        animate={isInView ? { y: 0, opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.3 + index * 0.2, duration: 0.6, type: 'spring' }}
        className="glass-card"
        style={{
            flex: 1,
            position: 'relative',
            border: recommended ? '2px solid var(--accent-primary)' : '1px solid rgba(255,255,255,0.1)',
            background: recommended ? 'rgba(139, 92, 246, 0.08)' : 'rgba(30, 41, 59, 0.4)',
            boxShadow: recommended ? '0 0 40px rgba(139, 92, 246, 0.2)' : 'none'
        }}
    >
        {recommended && (
            <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.6, type: 'spring' }}
                style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    padding: '4px 14px',
                    borderRadius: '99px',
                    fontSize: '0.75rem',
                    fontWeight: 700
                }}
            >
                MOST POPULAR
            </motion.div>
        )}

        <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>{tier}</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <motion.span
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5 + index * 0.2 }}
                style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800 }}
            >
                ₹{price}
            </motion.span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>/ mo</span>
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>{range}</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {features.map((feat, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 + index * 0.2 + i * 0.05 }}
                    style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}
                >
                    <CheckCircle size={18} color={recommended ? "var(--accent-primary)" : "var(--text-secondary)"} />
                    <span style={{ fontSize: '0.9rem' }}>{feat}</span>
                </motion.div>
            ))}
        </div>
    </motion.div>
);

const BusinessModelSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="business" className="section animated-gradient-bg">
            <div ref={ref} style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div className="section-header" style={{ textAlign: 'center' }}>
                    <motion.span
                        className="section-tag"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                    >
                        Revenue Model
                    </motion.span>
                    <motion.h2
                        className="section-title"
                        initial={{ y: 30, opacity: 0 }}
                        animate={isInView ? { y: 0, opacity: 1 } : {}}
                        transition={{ delay: 0.1 }}
                    >
                        Business Model
                    </motion.h2>
                    <motion.p
                        className="section-subtitle"
                        initial={{ y: 30, opacity: 0 }}
                        animate={isInView ? { y: 0, opacity: 1 } : {}}
                        transition={{ delay: 0.2 }}
                        style={{ margin: '0 auto', textAlign: 'center' }}
                    >
                        Simple, transparent SaaS pricing for active traders.
                    </motion.p>
                </div>

                <div style={{ display: 'flex', gap: '2rem', maxWidth: '800px', width: '100%', alignItems: 'stretch', flex: 1, alignContent: 'center' }}>
                    <PricingTier
                        tier="Starter"
                        price="500"
                        range="₹6,000 / year"
                        features={['Real-time Terminal Access', 'Dynamic Market Screeners', 'Intelligence Briefings', 'Community Ecosystem Access']}
                        index={0}
                        isInView={isInView}
                    />

                    <PricingTier
                        tier="Pro"
                        price="2,000"
                        range="₹24,000 / year"
                        features={['Comprehensive Option Analytics', 'Real-Time Algorithmic Signal Engine', 'Institutional-Grade Backtesting', 'Priority Executive Support']}
                        recommended={true}
                        index={1}
                        isInView={isInView}
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1 }}
                    style={{ display: 'flex', justifyContent: 'center', gap: '4rem', marginTop: '2rem' }}
                >
                    <div style={{ textAlign: 'center' }}>
                        <div className="stat-number" style={{ color: 'var(--accent-primary)' }}>95%</div>
                        <div className="stat-label">Gross Margin</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <div className="stat-number" style={{ color: '#fff' }}>₹12k</div>
                        <div className="stat-label">Projected ARPU</div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default BusinessModelSection;
