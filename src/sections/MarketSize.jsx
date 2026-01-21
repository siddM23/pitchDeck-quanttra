import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, animate } from 'framer-motion';

// Animated Pie Chart Component - Full page dramatic entrance with interactive labels
const AnimatedPieChart = ({ isInView, step, size = 360, isMobile }) => {
    const [hovered, setHovered] = useState(null);
    const center = size / 2;

    // DESKTOP POLICY (Original pixel-perfect values)
    let radius = 100;
    let strokeWidth = 35;
    let labelGap = 55;

    // MOBILE POLICY (Compact overrides)
    if (isMobile) {
        radius = 70;
        strokeWidth = 25;
        labelGap = 40;
    }

    const circumference = 2 * Math.PI * radius;

    const segments = [
        { id: 'som', label: 'SOM', value: '375K', color: '#EC4899', angle: -20 },  // Top Right
        { id: 'sam', label: 'SAM', value: '1.2M', color: '#8B5CF6', angle: 45 },   // Bottom Right
        { id: 'tam', label: 'TAM', value: '3M', color: 'rgba(148, 163, 184, 0.6)', angle: 180 }, // Left side
    ];

    const getLabelPosition = (angle) => {
        const labelRadius = radius + labelGap;
        const rad = (angle * Math.PI) / 180;
        return {
            x: center + labelRadius * Math.cos(rad),
            y: center + labelRadius * Math.sin(rad),
        };
    };
    return (
        <motion.div
            initial={{ scale: 3, opacity: 0 }}
            animate={isInView ? {
                scale: step >= 1 ? 1 : 3,
                opacity: 1
            } : {}}
            transition={{ duration: 1.2, type: 'spring', bounce: 0.3 }}
            style={{
                position: 'relative',
                width: size,
                height: size,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', overflow: 'visible', position: 'absolute', top: 0, left: 0 }}>
                <defs>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* TAM Ring (Background - full circle) */}
                <motion.circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke={hovered === 'tam' ? 'rgba(148, 163, 184, 0.8)' : 'rgba(148, 163, 184, 0.5)'}
                    strokeWidth={hovered === 'tam' ? strokeWidth + 5 : strokeWidth}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: step >= 2 ? 1 : 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ strokeLinecap: 'round', cursor: 'pointer', transition: 'stroke-width 0.2s' }}
                    onMouseEnter={() => setHovered('tam')}
                    onMouseLeave={() => setHovered(null)}
                />

                {/* SAM Arc (60% starting from 0) */}
                <motion.circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke={hovered === 'sam' ? '#A78BFA' : '#8B5CF6'}
                    strokeWidth={hovered === 'sam' ? strokeWidth + 5 : strokeWidth}
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{
                        strokeDashoffset: step >= 3 ? circumference * 0.4 : circumference,
                        filter: step >= 5 ? 'url(#glow)' : 'none'
                    }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ strokeLinecap: 'round', cursor: 'pointer', transition: 'stroke-width 0.2s' }}
                    onMouseEnter={() => setHovered('sam')}
                    onMouseLeave={() => setHovered(null)}
                />

                {/* SOM Arc (12.5% starting from 0) */}
                <motion.circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke={hovered === 'som' ? '#F472B6' : '#EC4899'}
                    strokeWidth={hovered === 'som' ? strokeWidth + 5 : strokeWidth}
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{
                        strokeDashoffset: step >= 4 ? circumference * 0.875 : circumference,
                        filter: step >= 5 ? 'url(#glow)' : 'none'
                    }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ strokeLinecap: 'round', cursor: 'pointer', transition: 'stroke-width 0.2s' }}
                    onMouseEnter={() => setHovered('som')}
                    onMouseLeave={() => setHovered(null)}
                />
            </svg>

            {/* Center Label - Using flex for absolute centering to avoid translate offsets conflicts */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                pointerEvents: 'none'
            }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: step >= 5 ? 1 : 0, scale: step >= 5 ? 1 : 0.5 }}
                    transition={{ duration: 0.5, type: 'spring' }}
                    style={{
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', lineHeight: 1 }}>
                        {hovered ? segments.find(s => s.id === hovered)?.value : '3M'}
                    </div>
                    <div style={{
                        fontSize: '0.8rem',
                        color: hovered ? segments.find(s => s.id === hovered)?.color : 'var(--text-secondary)',
                        textTransform: 'uppercase',
                        letterSpacing: '3px',
                        fontWeight: 700,
                        marginTop: '4px'
                    }}>
                        {hovered ? segments.find(s => s.id === hovered)?.label : 'USERS'}
                    </div>
                </motion.div>
            </div>

            {/* Interactive Labels around the chart */}
            {segments.map((seg, i) => {
                const pos = getLabelPosition(seg.angle);
                return (
                    <motion.div
                        key={seg.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{
                            opacity: step >= (2 + i) ? 1 : 0,
                            scale: hovered === seg.id ? 1.15 : 1
                        }}
                        transition={{ duration: 0.4 }}
                        onMouseEnter={() => setHovered(seg.id)}
                        onMouseLeave={() => setHovered(null)}
                        style={{
                            position: 'absolute',
                            left: pos.x,
                            top: pos.y,
                            transform: 'translate(-50%, -50%)',
                            padding: '0.5rem 0.8rem',
                            background: hovered === seg.id ? seg.color : 'rgba(15, 23, 42, 0.85)',
                            backdropFilter: 'blur(4px)',
                            border: `2px solid ${seg.color}`,
                            borderRadius: '10px',
                            cursor: 'pointer',
                            textAlign: 'center',
                            minWidth: '75px',
                            boxShadow: hovered === seg.id ? `0 0 20px ${seg.color}44` : 'none',
                            transition: 'all 0.2s ease',
                            zIndex: 20
                        }}
                    >
                        <div style={{
                            fontSize: '0.65rem',
                            color: hovered === seg.id ? '#fff' : seg.color,
                            fontWeight: 800,
                            letterSpacing: '1px'
                        }}>
                            {seg.label}
                        </div>
                        <div style={{
                            fontSize: '1rem',
                            fontWeight: 900,
                            color: '#fff'
                        }}>
                            {seg.value}
                        </div>
                    </motion.div>
                );
            })}
        </motion.div>
    );
};

