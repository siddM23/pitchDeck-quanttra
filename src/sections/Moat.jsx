import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, Brain, Network, MousePointer2 } from 'lucide-react';

const MoatPoint = ({ icon: Icon, title, desc, index, isInView }) => (
    <motion.div
        initial={{ x: -60, opacity: 0 }}
        animate={isInView ? { x: 0, opacity: 1 } : {}}
        transition={{ delay: 0.3 + index * 0.2, duration: 0.6, type: 'spring' }}
        style={{
            display: 'flex',
            gap: '1.25rem',
            alignItems: 'flex-start',
            marginBottom: '2rem'
        }}
    >
        <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ delay: 0.5 + index * 0.2, type: 'spring' }}
            style={{
                background: 'linear-gradient(135deg, #475569 0%, #1E293B 100%)',
                padding: '1rem',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.1)',
            }}
        >
            <Icon size={24} color="#E2E8F0" />
        </motion.div>
        <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem', color: '#F1F5F9' }}>{title}</h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{desc}</p>
        </div>
    </motion.div>
);

const MoatSection = () => {
    const [isMobile, setIsMobile] = React.useState(false);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    React.useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <section id="moat" className="section animated-gradient-bg">
            <div ref={ref} style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr',
                gap: isMobile ? '2.5rem' : '3rem',
                alignItems: 'center',
                height: isMobile ? 'auto' : '100%',
                paddingTop: isMobile ? '2rem' : '0'
            }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className="section-header">
                        <motion.span
                            className="section-tag"
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                        >
                            Competitive Moat
                        </motion.span>
                        <motion.h2
                            className="section-title"
                            initial={{ y: 30, opacity: 0 }}
                            animate={isInView ? { y: 0, opacity: 1 } : {}}
                            transition={{ delay: 0.1 }}
                        >
                            Why We Win
                        </motion.h2>
                        <motion.p
                            className="section-subtitle"
                            initial={{ y: 30, opacity: 0 }}
                            animate={isInView ? { y: 0, opacity: 1 } : {}}
                            transition={{ delay: 0.2 }}
                        >
                            Defensible advantages that compound over time.
                        </motion.p>
                    </div>

                    <MoatPoint
                        icon={Brain}
                        title="Adaptive Regime-Aware Models"
                        desc="Leveraging deep learning and probabilistic frameworks that dynamically adjust to shifts in market volatility (VIX), surpassing static, lagging indicators."
                        index={0}
                        isInView={isInView}
                    />
                    <MoatPoint
                        icon={Shield}
                        title="AI Engineering & Market Tenure"
                        desc="Directly built by an AI team with 4+ years of live market exposure, ensuring models are hardened against real-world volatility and regime shifts."
                        index={1}
                        isInView={isInView}
                    />
                    <MoatPoint
                        icon={Network}
                        title="Proprietary Intelligence Loops"
                        desc="Accelerating data network effects through anonymized strategy performance aggregation, driving continuous model optimization across the ecosystem."
                        index={2}
                        isInView={isInView}
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
                    animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                    transition={{ duration: 1, type: 'spring', delay: 0.4 }}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginTop: isMobile ? '2rem' : '0'
                    }}
                >
                    <div style={{ position: 'relative', width: isMobile ? '260px' : '320px', height: isMobile ? '260px' : '320px' }}>
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                            style={{
                                position: 'absolute', inset: 0,
                                border: '1px dashed rgba(255,255,255,0.1)',
                                borderRadius: '50%'
                            }}
                        />
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                            style={{
                                position: 'absolute', inset: isMobile ? '30px' : '40px',
                                border: '2px solid rgba(139, 92, 246, 0.4)',
                                borderRadius: '50%',
                                borderTopColor: 'transparent',
                                borderBottomColor: 'transparent',
                                boxShadow: '0 0 30px rgba(139, 92, 246, 0.2)'
                            }}
                        />
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                            style={{
                                position: 'absolute', inset: isMobile ? '60px' : '80px',
                                border: '2px solid rgba(236, 72, 153, 0.4)',
                                borderRadius: '50%',
                                borderLeftColor: 'transparent',
                                borderRightColor: 'transparent',
                                boxShadow: '0 0 30px rgba(236, 72, 153, 0.2)'
                            }}
                        />
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={isInView ? { scale: 1 } : {}}
                            transition={{ delay: 1, type: 'spring' }}
                            style={{
                                position: 'absolute', inset: 0,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                flexDirection: 'column'
                            }}
                        >
                            <Shield size={isMobile ? 44 : 56} color="#8B5CF6" />
                            <div style={{ marginTop: '1rem', fontWeight: 700, letterSpacing: '2px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>DEFENSIBILITY</div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default MoatSection;
