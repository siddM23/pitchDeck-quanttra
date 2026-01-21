import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { X, Check } from 'lucide-react';

const ComparisonRow = ({ feature, legacy, modern, index, isInView }) => (
    <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
        style={{
            display: 'grid',
            gridTemplateColumns: '1.5fr 1fr 1fr',
            padding: '1.25rem 0',
            borderBottom: '1px solid rgba(255,255,255,0.05)',
            alignItems: 'center'
        }}
    >
        <div style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-secondary)' }}>{feature}</div>
        <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 + index * 0.1 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444' }}
        >
            <X size={16} />
            <span style={{ opacity: 0.8, fontSize: '0.9rem' }}>{legacy}</span>
        </motion.div>
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.6 + index * 0.1, type: 'spring' }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10b981', fontWeight: 600 }}
        >
            <Check size={16} />
            <span style={{ fontSize: '0.9rem' }}>{modern}</span>
        </motion.div>
    </motion.div>
);

const AlternativesSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="alternatives" className="section">
            <div ref={ref} style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div className="section-header" style={{ textAlign: 'center' }}>
                    <motion.span
                        className="section-tag"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                    >
                        Competitive Landscape
                    </motion.span>
                    <motion.h2
                        className="section-title"
                        initial={{ y: 30, opacity: 0 }}
                        animate={isInView ? { y: 0, opacity: 1 } : {}}
                        transition={{ delay: 0.1 }}
                    >
                        Current Solutions Are Broken
                    </motion.h2>
                    <motion.p
                        className="section-subtitle"
                        initial={{ y: 30, opacity: 0 }}
                        animate={isInView ? { y: 0, opacity: 1 } : {}}
                        transition={{ delay: 0.2 }}
                        style={{ margin: '0 auto', textAlign: 'center' }}
                    >
                        The market is polarized between simplistic apps and inaccessible terminals.
                    </motion.p>
                </div>

                <motion.div
                    className="glass-panel"
                    initial={{ y: 50, opacity: 0, scale: 0.95 }}
                    animate={isInView ? { y: 0, opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3, type: 'spring' }}
                    style={{ padding: '2rem', maxWidth: '900px', width: '100%', flex: 1, display: 'flex', flexDirection: 'column' }}
                >
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1.5fr 1fr 1fr',
                        marginBottom: '1rem',
                        paddingBottom: '0.75rem',
                        borderBottom: '1px solid rgba(255,255,255,0.1)'
                    }}>
                        <div></div>
                        <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-secondary)' }}>Existing Tools</div>
                        <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--accent-primary)', fontWeight: 700 }}>QUANTTRA</div>
                    </div>

                    <ComparisonRow feature="Portfolio Relevance" legacy="Generic Market Tools" modern="Institutional-Grade Intelligence" index={0} isInView={isInView} />
                    <ComparisonRow feature="Analytics Depth" legacy="Lagging Visual Indicators" modern="Predictive Probabilistic Models" index={1} isInView={isInView} />
                    <ComparisonRow feature="Actionability" legacy="Cognitive Overload" modern="Actionable Decision Intelligence" index={2} isInView={isInView} />
                    <ComparisonRow feature="User Experience" legacy="Legacy Complexity" modern="Workflow-Optimized Interface" index={3} isInView={isInView} />

                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1 }}
                    style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}
                >
                    {[
                        { name: 'Bloomberg', issue: '$24k/yr' },
                        { name: 'Excel/Python', issue: 'High Friction' },
                        { name: 'Whatsapp Tips', issue: 'Unreliable' },
                    ].map((item, i) => (
                        <div key={i} style={{ textAlign: 'center', opacity: 0.5 }}>
                            <div style={{ fontSize: '1rem', fontWeight: 700 }}>{item.name}</div>
                            <p style={{ fontSize: '0.8rem' }}>{item.issue}</p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default AlternativesSection;