const MarketCard = ({ title, sub, amount, range, color, index, description, step }) => (
    <motion.div
        className="glass-panel"
        initial={{ y: 80, opacity: 0, scale: 0.9 }}
        animate={{ y: step >= 5 ? 0 : 80, opacity: step >= 5 ? 1 : 0, scale: step >= 5 ? 1 : 0.9 }}
        transition={{ delay: index * 0.15, duration: 0.7, ease: "easeOut" }}
        style={{
            padding: '1.75rem',
            position: 'relative',
            overflow: 'hidden',
            borderTop: `3px solid ${color}`,
        }}
    >
        <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: step >= 5 ? 1 : 0 }}
            transition={{ delay: 0.2 + index * 0.15, duration: 0.5 }}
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
            animate={{ opacity: step >= 5 ? 1 : 0, y: step >= 5 ? 0 : 10 }}
            transition={{ delay: 0.3 + index * 0.15 }}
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
    const [step, setStep] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        if (isInView) {
            const timers = [
                setTimeout(() => setStep(1), 100),    // Initial shrink
                setTimeout(() => setStep(2), 1100),   // TAM ring
                setTimeout(() => setStep(3), 2300),   // SAM arc
                setTimeout(() => setStep(4), 3100),   // SOM arc
                setTimeout(() => setStep(5), 3900),   // Center label + cards
            ];
            return () => timers.forEach(clearTimeout);
        }
    }, [isInView]);

    return (
        <section id="market" className="section" style={{
            overflowX: 'hidden',
            overflowY: 'auto',
            padding: isMobile ? '4rem 1rem' : '0'
        }}>
            <div ref={ref} style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1.8fr', // Slightly adjusted for desktop balance
                gap: isMobile ? '2rem' : '5rem',
                alignItems: isMobile ? 'flex-start' : 'center',
                height: isMobile ? 'auto' : '100%',
                paddingTop: isMobile ? '2rem' : '0'
            }}>

                {/* Left: Animated Chart */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    order: isMobile ? 2 : 1 // Mobile: Chart at bottom, Desktop: Chart at left
                }}>
                    <AnimatedPieChart isInView={isInView} step={step} size={isMobile ? 280 : 360} isMobile={isMobile} />

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: step >= 5 ? 1 : 0, y: step >= 5 ? 0 : 20 }}
                        transition={{ duration: 0.5 }}
                        className="glass-card"
                        style={{ marginTop: '2rem', padding: '1rem 1.5rem', textAlign: 'center', width: '100%', maxWidth: '280px' }}
                    >
                        <div style={{ fontSize: '0.7rem', color: 'var(--accent-primary)', fontWeight: 700, letterSpacing: '2px', marginBottom: '0.25rem' }}>CONVERSION</div>
                        <div style={{ fontSize: '1rem' }}>15–25% of SAM</div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: step >= 5 ? 1 : 0, y: step >= 5 ? 0 : 20 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        style={{ textAlign: 'center', maxWidth: '240px', marginTop: '1.5rem' }}
                    >
                        <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Revenue pool calculated based on</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff' }}>₹500–₹2k</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Monthly Subscription assumption</div>
                    </motion.div>
                </div>

                {/* Right: Data Cards */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    order: isMobile ? 1 : 2 // Mobile: Heading/Cards at top, Desktop: Cards at right
                }}>
                    <div className="section-header" style={{ marginBottom: isMobile ? '1.5rem' : '2rem' }}>
                        <motion.span
                            className="section-tag"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: step >= 1 ? 1 : 0 }}
                        >
                            Market Opportunity
                        </motion.span>
                        <motion.h2
                            className="section-title"
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: step >= 1 ? 0 : 30, opacity: step >= 1 ? 1 : 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            India's Financial Market Tooling Opportunity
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
                            step={step}
                        />

                        <MarketCard
                            title="SAM"
                            sub="Reachable investors"
                            amount="1.2 – 1.5 M"
                            range="₹720 – ₹3,600 Cr"
                            color="#8B5CF6"
                            index={1}
                            description="40-50% realistic medium-term penetration."
                            step={step}
                        />

                        <MarketCard
                            title="SOM"
                            sub="(3-5 Year plan)"
                            amount="180k – 375k"
                            range="₹110 – ₹900 Cr"
                            color="#EC4899"
                            index={2}
                            description="15-25% SAM conversion aligning with ET Prime."
                            step={step}
                        />
                    </div>

                    {/* Key Stats Row */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: step >= 5 ? 1 : 0, y: step >= 5 ? 0 : 20 }}
                        transition={{ delay: 0.5 }}
                        style={{
                            display: 'flex',
                            gap: '3rem',
                            marginTop: '1.5rem',
                            padding: '1rem',
                            justifyContent: 'center'
                        }}
                    >
                        {/* Empty spacer or place for target year if needed elsewhere */}


                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default MarketSizeSection;
