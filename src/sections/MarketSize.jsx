import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, animate } from 'framer-motion';

// Animated Pie Chart Component
const AnimatedPieChart = ({ isInView }) => {
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (isInView) {
            const timers = [
                setTimeout(() => setStep(1), 300),   // Start TAM
                setTimeout(() => setStep(2), 1200),  // Add SAM
                setTimeout(() => setStep(3), 2100),  // Add SOM
                setTimeout(() => setStep(4), 3000),  // Final glow
            ];
            return () => timers.forEach(clearTimeout);
        }
    }, [isInView]);

    const size = 280;
    const center = size / 2;
    const radius = 100;
    const strokeWidth = 40;
    const circumference = 2 * Math.PI * radius;

    return (
        <div style={{ position: 'relative', width: size, height: size }}>
            <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
                <defs>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* TAM Ring (Background) */}
                <motion.circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke="rgba(148, 163, 184, 0.2)"
                    strokeWidth={strokeWidth}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: step >= 1 ? 1 : 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ strokeLinecap: 'round' }}
                />

                {/* SAM Arc (50%) */}
                <motion.circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke="#8B5CF6"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{
                        strokeDashoffset: step >= 2 ? circumference * 0.5 : circumference,
                        filter: step >= 4 ? 'url(#glow)' : 'none'
                    }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ strokeLinecap: 'round' }}
                />

                {/* SOM Arc (12.5%) */}
                <motion.circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke="#EC4899"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{
                        strokeDashoffset: step >= 3 ? circumference * 0.875 : circumference,
                        filter: step >= 4 ? 'url(#glow)' : 'none'
                    }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ strokeLinecap: 'round' }}
                />
            </svg>

            {/* Center Label */}
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: step >= 4 ? 1 : 0, scale: step >= 4 ? 1 : 0.5 }}
                transition={{ duration: 0.5, type: 'spring' }}
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    textAlign: 'center'
                }}
            >
                <div style={{ fontSize: '2rem', fontWeight: 800 }}>3M</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '2px' }}>Users</div>
            </motion.div>

            {/* Legend labels */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: step >= 1 ? 1 : 0, x: step >= 1 ? 0 : -20 }}
                transition={{ delay: 0.5 }}
                style={{ position: 'absolute', top: 0, right: -120, display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: 12, height: 12, borderRadius: 2, background: 'rgba(148, 163, 184, 0.5)' }} />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>TAM</span>
                </div>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: step >= 2 ? 1 : 0 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                    <div style={{ width: 12, height: 12, borderRadius: 2, background: '#8B5CF6' }} />
                    <span style={{ fontSize: '0.85rem', color: '#8B5CF6' }}>SAM</span>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: step >= 3 ? 1 : 0 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                    <div style={{ width: 12, height: 12, borderRadius: 2, background: '#EC4899' }} />
                    <span style={{ fontSize: '0.85rem', color: '#EC4899' }}>SOM</span>
                </motion.div>
            </motion.div>
        </div>
    );
};

const MarketCard = ({ title, sub, amount, range, color, index, description, isInView }) => (
    <motion.div
        className="glass-panel"
        initial={{ y: 80, opacity: 0, scale: 0.9 }}
        animate={isInView ? { y: 0, opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.5 + index * 0.25, duration: 0.7, ease: "easeOut" }}
        style={{
            padding: '1.75rem',
            position: 'relative',
            overflow: 'hidden',
            borderTop: `3px solid ${color}`,
        }}
    >
        <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.8 + index * 0.25, duration: 0.5 }}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: color,
                transformOrigin: 'left',
                boxShadow: `0 0 20px ${color}`
            }}
        />

        <div style={{
            textTransform: 'uppercase',
            letterSpacing: '2px',
            color: color,
            fontWeight: 700,
            fontSize: '0.75rem',
            marginBottom: '0.5rem'
        }}>
            {title}
        </div>

        <div style={{
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
            fontWeight: 800,
            marginBottom: '0.25rem',
            color: '#fff',
            lineHeight: 1
        }}>
            {amount}
        </div>

        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>{sub}</div>

        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1 + index * 0.25 }}
            style={{
                padding: '1rem',
                borderRadius: '10px',
                background: `${color}12`,
                border: `1px solid ${color}25`
            }}
        >
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: color }}>{range}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Annual Revenue</div>
        </motion.div>

        <p style={{
            fontSize: '0.85rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.5,
            marginTop: '1rem'
        }}>
            {description}
        </p>
    </motion.div>
);

const MarketSizeSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="market" className="section">
            <div ref={ref} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '4rem', alignItems: 'center', height: '100%' }}>

                {/* Left: Animated Chart */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.6 }}
                    >
                        <AnimatedPieChart isInView={isInView} />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 3.5 }}
                        className="glass-card"
                        style={{ marginTop: '2rem', padding: '1rem 1.5rem', textAlign: 'center' }}
                    >
                        <div style={{ fontSize: '0.7rem', color: 'var(--accent-primary)', fontWeight: 700, letterSpacing: '2px', marginBottom: '0.25rem' }}>CONVERSION</div>
                        <div style={{ fontSize: '1rem' }}>15–25% of SAM</div>
                    </motion.div>
                </div>

                {/* Right: Data Cards */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className="section-header" style={{ marginBottom: '2rem' }}>
                        <motion.span
                            className="section-tag"
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                        >
                            Market Opportunity
                        </motion.span>
                        <motion.h2
                            className="section-title"
                            initial={{ y: 30, opacity: 0 }}
                            animate={isInView ? { y: 0, opacity: 1 } : {}}
                            transition={{ delay: 0.1 }}
                        >
                            India's Venture-Scale Opportunity
                        </motion.h2>
                    </div>

                    <div className="grid-3" style={{ flex: 1 }}>
                        <MarketCard
                            title="TAM (2026)"
                            sub="Highly active investors"
                            amount="3.0 Million"
                            range="₹1,800 – ₹7,200 Cr"
                            color="#94a3b8"
                            index={0}
                            description="Broker activity concentration (Zerodha / Groww / Angel)."
                            isInView={isInView}
                        />

                        <MarketCard
                            title="SAM"
                            sub="Reachable investors"
                            amount="1.2 – 1.5 M"
                            range="₹720 – ₹3,600 Cr"
                            color="#8B5CF6"
                            index={1}
                            description="40-50% realistic medium-term penetration."
                            isInView={isInView}
                        />

                        <MarketCard
                            title="SOM"
                            sub="Obtainable (5-7 Years)"
                            amount="180k – 375k"
                            range="₹110 – ₹900 Cr"
                            color="#EC4899"
                            index={2}
                            description="15-25% SAM conversion aligning with ET Prime."
                            isInView={isInView}
                        />
                    </div>

                    {/* Key Stats Row */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 2 }}
                        style={{
                            display: 'flex',
                            gap: '3rem',
                            marginTop: '1.5rem',
                            padding: '1rem',
                            justifyContent: 'center'
                        }}
                    >
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff' }}>₹500–₹2k</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Monthly Price</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-primary)' }}>₹12k</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Avg ARPU</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-secondary)' }}>2026</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Target Year</div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default MarketSizeSection;
