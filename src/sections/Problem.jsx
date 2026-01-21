import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

// Causal Column - Clean, text-only component
const CausalColumn = ({ label, title, description, isRootCause, index, isInView }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3 + index * 0.15, duration: 0.5, ease: 'easeOut' }}
        style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            padding: '0 1rem',
            position: 'relative'
        }}
    >
        {/* Subtle purple accent line for root cause */}
        {isRootCause && (
            <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.6 }}
                style={{
                    position: 'absolute',
                    bottom: '-1rem',
                    left: '1rem',
                    right: '1rem',
                    height: '2px',
                    background: 'linear-gradient(90deg, #8B5CF6, transparent)',
                    transformOrigin: 'left'
                }}
            />
        )}

        {/* Label */}
        <div style={{
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: isRootCause ? 'rgba(139, 92, 246, 0.6)' : 'rgba(148, 163, 184, 0.6)',
            marginBottom: '0.5rem'
        }}>
            {label}
        </div>

        {/* Title */}
        <h3 style={{
            fontSize: isRootCause ? '1.5rem' : '1.25rem',
            fontWeight: isRootCause ? 600 : 500,
            color: isRootCause ? '#EC4899' : '#F1F5F9',
            lineHeight: 1.2,
            letterSpacing: '-0.01em'
        }}>
            {title}
        </h3>

        {/* Description */}
        <p style={{
            fontSize: '0.95rem',
            lineHeight: 1.6,
            color: isRootCause ? 'rgba(226, 232, 240, 0.8)' : 'rgba(148, 163, 184, 0.9)',
            fontWeight: isRootCause ? 400 : 400
        }}>
            {description}
        </p>
    </motion.div>
);

// Connector Arrow
const ConnectorArrow = ({ index, isInView }) => (
    <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
        transition={{ delay: 0.5 + index * 0.15, duration: 0.4 }}
        style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'center',
            transformOrigin: 'left'
        }}
    >
        <div style={{
            width: '40px',
            height: '1px',
            background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.4), rgba(139, 92, 246, 0.2))'
        }} />
        <div style={{
            width: '6px',
            height: '6px',
            borderTop: '1px solid rgba(139, 92, 246, 0.5)',
            borderRight: '1px solid rgba(139, 92, 246, 0.5)',
            transform: 'rotate(45deg)',
            marginLeft: '-3px'
        }} />
    </motion.div>
);

const ProblemSection = () => {
    const [isMobile, setIsMobile] = React.useState(false);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-150px" });

    React.useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <section id="problem" className="section" style={{
            background: 'linear-gradient(180deg, #030014 0%, #0a0520 50%, #030014 100%)'
        }}>
            <div ref={ref} style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                {/* Header */}
                <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5 }}
                        style={{
                            fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                            fontWeight: 600,
                            color: '#F8FAFC',
                            marginBottom: '0.75rem',
                            letterSpacing: '-0.02em'
                        }}
                    >
                        One Structural Market Failure
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        style={{
                            fontSize: '1.1rem',
                            color: 'rgba(148, 163, 184, 0.8)',
                            fontWeight: 400
                        }}
                    >
                        Three downstream consequences for retail traders.
                    </motion.p>
                </div>

                {/* Causal Flow */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr auto 1fr auto 1fr auto 1fr',
                    gap: isMobile ? '3rem' : '1.5rem',
                    maxWidth: '1400px',
                    margin: '0 auto',
                    alignItems: isMobile ? 'center' : 'stretch',
                    width: '100%',
                    padding: isMobile ? '0 1rem' : '0 2rem'
                }}>
                    {/* Column 1: Root Cause */}
                    <CausalColumn
                        label="ROOT CAUSE"
                        title="Information Asymmetry"
                        description="Retail traders operate without institutional order flow and liquidity signals."
                        isRootCause={true}
                        index={0}
                        isInView={isInView}
                    />

                    {!isMobile && <ConnectorArrow index={0} isInView={isInView} />}

                    {/* Column 2: Execution Constraint */}
                    <CausalColumn
                        label="EXECUTION CONSTRAINT"
                        title="Fragmented Tooling"
                        description="Decision-making is spread across disconnected screens and workflows."
                        isRootCause={false}
                        index={1}
                        isInView={isInView}
                    />

                    {!isMobile && <ConnectorArrow index={1} isInView={isInView} />}

                    {/* Column 3: Model Limitation */}
                    <CausalColumn
                        label="MODEL LIMITATION"
                        title="Basic Analytics"
                        description="Non-linear risk is reduced to single-scenario outputs."
                        isRootCause={false}
                        index={2}
                        isInView={isInView}
                    />

                    {!isMobile && <ConnectorArrow index={2} isInView={isInView} />}

                    {/* Column 4: Observed Outcome */}
                    <CausalColumn
                        label="OBSERVED OUTCOME"
                        title="Emotional and Misinformed Execution"
                        description="Decisions default to intuition under uncertainty."
                        isRootCause={false}
                        index={3}
                        isInView={isInView}
                    />
                </div>
            </div>
        </section>
    );
};

export default ProblemSection;
